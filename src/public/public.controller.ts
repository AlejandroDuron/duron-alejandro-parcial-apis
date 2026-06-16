import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ServicesService } from '../services/services.service';

@ApiTags('Public')
@Controller('public')
export class PublicController {
    constructor(private readonly servicesService: ServicesService) { }

    @Get('services')
    @ApiOperation({
        summary: 'Obtener todos los servicios',
        description: 'Retorna todos los servicios disponibles con título, categoría, precio y nombre del freelancer. No requiere autenticación.',
    })
    @ApiResponse({ status: 200, description: 'Lista de servicios disponibles' })
    findAllServices() {
        return this.servicesService.findAllServices();
    }
}
