import { Body, Controller, Get, Request, Post, UseGuards, ValidationPipe, Param, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import { UserResponseDto } from './user-response.dto';
import { plainToInstance } from 'class-transformer';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @UseGuards(JwtAuthGuard)
    @Post()
    async create( @Body(new ValidationPipe()) createUserDto: CreateUserDto,) {
      return await this.usersService.create(createUserDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('profile/:id')
    async getProfile(@Param('id', ParseObjectIdPipe) id: string) {
      console.log("ID",id);
      const user = await this.usersService.findUserById(id);
      if(!user){
        console.log("USER NOT FOUND");
        throw new NotFoundException('User not found');
      }
      return plainToInstance(UserResponseDto, user.toObject());
    }
  
}
