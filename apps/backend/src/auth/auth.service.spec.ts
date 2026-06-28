import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { Role } from '../common/enums/role.enum';

jest.mock('bcrypt');

describe('AuthService', () => {
  let authService: AuthService;
  let usersService: jest.Mocked<UsersService>;
  let jwtService: jest.Mocked<JwtService>;

  const mockUser = {
    _id: 'user-1',
    email: 'test@example.com',
    role: Role.Member,
    name: 'Test User',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            create: jest.fn(),
            findByEmailRaw: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('mock-jwt-token'),
          },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    usersService = module.get(UsersService) as jest.Mocked<UsersService>;
    jwtService = module.get(JwtService) as jest.Mocked<JwtService>;
  });

  describe('signUp', () => {
    it('should create a user and return a token', async () => {
      usersService.create.mockResolvedValue(mockUser as any);

      const result = await authService.signUp({
        email: 'test@example.com',
        password: 'Pass1234',
        name: 'Test User',
      });

      expect(usersService.create).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'Pass1234',
        name: 'Test User',
      });
      expect(jwtService.sign).toHaveBeenCalledWith({
        sub: 'user-1',
        email: 'test@example.com',
        role: Role.Member,
        name: 'Test User',
      });
      expect(result).toEqual({
        access_token: 'mock-jwt-token',
        user: {
          id: 'user-1',
          email: 'test@example.com',
          role: Role.Member,
          name: 'Test User',
        },
      });
    });

    it('should propagate ConflictException when email already exists', async () => {
      const conflictError = new ConflictException('Email already in use');
      usersService.create.mockRejectedValue(conflictError);

      await expect(
        authService.signUp({
          email: 'dup@example.com',
          password: 'Pass1234',
          name: 'Dup',
        }),
      ).rejects.toThrow('Email already in use');
    });
  });

  describe('signIn', () => {
    it('should return a token for valid credentials', async () => {
      usersService.findByEmailRaw.mockResolvedValue({
        ...mockUser,
        password: 'hashed-password',
      } as any);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await authService.signIn('test@example.com', 'Pass1234');

      expect(usersService.findByEmailRaw).toHaveBeenCalledWith(
        'test@example.com',
      );
      expect(bcrypt.compare).toHaveBeenCalledWith(
        'Pass1234',
        'hashed-password',
      );
      expect(result.access_token).toBe('mock-jwt-token');
    });

    it('should throw UnauthorizedException when user not found', async () => {
      usersService.findByEmailRaw.mockResolvedValue(null);

      await expect(
        authService.signIn('unknown@example.com', 'Pass1234'),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException when password is wrong', async () => {
      usersService.findByEmailRaw.mockResolvedValue({
        ...mockUser,
        password: 'hashed-password',
      } as any);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(
        authService.signIn('test@example.com', 'wrong-password'),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
