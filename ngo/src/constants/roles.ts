// User roles for RBAC
export enum UserRole {
  USER = 'USER',
  TEAM_MEMBER = 'TEAM_MEMBER',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
  DEVELOPER = 'DEVELOPER',
}

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  [UserRole.USER]: 1,
  [UserRole.TEAM_MEMBER]: 2,
  [UserRole.ADMIN]: 3,
  [UserRole.SUPER_ADMIN]: 4,
  [UserRole.DEVELOPER]: 2,
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  [UserRole.USER]: ['read:profile', 'read:donations', 'create:donation'],
  [UserRole.TEAM_MEMBER]: [
    'read:profile',
    'read:team',
    'write:team',
    'read:donations',
  ],
  [UserRole.ADMIN]: [
    'read:all',
    'write:users',
    'write:teams',
    'read:donations',
    'write:donations',
    'read:reports',
  ],
  [UserRole.SUPER_ADMIN]: [
    'admin:all',
    'write:admin_users',
    'manage:payments',
    'manage:system',
  ],
  [UserRole.DEVELOPER]: [
    'read:api',
    'access:dashboard',
    'manage:integrations',
    'read:logs',
  ],
};

export const DASHBOARD_ROUTES: Record<UserRole, string> = {
  [UserRole.USER]: '/user/dashboard',
  [UserRole.TEAM_MEMBER]: '/team/dashboard',
  [UserRole.ADMIN]: '/admin/dashboard',
  [UserRole.SUPER_ADMIN]: '/super-admin/dashboard',
  [UserRole.DEVELOPER]: '/developer/dashboard',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.USER]: 'User',
  [UserRole.TEAM_MEMBER]: 'Team Member',
  [UserRole.ADMIN]: 'Administrator',
  [UserRole.SUPER_ADMIN]: 'Super Administrator',
  [UserRole.DEVELOPER]: 'Developer',
};
