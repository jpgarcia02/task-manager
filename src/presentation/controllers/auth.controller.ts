// NestJS imports
import { 
  Controller, 
  Post, 
  Body, 
  UseGuards, 
  Get 
} from '@nestjs/common';

// Domain imports
import { User } from '../../domain/users/DomainUser';

// Infrastructure imports
import { JwtAuthGuard } from '../../infrastructure/auth/guards/jwt-auth.guard';
import { GetUser } from '../../infrastructure/auth/decorators/get-user.decorator';

// Application imports
import { LoginHandler } from '../../application/auth/handlers/login.handler';
import { RegisterHandler } from '../../application/auth/handlers/register.handler';
import { LoginCommand } from '../../application/auth/commands/login.command';
import { RegisterCommand } from '../../application/auth/commands/register.command';

// Presentation imports
import { LoginDto } from '../dtos/auth/login.dto';
import { RegisterDto } from '../dtos/auth/register.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginHandler: LoginHandler,
    private readonly registerHandler: RegisterHandler
  ) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    const command = new RegisterCommand(
      registerDto.name,
      registerDto.email,
      registerDto.password,
      registerDto.role
    );
    return this.registerHandler.execute(command);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const command = new LoginCommand(
      loginDto.email,
      loginDto.password
    );
    return this.loginHandler.execute(command);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@GetUser() user: User) {
    return user;
  }
}
