import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSpecieDto } from './dto/create-specie.dto';
import { UpdateSpecieDto } from './dto/update-specie.dto';
import { Specie } from './entities/specie.entity';
import { HttpException } from '@nestjs/common';

@Injectable()
export class SpecieService {
  constructor(
    @InjectRepository(Specie)
    private readonly specieRepository: Repository<Specie>,
  ) {}

  async create(createSpecieDto: CreateSpecieDto): Promise<Specie> {
    try {
      const specie = this.specieRepository.create(createSpecieDto);
      return this.specieRepository.save(specie);
    } catch {
      throw new HttpException('Failed to create specie', 500);
    }
  }

  async findAll(): Promise<Specie[]> {
    return this.specieRepository.find();
  }

  async findOne(id: string): Promise<Specie> {
    const specie = await this.specieRepository.findOneBy({ id });
    if (!specie) {
      throw new HttpException('Specie not found', 404);
    }
    return specie;
  }

  async update(id: string, updateSpecieDto: UpdateSpecieDto): Promise<void> {
    try {
      await this.specieRepository.update(id, updateSpecieDto);
    } catch {
      throw new HttpException('Failed to update specie', 500);
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.specieRepository.delete(id);
      if (result.affected === 0) {
        throw new HttpException('Specie not found', 404);
      }
    } catch {
      throw new HttpException('Failed to delete specie', 500);
    }
  }
}
