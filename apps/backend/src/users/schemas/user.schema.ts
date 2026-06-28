import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Role } from '../../common/enums/role.enum';
import { Permission } from '../../common/enums/permission.enum';

export type UserDocument = HydratedDocument<User>;

export enum ExperienceLevel {
  Beginner = 'beginner',
  Intermediate = 'intermediate',
  Advanced = 'advanced',
  Expert = 'expert',
}

export enum ProfileVisibility {
  Public = 'public',
  Private = 'private',
}

class ExternalLink {
  @Prop({ trim: true })
  label?: string;

  @Prop({ trim: true })
  url?: string;
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ required: true, trim: true })
  password!: string;

  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ type: String, enum: Role, default: Role.Member })
  role!: Role;

  @Prop({ default: true })
  isActive!: boolean;

  @Prop({ type: [String], enum: Permission, default: [] })
  permissions!: Permission[];

  /** === Profile fields === */
  @Prop({ trim: true })
  city?: string;

  @Prop({ trim: true })
  region?: string;

  @Prop({ trim: true })
  country?: string;

  @Prop({ type: String, enum: ExperienceLevel })
  experienceLevel?: ExperienceLevel;

  @Prop({ type: [String], default: [] })
  specialties?: string[];

  @Prop({ trim: true })
  avatarUrl?: string;

  @Prop({ trim: true })
  bio?: string;

  @Prop({ type: [{ label: String, url: String }], default: [] })
  externalLinks?: ExternalLink[];

  @Prop({
    type: String,
    enum: ProfileVisibility,
    default: ProfileVisibility.Public,
  })
  profileVisibility!: ProfileVisibility;
}

export const UserSchema = SchemaFactory.createForClass(User);
