import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';
import { Role } from '../common/enums/role.enum';
import { Permission } from '../common/enums/permission.enum';
import { getPermissionsForRole } from '../common/permissions/role-permissions';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async create(dto: {
    email: string;
    password: string;
    name: string;
    role?: Role;
    permissions?: Permission[];
  }): Promise<UserDocument> {
    const existing = await this.userModel.findOne({
      email: dto.email.toLowerCase(),
    });
    if (existing) {
      throw new ConflictException('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const role = dto.role ?? Role.Member;
    const user = new this.userModel({
      email: dto.email,
      password: hashedPassword,
      name: dto.name,
      role,
      permissions: dto.permissions ?? getPermissionsForRole(role),
    });
    return user.save();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email: email.toLowerCase() });
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id);
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find().select('-password').exec();
  }

  async updateRole(
    id: string,
    role: Role,
    overrides?: Permission[],
  ): Promise<UserDocument | null> {
    const permissions = overrides ?? getPermissionsForRole(role);
    const user = await this.userModel.findByIdAndUpdate(
      id,
      { role, permissions },
      { new: true },
    );
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updatePermissions(
    id: string,
    permissions: Permission[],
  ): Promise<UserDocument | null> {
    const user = await this.userModel.findByIdAndUpdate(
      id,
      { permissions },
      { new: true },
    );
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmailRaw(email: string): Promise<UserDocument | null> {
    return this.userModel
      .findOne({ email: email.toLowerCase() })
      .select('+password');
  }

  async updateProfile(
    id: string,
    dto: { name?: string; avatarUrl?: string; bio?: string },
  ): Promise<UserDocument | null> {
    return this.userModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .select('-password');
  }
}
