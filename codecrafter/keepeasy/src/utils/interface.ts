
export default interface Users{
    email: string,
    password: string,
    username: string,
    avatar: string,
    is_admin: boolean,
}

export interface User {
  id: string; // or number, depending on your Supabase setup
  email: string;
  username?: string;
  avatar?: string;
  is_admin?: boolean;
}
