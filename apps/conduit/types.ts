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

export type ArticleData = {
  title?: string;
  description?: string;
  body?: string;
  tagList?: string[];
};

export type ArticleAuthor = {
  username: string;
  image: string;
  following: false;
};

export type Article = ArticleData & {
    slug: string;
    createdAt: string;
    updatedAt: string;
    favorited: boolean;
    favoritesCount: number;
    author: ArticleAuthor;
};

export type ArticleResponse = {
  article: Article;
};
