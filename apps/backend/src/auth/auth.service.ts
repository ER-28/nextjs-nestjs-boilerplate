import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { Role } from '../common/enums/role.enum';
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(dto: { email: string; password: string; name: string }) {
    const user = await this.usersService.create(dto);
    return this.generateToken(user);
  }

  async signIn(email: string, password: string) {
    const user = await this.usersService.findByEmailRaw(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid credentials');

    return this.generateToken(user);
  }

  private generateToken(user: {
    _id: unknown;
    email: string;
    role: Role;
    name: string;
    permissions: string[];
  }) {
    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
      permissions: user.permissions,
    };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        name: user.name,
        permissions: user.permissions,
      },
    };
  }
}
