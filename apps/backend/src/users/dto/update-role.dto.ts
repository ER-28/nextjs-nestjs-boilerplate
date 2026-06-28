import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsArray } from 'class-validator';
import { Role } from '../../common/enums/role.enum';
import { Permission } from '../../common/enums/permission.enum';

export class UpdateRoleDto {
  @ApiProperty({ enum: Role, example: Role.Admin })
  @IsEnum(Role)
  role!: Role;

  @ApiProperty({ enum: Permission, isArray: true, required: false })
  @IsOptional()
  @IsArray()
  @IsEnum(Permission, { each: true })
  overrides?: Permission[];
}
