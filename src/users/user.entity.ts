import { Service } from "src/services/service.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'email', unique: true })
    email: string;

    @Column({ name: 'name' })
    name: string;

    @Column({ name: 'password' })
    password: string;

    @OneToMany(() => Service, (service) => service.provider)
    provider: Service[];
}
