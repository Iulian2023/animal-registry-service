import { Module } from '@nestjs/common';
import { SpecieService } from './specie.service';
import { SpecieController } from './specie.controller';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { Specie } from './entities/specie.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Specie])],
  controllers: [SpecieController],
  providers: [SpecieService],
})
export class SpecieModule {}
