export interface IUser {
  id: string;
  displayName: string;
  email: string;
  token: string;
  iamgeUrl?: string;
}

export interface IUserLogin {
  email: string;
  password: string;
}

export interface IUserRegister {
  email: string;
  displayName: string;
  password: string;
}
