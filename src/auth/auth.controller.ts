import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService
  ) { }

  @Post('register')
  async register(@Body() registerUserDto: RegisterDto) {
    const accessToken = await this.authService.registerUser(registerUserDto);
    return accessToken;
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('refresh')
  async refresh(@Body() body: { userId: string; refreshToken: string }) {
    return this.authService.refreshTokens(body.userId, body.refreshToken);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    const userId = req.user.id;
    const user = await this.userService.getUserById(userId);
    return { message: 'User profile fetched successfully', user };
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  async logout(@Request() req) {
    const userId = req.user.id;
    await this.userService.logout(userId);
    return { message: 'Logout successful' };
  }
}
