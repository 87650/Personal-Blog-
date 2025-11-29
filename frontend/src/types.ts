export type User = {
  id: number;
  username: string;
};

export type Comment = {
  id: number;
  text: string;
  author: User;
  created_at: string;
};

export type Post = {
  id: number;
  title: string;
  content: string;
  author: User;
  created_at: string;
  updated_at: string;
  comments?: Comment[];
};

export type AuthResponse = {
  access: string;
  refresh: string;
};

export type LoginCredentials = {
  username: string;
  password: string;
};

export type RegisterData = {
  username: string;
  email: string;
  password: string;
};

