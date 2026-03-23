import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { LoginDto, registerDto } from './auth.controller';
import { User } from 'src/user/user.service';

export class AuthResponseDto {
  user: {
    email: string;
    name: string;
  };
  token: string;
}

@Injectable()
export class AuthService {
  constructor(private userService: UserService) { }

  private generateToken(user: User): string {
    return 'fake-jwt-token';
  }

  register(dto: registerDto): AuthResponseDto {
    const newUser = this.userService.create(dto);
    const token = this.generateToken(newUser);

    return {
      user: {
        name: newUser.name,
        email: newUser.email,
      },
      token: token,
    }
  }

  authenticate(credentials: LoginDto): AuthResponseDto {
    const user = this.userService.find(credentials.email);
    if (!user) {
      throw new UnauthorizedException();
    }

    if (user.password !== credentials.password) {
      throw new UnauthorizedException();
    }

    const token = this.generateToken(user);

    return {
      user: {
        name: user.name,
        email: user.email,
      },
      token: token,
    }
  }
}
