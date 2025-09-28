import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<User>) { }

    async createUser(registerUserDto: RegisterDto) {

        try {
            return await this.userModel.create({
                fname: registerUserDto.fname,
                username: registerUserDto.username,
                email: registerUserDto.email,
                password: registerUserDto.password
            });
        } catch (error) {
            console.error('Error creating user:', error);

            const DUPLICATE_KEY_ERROR_CODE = 11000;

            if (error.code === DUPLICATE_KEY_ERROR_CODE) {
                const field = Object.keys(error.keyValue)[0]; // duplicate field name
                const value = error.keyValue[field];          // duplicate value

                throw new ConflictException(
                    `User with this ${field} (${value}) already exists`,
                );
            } else {
                throw new InternalServerErrorException('Error creating user');
            }
        }

    }


    async getUserById(id: string) {
        return this.userModel.findById(id).select('+refreshToken');
    }


    async findByUsername(username: string): Promise<User | null> {
        return this.userModel.findOne({ username }).select('+password');
    }

    async updateRefreshToken(userId: string, refreshToken: string) {
        await this.userModel.findByIdAndUpdate(userId, { refreshToken });
    }

    async logout(userId: string) {
        // Remove refresh token from DB
        await this.userModel.updateOne(
            { _id: userId },
            { $unset: { refreshToken: 1 } }  // or store a blacklist instead
        );
    }
}
