import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timestamp } from 'rxjs';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
import { Animal } from './entities/animal.entity';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class AnimalService {
  constructor(
    @InjectRepository(Animal)
    private readonly animalRepository: Repository<Animal>,
    @Inject('HABITAT_MANAGER_SERVICE')
    private readonly habitatClient: ClientProxy,
  ) {}

  async create(createAnimalDto: CreateAnimalDto): Promise<Animal> {
    try {
      const enclosure = await firstValueFrom(
        this.habitatClient.send('findOneEnclosure', createAnimalDto.enclosureId)
      );

      if (!enclosure) {
        throw new RpcException({
          status: 404,
          message: 'Enclosure not found',
        });
      }

      const animal = this.animalRepository.create(createAnimalDto);
      const saved = await this.animalRepository.save(animal);

      this.habitatClient.emit('animal_created', {
        animalId: saved.id,
        enclosureId: createAnimalDto.enclosureId,
        timestamp: new Date().toISOString(),
      });

      return saved;
    } catch (error) {
      console.error('Error creating animal', createAnimalDto, error);

      if (error instanceof RpcException) {
        throw error;
      }

      throw new RpcException({
        status: 404,
        message: 'Failed to create animal',
      });
    }
  }

  async findAll(): Promise<Animal[]> {
    return this.animalRepository.find();
  }

  async findOne(id: string): Promise<Animal> {
    const animal = await this.animalRepository.findOneBy({ id });
    if (!animal) {
      throw new RpcException({ status: 404, message: 'Animal not found' });
    }
    return animal;
  }

  async update(id: string, updateAnimalDto: UpdateAnimalDto): Promise<Animal> {
    try {
      await this.animalRepository.update(id, updateAnimalDto);
      const updated = await this.animalRepository.findOneBy({ id });
      if (!updated) {
        throw new RpcException({ status: 404, message: 'Animal not found' });
      }
      return updated;
    } catch (error) {
      console.error('Error updating animal', { id, updateAnimalDto }, error);
      throw new RpcException({
        status: 404,
        message: 'Failed to update animal',
      });
    }
  }

  async remove(id: string): Promise<Animal> {
    const animal = await this.animalRepository.findOneBy({ id });
    if (!animal) {
      throw new RpcException({ status: 404, message: 'Animal not found' });
    }

    await this.animalRepository.delete(id);

    this.habitatClient.emit('animal_deleted', {
      animalId: id,
      enclosureId: animal.enclosureId,
      timestamp: new Date().toISOString(),
    });

    return animal;
  }
}
