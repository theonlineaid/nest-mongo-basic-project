import { Exclude } from "class-transformer";
import { IsNotEmpty, IsString, MaxLength, Min, MinLength } from "class-validator";

export class RegisterDto {
    @IsString()
    fname: string;

    @IsString()
    username: string;

    @IsString()
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(8, { message: 'Password must not be less than 8 characters' })
    @MaxLength(12, { message: 'Password must not be greater than 12 characters' })
    @Exclude()
    password: string;
    // role: string;
}