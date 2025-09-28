import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';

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

    const user = await this.userService.createUser({...registerUserDto, password: hash});

    const payload = { id: user._id, username: user.username, email: user.email }

    const token = await this.jwtService.signAsync(payload);

    return { message: 'User registered successfully', user, accessToken: token };
  
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
