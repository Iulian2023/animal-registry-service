import { PartialType } from '@nestjs/mapped-types';
import { CreateAnimalDto } from './create-animal.dto';
import { IsUUID } from 'class-validator';

export class UpdateAnimalDto extends PartialType(CreateAnimalDto) {
  @IsUUID()
  id!: string;
}
