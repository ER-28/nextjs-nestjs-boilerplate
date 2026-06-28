export const jwtConstants = {
  secret: process.env.JWT_SECRET || 'dev-secret-change-in-production',
  expiresIn: 60 * 60 * 24 * 7, // 7 days in seconds
};
