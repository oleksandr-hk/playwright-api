import { UserData, UserDataResponse } from "../types";
import { BaseController } from "./BaseController";

//Задача 3. UserController
export class UserController extends BaseController {
  userEndpoint = "api/user";

  async getCurrentUser(options?: {
    failOnStatusCode?: boolean;
    timeout?: number;
  }) {
    return await this.request.get(this.userEndpoint, {
      failOnStatusCode: options?.failOnStatusCode,
    });
  }

  async updateUser(
    userData: UserData,
    options?: { failOnStatusCode?: boolean; timeout?: number },
  ) {
    return await this.request.put(this.userEndpoint, {
      data: {
        user: userData,
      },
      failOnStatusCode: options?.failOnStatusCode,
    });
  }

  async createUser(
    userData: UserData,
    options?: { failOnStatusCode?: boolean; timeout?: number },
  ) {
    return await this.request.put(this.userEndpoint, {
      data: {
        user: userData,
      },
      failOnStatusCode: options?.failOnStatusCode,
    });
  }
}
