import { PartialType } from '@nestjs/mapped-types';
import { CreateSpecieDto } from './create-specie.dto';
import { IsUUID } from 'class-validator';

export class UpdateSpecieDto extends PartialType(CreateSpecieDto) {
  @IsUUID()
  id: string;
}
