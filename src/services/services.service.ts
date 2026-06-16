import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class ServicesService {
    constructor(
        @InjectRepository(Service)
        private readonly serviceRepository: Repository<Service>,
        private readonly usersService: UsersService,
    ) { }

    async createService(
        title: string,
        category: string,
        description: string,
        price: number,
        creatorId: number,
    ): Promise<Service> {
        const provider = await this.usersService.findUserById(creatorId);

        if (!provider) {
            throw new NotFoundException(`Usuario con id ${creatorId} no encontrado`);
        }

        const service = this.serviceRepository.create({
            title,
            category,
            description,
            price,
            provider,
        });

        return this.serviceRepository.save(service);
    }

    async findAllServices() {
        const services = await this.serviceRepository.find({
            relations: { provider: true },
        });

        return services.map((s) => ({
            titulo: s.title,
            categoria: s.category,
            precio: s.price,
            proveedor: s.provider?.name ?? null,
        }));
    }
}
