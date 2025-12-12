import {  ConflictException,  Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { SignUpDto } from './dto/sign-up.dto';
import * as bcrypt from 'bcrypt';
import { RequestWithUser } from './interfaces/request.interface';

@Injectable()
export class AuthService {

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ){}

  async signUp(signUpDto: SignUpDto) {

    const existingUser = await this.usersService.findByEmail(signUpDto.email);
    if(existingUser){
        throw new ConflictException('User with this email already exists');
    }
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(signUpDto.password, salt);
    const newUser = {
        ...signUpDto,
        hashedPassword
    }

    const createdUser = await this.usersService.create(newUser);
    const payload = { email: newUser.email, _id:createdUser._id.toString() };
    return payload
  }

  async validateUser(email: string, password: string): Promise<any> {
    const userDocument = await this.usersService.findByEmail(email);
    console.log("USER",userDocument);
    if(!userDocument){
        return null;

    }
    console.log("USER DOCUMENT",userDocument);
    const user = userDocument.toObject();

    console.log("PASSWORD",password);
    console.log("USER.PASSWORD",userDocument.hashedPassword);
    const isPasswordMatching = await bcrypt.compare(password, user.hashedPassword);
    if(!isPasswordMatching){
        return null;
    }
    
    const { hashedPassword, ...result } = user;
    console.log("RESULT",result);
    return result;
  }

  async signIn(currentUser: RequestWithUser['user']) {
    const payload = { email: currentUser.email, sub: currentUser._id.toString() };
    const accessToken = await this.jwtService.signAsync(payload)
    return { accessToken }
    
  }
}

