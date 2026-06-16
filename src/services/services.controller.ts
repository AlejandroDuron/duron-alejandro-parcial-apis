import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
    constructor(private readonly servicesService: ServicesService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({
        summary: 'Crear un servicio',
        description: 'Crea un nuevo servicio. Requiere autenticación.',
    })
    @ApiResponse({ status: 201, description: 'Servicio creado exitosamente' })
    @ApiResponse({ status: 401, description: 'No autorizado — token inválido o ausente' })
    @ApiBody({ type: CreateServiceDto })
    create(@Body() createServiceDto: CreateServiceDto, @Req() req: any) {
        const userId = req.user.userId;
        return this.servicesService.createService(
            createServiceDto.title,
            createServiceDto.category,
            createServiceDto.description,
            createServiceDto.price,
            userId,
        );
    }
}
