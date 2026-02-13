import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('SPECIE')
export class Specie {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 50, unique: true })
  specieCode?: string;

  @Index()
  @Column({ type: 'varchar', length: 100 })
  name?: string;

  @Column({ type: 'varchar', length: 100 })
  classification?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  scientificName?: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'boolean', default: false })
  IsSynchronized?: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  synchronizedAt?: Date;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
