import { IsEmail, IsString, IsStrongPassword, MinLength } from "class-validator";
import { ContainsLetter } from "src/common/validators/contains-letter.validator";


export class SignInDto {
    @IsEmail({}, { message: 'Invalid email address' })
    email: string;


    @IsString()
    @MinLength(1)
    password: string;
}