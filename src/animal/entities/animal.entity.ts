import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Specie } from '../../specie/entities/specie.entity';

@Entity('ANIMAL')
export class Animal {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 50, unique: true })
  animalCode!: string;

  @Index()
  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @ManyToOne(() => Specie)
  @JoinColumn({ name: 'specieId' })
  specie!: Specie;

  @Column({ type: 'uuid' })
  specieId!: string;

  @Column({ type: 'uuid', nullable: true })
  enclosureId?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  enclosureName?: string;

  @Column({ type: 'timestamptz', nullable: true })
  birthDate?: Date;

  @Column({
    type: 'enum',
    enum: ['Male', 'Female', 'Hermaphrodite', 'Unknown'],
    nullable: true,
    default: 'Unknown',
  })
  gender?: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'boolean', default: false })
  IsSynchronized?: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  synchronizedAt?: Date;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt?: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt?: Date;
}
