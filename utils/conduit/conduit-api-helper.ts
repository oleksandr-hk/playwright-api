import { APIRequestContext } from "@playwright/test";
import {
  Article,
  ArticleData,
  ArticleResponse,
  RegisteredUserData,
  RegisterUserData,
  RegisterUserResponse,
  UserData,
  UserDataResponse,
} from "../../apps/conduit/types";

/** Get auth token for user*/
export async function getAuthToken(
  request: APIRequestContext,
  email: string,
  password: string,
) {
  const response = await request.post("/api/users/login", {
    data: {
      user: {
        email,
        password,
      },
    },
    failOnStatusCode: true,
  });

  const json = await response.json();
  return await json.user.token;
}

/**create new user for conduit project*/
export async function createUser(
  request: APIRequestContext,
  userData: RegisterUserData,
): Promise<RegisteredUserData> {
  const response = await request.post("/api/users", {
    data: {
      user: userData,
    },
    failOnStatusCode: true,
  });

  const json: RegisterUserResponse = await response.json();
  return json.user;
}

/**update user for conduit project*/
export async function updateUser(
  request: APIRequestContext,
  userData: UserData,
): Promise<UserData> {
  const response = await request.put("/api/user", {
    data: {
      user: userData,
    },
    failOnStatusCode: true,
  });

  const json: UserDataResponse = await response.json();
  return json.user;
}

/**get user for conduit project*/
export async function getUser(request: APIRequestContext): Promise<UserData> {
  const response = await request.get("/api/user", {
    failOnStatusCode: true,
  });

  const json: UserDataResponse = await response.json();
  return json.user;
}

export async function createArticle(
  request: APIRequestContext,
  article: ArticleData,
): Promise<Article> {
  const response = await request.post("/api/articles", {
    data: {
      article
    },
    failOnStatusCode: true,
  });

  const json: ArticleResponse = await response.json();
  return json.article;
}
