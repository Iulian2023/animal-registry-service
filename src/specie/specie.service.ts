import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSpecieDto } from './dto/create-specie.dto';
import { UpdateSpecieDto } from './dto/update-specie.dto';
import { Specie } from './entities/specie.entity';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class SpecieService {
  constructor(
    @InjectRepository(Specie)
    private readonly specieRepository: Repository<Specie>,
  ) {}

  async create(createSpecieDto: CreateSpecieDto): Promise<Specie> {
    try {
      console.log(
        '[SpecieService.create] payload:',
        JSON.stringify(createSpecieDto),
      );
      const specie = this.specieRepository.create(createSpecieDto);
      const saved = await this.specieRepository.save(specie);
      console.log('[SpecieService.create] saved id:', saved?.id);
      return saved;
    } catch {
      throw new RpcException({
        status: 404,
        message: 'Failed to create specie',
      });
    }
  }

  async findAll(): Promise<Specie[]> {
    return this.specieRepository.find();
  }

  async findOne(id: string): Promise<Specie> {
    const specie = await this.specieRepository.findOneBy({ id });
    if (!specie) {
      throw new RpcException({ status: 404, message: 'Specie not found' });
    }
    return specie;
  }

  async update(id: string, updateSpecieDto: UpdateSpecieDto): Promise<Specie> {
    try {
      await this.specieRepository.update(id, updateSpecieDto);
      const updated = await this.specieRepository.findOneBy({ id });
      if (!updated) {
        throw new RpcException({ status: 404, message: 'Specie not found' });
      }
      return updated;
    } catch {
      throw new RpcException({
        status: 404,
        message: 'Failed to update specie',
      });
    }
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    try {
      const result = await this.specieRepository.delete(id);
      if (result.affected === 0) {
        throw new RpcException({ status: 404, message: 'Specie not found' });
      }
      return { deleted: true };
    } catch {
      throw new RpcException({
        status: 404,
        message: 'Failed to delete specie',
      });
    }
  }
}
