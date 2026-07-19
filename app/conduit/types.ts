export type RegisterUserData = {
  email: string;
  password: string;
  username: string;
};

export type AuthUserData = {
  email: string;
  password: string;
};

export type RegisteredUserData = {
  username: string;
  email: string;
  token: string;
};

export type RegisterUserResponse = {
  user: RegisteredUserData;
};

export type UserData = {
  bio: string;
  email: string;
  image: string;
  password: string;
  username: string;
};

export type UserDataResponse = {
  user: UserData;
};
