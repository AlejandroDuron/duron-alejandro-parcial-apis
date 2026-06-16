import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto, LoginResponseDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    @HttpCode(200)
    @ApiOperation({
        summary: 'Iniciar sesión',
        description:
            'Permite iniciar sesión con email y contraseña, retorna un token JWT para la autenticación en las rutas protegidas',
    })
    @ApiResponse({ status: 200, description: 'Inicio de sesión exitoso', type: LoginResponseDto })
    @ApiResponse({ status: 401, description: 'Credenciales inválidas' })
    @ApiBody({ type: LoginDto })
    async login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }
}
