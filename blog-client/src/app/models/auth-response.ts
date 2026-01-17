export interface AuthResponse {
  token: string;
  expiresIn: number;
  userId: number;
  email: string;
  name: string;
}