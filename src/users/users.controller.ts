import { Body, Controller, Get, Param, ParseIntPipe, ParseUUIDPipe, Post, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Post()
    async create( @Body(new ValidationPipe()) createUserDto: CreateUserDto,) {
      return await this.usersService.create(createUserDto);
    }
  
}