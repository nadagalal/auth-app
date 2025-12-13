import { Body, Controller, UseGuards, Post , Request, Get, Res, HttpCode, HttpStatus, NotFoundException} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiCookieAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { type RequestWithUser } from './interfaces/request.interface';
import { type  Response } from 'express';
import { plainToInstance } from 'class-transformer';
import { UserResponseDto } from 'src/users/user-response.dto';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { JWT_COOKIE_KEY } from './strategies/jwt.strategy';
import { UsersService } from 'src/users/users.service';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {

    constructor(
        private authService: AuthService,
        private usersService: UsersService,
    ) {}

    @ApiOperation({ summary: 'User login' })
    @ApiBody({ type: SignInDto })
    @ApiResponse({
      status: 200,
      description: 'Login successful',
      type: UserResponseDto
    })
    @ApiResponse({ status: 401, description: 'Unauthorized - Invalid credentials' })
    @HttpCode(HttpStatus.OK)
    @UseGuards(LocalAuthGuard)
    @Post('signin')
    async signIn(@Request() req: RequestWithUser, @Res({ passthrough: true }) res: Response ) {
      const accessToken =  await this.authService.signIn(req.user)
      const user = req.user
      res.cookie(JWT_COOKIE_KEY, accessToken, { httpOnly: true, sameSite: 'strict' });
      return plainToInstance(UserResponseDto, user);
      
    }

    @ApiOperation({ summary: 'User registration' })
    @ApiBody({ type: SignUpDto })
    @ApiResponse({
      status: 201,
      description: 'User created successfully',
      type: UserResponseDto
    })
    @ApiResponse({ status: 409, description: 'Conflict - User already exists' })
    @ApiResponse({ status: 400, description: 'Bad Request - Validation error' })
    @Post('signup')
    async signUp(@Body() signUpDto: SignUpDto,  @Res({ passthrough: true }) res: Response) {
        const user =  await this.authService.signUp(signUpDto);
        const accessToken = await this.authService.signIn(user as unknown as RequestWithUser['user'])
        res.cookie(JWT_COOKIE_KEY, accessToken, {httpOnly: true, sameSite: 'strict'})
        return plainToInstance(UserResponseDto, user.toObject());
    }

    @ApiOperation({ summary: 'User logout' })
    @ApiResponse({
      status: 200,
      description: 'Successfully logged out',
      schema: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Successfully Logged out' }
        }
      }
    })
    @HttpCode(HttpStatus.OK)
    @Post('logout')
    logout(@Res({ passthrough: true }) res: Response) {
      res.clearCookie(JWT_COOKIE_KEY);
      return { message: 'Successfully Logged out' };
    }

    @ApiOperation({ summary: 'Get current authenticated user' })
    @ApiResponse({
      status: 200,
      description: 'Current user retrieved successfully',
      type: UserResponseDto
    })
    @ApiResponse({ status: 401, description: 'Unauthorized - Cookie authentication required' })
    @ApiResponse({ status: 404, description: 'User not found' })
    @ApiCookieAuth('jwt')
    @UseGuards(JwtAuthGuard)
    @Get('me')
    async getCurrentUser(@Request() req: any) {
      
      const user = await this.usersService.findUserById(req.user.userId);
      if (!user) {
        throw new NotFoundException('User not found');
      }
      return plainToInstance(UserResponseDto, user.toObject());
    }
}
