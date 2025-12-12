import { Body, Controller, UseGuards, Post , Request, Get, Res} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/sign-up.dto';
import { type RequestWithUser } from './interfaces/request.interface';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { type  Response } from 'express';
const JWT_COOKIE_KEY= 'jwt'

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {}

    @UseGuards(LocalAuthGuard)
    @Post('signin')
    async signIn(@Request() req: RequestWithUser, @Res({ passthrough: true }) res: Response ) {
      const accessToken =  this.authService.signIn(req.user)
      res.cookie(JWT_COOKIE_KEY, accessToken, { httpOnly: true, sameSite: 'strict' });
    }

    @Post('signup')
    async signUp(@Body() signUpDto: SignUpDto,  @Res({ passthrough: true }) res: Response) {
        const user =  await this.authService.signUp(signUpDto);
        const accessToken = await this.authService.signIn(user as unknown as RequestWithUser['user'])
        res.cookie(JWT_COOKIE_KEY, accessToken, {httpOnly: true, sameSite: 'strict'})
        return user;
    }

    @Post('logout')
    logout(@Res({ passthrough: true }) res: Response) {
      res.clearCookie(JWT_COOKIE_KEY);
      return { message: 'Successfully Logged out' };
    }
}
