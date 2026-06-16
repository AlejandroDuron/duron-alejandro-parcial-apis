import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateServiceDto {
    @ApiProperty({ example: 'Diseño de logo', description: 'Título del servicio' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'Diseño', description: 'Categoría del servicio' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiProperty({ example: 'Diseño profesional de logotipos', description: 'Descripción del servicio' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: 50, description: 'Precio del servicio' })
    @IsNumber()
    @Min(0)
    price: number;
}
