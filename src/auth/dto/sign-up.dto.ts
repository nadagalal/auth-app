import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, IsStrongPassword, MinLength } from "class-validator";
import { ContainsLetter } from "src/common/validators/contains-letter.validator";

export class SignUpDto {
    @ApiProperty({
        description: 'User full name',
        minLength: 3,
    })
    @IsString()
    @MinLength(3, { message: 'Name must be at least 3 characters long' })
    name: string;

    @ApiProperty({
        description: 'User email address',
        example: 'user@example.com',
    })
    @IsEmail({}, { message: 'Invalid email address' })
    email: string;

    @ApiProperty({
        description: 'Strong password with at least 8 characters, 1 number, 1 symbol, and 1 letter',
        example: 'Password123!',
        minLength: 8,
    })
    @IsStrongPassword({
        minLength: 8,
        minNumbers: 1,
        minSymbols: 1,
    }, { message: 'Password must be at least 8 chars, contain a number and a symbol.' })
    @ContainsLetter({ message: 'Password must contain at least one letter' })
    password: string;
}