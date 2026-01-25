import {
  IsString,
  IsOptional,
  Length,
  IsNotEmpty,
  IsInt,
} from 'class-validator';

export class CreateSpecieDto {
  @IsString()
  @Length(1, 50)
  @IsNotEmpty()
  specie_code: string;

  @IsString()
  @Length(1, 100)
  @IsNotEmpty()
  name: string;

  @IsString()
  @Length(1, 100)
  @IsNotEmpty()
  scientificName: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsInt()
  @IsNotEmpty()
  habitatId: number;
}
