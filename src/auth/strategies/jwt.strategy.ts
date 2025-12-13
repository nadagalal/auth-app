
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';


interface JwtPayload {
  sub: string;
  email: string;
}
export const JWT_COOKIE_KEY = 'jwt';
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor( private readonly configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
              (req) => {
                let token = null;
                if (req && req.cookies) {
                  token = req.cookies[JWT_COOKIE_KEY];  // Changed to match JWT_COOKIE_KEY
                }
                return token;
              }
      ]),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('jwtSecret')!,
    });
  }

  async validate(payload: JwtPayload) {
    return { userId: payload.sub, email: payload.email };
  }
}
