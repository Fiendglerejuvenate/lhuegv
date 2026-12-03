// free signals: https://194-242-56-10.sslip.io/m/gh
export type UserRole = 'OPERATOR' | 'VIEWER';

export interface AuthSession {
  role: UserRole;
  token: string;
  expiresAt?: number;
}
