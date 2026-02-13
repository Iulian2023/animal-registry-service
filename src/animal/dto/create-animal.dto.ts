import {
  IsString,
  IsOptional,
  Length,
  IsNotEmpty,
  IsUUID,
  IsDateString,
  IsIn,
} from 'class-validator';

export class CreateAnimalDto {
  @IsString()
  @Length(1, 50)
  @IsNotEmpty()
  animalCode!: string;

  @IsString()
  @Length(1, 100)
  @IsNotEmpty()
  name!: string;

  @IsUUID()
  @IsNotEmpty()
  specieId!: string;

  @IsOptional()
  @IsUUID()
  enclosureId?: string;

  @IsOptional()
  @IsString()
  @Length(1, 255)
  enclosureName?: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @IsOptional()
  @IsIn(['Male', 'Female', 'Hermaphrodite', 'Unknown'])
  gender?: 'Male' | 'Female' | 'Hermaphrodite' | 'Unknown';

  @IsOptional()
  @IsString()
  description?: string;
}
