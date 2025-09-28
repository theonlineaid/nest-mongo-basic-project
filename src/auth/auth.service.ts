import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

  constructor(private readonly userService: UserService, private jwtService: JwtService) { }

  async registerUser(registerUserDto: RegisterDto) {

    const hash = await bcrypt.hash(registerUserDto.password, 10);

    // Logic to register a user
    /**
     * Check if user already exists
     * Hash the password
     * Save user to the database
     * jwt.sign() to create a token (if needed)
     * send token in response (if needed)
     * Return success message or user data
     */

    const user = await this.userService.createUser({ ...registerUserDto, password: hash });

    const payload = { id: user._id, username: user.username, email: user.email }

    const token = await this.jwtService.signAsync(payload);

    return { message: 'User registered successfully', user, accessToken: token };

  }

  async login(loginDto: LoginDto) {
    const { username, password } = loginDto;

    const user = await this.userService.findByUsername(username);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { id: user._id, username: user.username, email: user.email }
    const accessToken = await this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    const hashedRt = await bcrypt.hash(refreshToken, 10);
    await this.userService.updateRefreshToken(user._id, hashedRt);

    return {
      message: 'Login successful',
      user: {
        _id: user._id,
        fname: user.fname,
        username: user.username,
        email: user.email,
        role: user.role,
        token: {
          access_token: accessToken,
          refresh_token: refreshToken,
        }
      },
    };
  }

  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.userService.getUserById(userId);
    if (!user || !user.refreshToken) throw new UnauthorizedException();

    const isValid = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!isValid) throw new UnauthorizedException();

    const payload = { sub: user._id, username: user.username };
    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });

    return {
      access_token: accessToken,
    };
  }

  async logout(userId: string) {
    return this.userService.logout(userId);
  }
}
