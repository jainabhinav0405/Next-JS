import {
  Injectable,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcryptjs';
import { AuthRepository } from './auth.repository';
import { ERROR_MESSAGE, RESPONSE_MESSAGE} from 'src/common/constants/app.constants';
import {JwtService} from '@nestjs/jwt'

@Injectable()
export class AuthService {
  constructor(private readonly authRepository: AuthRepository, private readonly jwtService: JwtService) {}

   private generateToken(user: any): string {
    const payload = {
      sub: user.id,
      username: user.email,
      role: user.role,
    };
    return this.jwtService.sign(payload);
  }

  async register(dto: RegisterDto) {
    try {
      const existingUser = await this.authRepository.findByEmail(dto.email); // check if user already exists
      if (existingUser) { 
        throw new HttpException(ERROR_MESSAGE.USER_EXISTS, HttpStatus.CONFLICT);
      }
      console.log("registering user");
      
      const hashedPassword = await bcrypt.hash(dto.password, 10);
      const newUser = await this.authRepository.createUser({
        name: dto.username,
        email: dto.email,
        password: hashedPassword,
        role: dto.role || "student",
      });

      const token = this.generateToken(newUser);

      return {
        message: RESPONSE_MESSAGE.USER_REGISTERED,
        token,
        user: {
          id: newUser.id,
          username: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async login(dto: LoginDto) {
    try {
      const user = await this.authRepository.findByEmail(dto.email);
      if (!user) {
        throw new HttpException(ERROR_MESSAGE.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
      }

      const passwordMatch = await bcrypt.compare(dto.password, user.password);
      if (!passwordMatch) {
        throw new HttpException(ERROR_MESSAGE.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
      }

       const token = this.generateToken(user);

      return {
        message: RESPONSE_MESSAGE.LOGIN_SUCCESS,
        token,
        user: {
          id: user.id,
          username: user.name,
          role: user.role,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new HttpException(ERROR_MESSAGE.INTERNAL_ERROR, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
