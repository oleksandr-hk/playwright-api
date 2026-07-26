import { APIRequestContext } from "@playwright/test";
import { UserData, UserDataResponse } from "../conduit/types";

export class UserController {
  request: APIRequestContext;
  userEndpoint = "api/users";

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async login(email: string, password: string): Promise<string> {
    const response = await this.request.post("/api/users/login", {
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

  async getCurrentUser(token: string) {
    const response = await this.request.get("/api/user", {
      headers: {
        Authorization: `Token ${token}`,
      },
      failOnStatusCode: true,
    });

    const json: UserDataResponse = await response.json();
    return json.user;
  }

  async updateUser(token: string, userData: UserData): Promise<UserData> {
    const response = await this.updateUserResponse(token, userData);

    const json: UserDataResponse = await response.json();
    return json.user;
  }

  async updateUserResponse(
    token: string,
    userData: UserData,
    failOnStatusCode = true,
  ) {
    return await this.request.put("/api/user", {
      headers: token ? { Authorization: `Token ${token}` } : {},
      data: {
        user: userData,
      },
      failOnStatusCode,
    });
  }
}
