import { IsEmail, IsNotEmpty, IsString, MinLength, IsStrongPassword } from 'class-validator';
import { ContainsLetter } from 'src/common/validators/contains-letter.validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @IsString()
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  name: string;

  @IsStrongPassword({
    minLength: 8,
    minNumbers: 1,
    minSymbols: 1,
  }, { message: 'Password must be at least 8 chars, contain a number and a symbol.' })
  @ContainsLetter({ message: 'Password must contain at least one letter' })
  password: string;


}