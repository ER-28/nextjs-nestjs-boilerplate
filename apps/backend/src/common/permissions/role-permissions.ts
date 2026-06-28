import { Role } from '../enums/role.enum';
import { Permission } from '../enums/permission.enum';

const rolePermissionsMap: Record<Role, Permission[]> = {
  [Role.Member]: [Permission.UserRead],

  [Role.Contributor]: [
    Permission.UserRead,
    Permission.UserWrite,
    Permission.FileUpload,
  ],

  [Role.Moderator]: [
    Permission.UserRead,
    Permission.UserWrite,
    Permission.FileUpload,
    Permission.FileDelete,
  ],

  [Role.Admin]: [
    Permission.AdminAccess,
    Permission.UserRead,
    Permission.UserWrite,
    Permission.UserDelete,
    Permission.UserManage,
    Permission.FileUpload,
    Permission.FileDelete,
  ],

  [Role.SuperAdmin]: Object.values(Permission),
};

export function getPermissionsForRole(role: Role): Permission[] {
  return rolePermissionsMap[role] ?? [];
}
