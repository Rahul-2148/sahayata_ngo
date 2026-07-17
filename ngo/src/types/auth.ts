import { UserRole } from '@/constants/roles';

// User Types
export interface IUser {
  _id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
  role: UserRole;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserProfile extends Omit<IUser, 'status'> {
  bio?: string;
  organization?: string;
  location?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
}

// Auth Types
export interface IAuthCredentials {
  email: string;
  password: string;
}

export interface IAuthResponse {
  user: IUser;
  accessToken: string;
  refreshToken: string;
}

export interface ISignUpData extends IAuthCredentials {
  name: string;
  confirmPassword: string;
}

// JWT Payload
export interface IJWTPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

// Session Types
export interface ISession {
  user: IUser;
  accessToken: string;
  expires: string;
}

// API Response Types
export interface IApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  statusCode: number;
}

export interface IPaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}
