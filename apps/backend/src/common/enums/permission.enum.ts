export enum Permission {
  // Admin
  AdminAccess = 'admin:access',

  // User management
  UserRead = 'user:read',
  UserWrite = 'user:write',
  UserDelete = 'user:delete',
  UserManage = 'user:manage',

  // File management
  FileUpload = 'file:upload',
  FileDelete = 'file:delete',
}
