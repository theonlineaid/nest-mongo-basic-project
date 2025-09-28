import { IsNotEmpty, IsString, Max, Min } from "class-validator";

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
    @Min(8)
    @Max(12)
    password: string;   
    // role: string;
}