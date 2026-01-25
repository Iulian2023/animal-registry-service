import { IsString, IsOptional, Length, IsNotEmpty } from 'class-validator';

export class CreateSpecieDto {
  @IsString()
  @Length(1, 50)
  @IsNotEmpty()
  specieCode: string;

  @IsString()
  @Length(1, 100)
  @IsNotEmpty()
  name: string;

  @IsString()
  @Length(1, 100)
  @IsNotEmpty()
  classification: string;

  @IsOptional()
  @IsString()
  @Length(1, 255)
  scientificName?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
