import { Body, Controller, Get, Request, Post, UseGuards, ValidationPipe, Param, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiCookieAuth, ApiParam } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import { UserResponseDto } from './user-response.dto';
import { plainToInstance } from 'class-transformer';

@ApiTags('Users')
@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @ApiOperation({ summary: 'Create a new user' })
    @ApiCookieAuth('jwt')
    @UseGuards(JwtAuthGuard)
    @Post()
    async create( @Body(new ValidationPipe()) createUserDto: CreateUserDto,) {
      return await this.usersService.create(createUserDto);
    }

    @ApiOperation({ summary: 'Get user profile by ID' })
    @ApiCookieAuth('jwt')
    @UseGuards(JwtAuthGuard)
    @Get('/:id')
    async getProfile(@Param('id', ParseObjectIdPipe) id: string) {
      console.log("ID",id);
      const user = await this.usersService.findUserById(id);
      if(!user){
        throw new NotFoundException('User not found');
      }
      return plainToInstance(UserResponseDto, user.toObject());
    }
  
}
