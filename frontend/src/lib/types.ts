export type User = {
  id: number;
  email: string;
  name: string;
};

export type AuthResponse = {
  accessToken: string;
  user: User;
};

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  createdAt: string;
};
