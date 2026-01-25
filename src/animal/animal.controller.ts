import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AnimalService } from './animal.service';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';

@Controller()
export class AnimalController {
  constructor(private readonly animalService: AnimalService) {}

  @MessagePattern('createAnimal')
  create(@Payload() createAnimalDto: CreateAnimalDto) {
    return this.animalService.create(createAnimalDto);
  }

  @MessagePattern('findAllAnimal')
  findAll() {
    return this.animalService.findAll();
  }

  @MessagePattern('findOneAnimal')
  findOne(@Payload() id: string) {
    return this.animalService.findOne(id);
  }

  @MessagePattern('updateAnimal')
  update(@Payload() updateAnimalDto: UpdateAnimalDto) {
    return this.animalService.update(updateAnimalDto.id, updateAnimalDto);
  }

  @MessagePattern('removeAnimal')
  remove(@Payload() id: string) {
    return this.animalService.remove(id);
  }
}
