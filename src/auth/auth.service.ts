import {  ConflictException,  Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDto } from './dto/sign-in.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { SignUpDto } from './dto/sign-up.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ){}

  async signIn(signInDto: SignInDto) {
    const user = await this.usersService.findByEmail(signInDto.email);
    if(!user){
        throw new UnauthorizedException();
    }

    const isPasswordMatching = await bcrypt.compare(signInDto.password, user.password);
    if(!isPasswordMatching){
        throw new UnauthorizedException();
    }

    const payload = { email: user.email, sub: user.id };
    const accessToken = await this.jwtService.signAsync(payload)
    return {accessToken}
    
  }

  async signUp(signUpDto: SignUpDto) {

    const existingUser = await this.usersService.findByEmail(signUpDto.email);
    if(existingUser){
        throw new ConflictException('User with this email already exists');
    }
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(signUpDto.password, salt);
    const newUser = {
        ...signUpDto,
        password: hashedPassword
    }

    await this.usersService.create(newUser);
    return {message: 'User created successfully'};
  }

}
