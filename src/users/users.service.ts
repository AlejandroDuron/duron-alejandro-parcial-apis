import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService implements OnModuleInit {
    private readonly logger = new Logger(UsersService.name);

    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    // Seed para usuario

    async onModuleInit() {
        const seedEmail = 'seed@example.com';
        const existing = await this.userRepository.findOne({ where: { email: seedEmail } });

        if (!existing) {
            const seedUser = this.userRepository.create({
                email: seedEmail,
                name: 'Seed User',
                password: 'password123',
            });
            await this.userRepository.save(seedUser);
            this.logger.log(`Seeded default user: ${seedEmail} / password123`);
        } else {
            this.logger.log(`Seed user already exists: ${seedEmail}`);
        }
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.userRepository.findOne({ where: { email } });
    }

    async findUserById(id: number): Promise<User | null> {
        return this.userRepository.findOne({ where: { id } });
    }
}
