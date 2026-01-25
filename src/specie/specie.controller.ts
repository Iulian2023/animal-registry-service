import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SpecieService } from './specie.service';
import { CreateSpecieDto } from './dto/create-specie.dto';
import { UpdateSpecieDto } from './dto/update-specie.dto';

@Controller()
export class SpecieController {
  constructor(private readonly specieService: SpecieService) {}

  @MessagePattern('createSpecie')
  create(@Payload() createSpecieDto: CreateSpecieDto) {
    return this.specieService.create(createSpecieDto);
  }

  @MessagePattern('findAllSpecie')
  findAll() {
    return this.specieService.findAll();
  }

  @MessagePattern('findOneSpecie')
  findOne(@Payload() id: string) {
    return this.specieService.findOne(id);
  }

  @MessagePattern('updateSpecie')
  update(@Payload() updateSpecieDto: UpdateSpecieDto) {
    return this.specieService.update(updateSpecieDto.id, updateSpecieDto);
  }

  @MessagePattern('removeSpecie')
  remove(@Payload() id: string) {
    return this.specieService.remove(id);
  }
}
