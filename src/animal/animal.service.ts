import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
import { Animal } from './entities/animal.entity';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class AnimalService {
  constructor(
    @InjectRepository(Animal)
    private readonly animalRepository: Repository<Animal>,
  ) {}

  async create(createAnimalDto: CreateAnimalDto): Promise<Animal> {
    try {
      const animal = this.animalRepository.create(createAnimalDto);
      const saved = await this.animalRepository.save(animal);

      return saved;
    } catch (error) {
      console.error('Error creating animal', createAnimalDto, error);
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
    } catch {
      throw new RpcException({
        status: 404,
        message: 'Failed to update animal',
      });
    }
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    try {
      const result = await this.animalRepository.delete(id);
      if (result.affected === 0) {
        throw new RpcException({ status: 404, message: 'Animal not found' });
      }
      return { deleted: true };
    } catch {
      throw new RpcException({
        status: 404,
        message: 'Failed to delete animal',
      });
    }
  }
}
