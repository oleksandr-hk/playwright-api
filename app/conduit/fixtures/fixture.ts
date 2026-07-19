import process from "process";
import {
  createUser,
  getAuthToken,
} from "../../utils/conduit/conduit-api-helper";
import { buildNewUser } from "../../utils/conduit/data-generator-utils";
import { RegisterUserData } from "../types";
import { test as base, request as APIRequest } from "@playwright/test";

type AuthFixture = {
  userData: RegisterUserData;
};

export const test = base.extend<AuthFixture>({
  userData: async ({}, use) => {
    const userData = buildNewUser();
    const request = await APIRequest.newContext({
      baseURL: process.env.CONDUIT_BASE_URL,
    });

    await createUser(request, userData);
    await use(userData);
    await request.dispose();
  },

  request: async ({ userData }, use) => {
    const request = await APIRequest.newContext({
      baseURL: process.env.CONDUIT_BASE_URL,
    });
    const authToken = await getAuthToken(
      request,
      userData.email,
      userData.password,
    );
    await request.dispose();

    const authorizedRequest = await APIRequest.newContext({
      baseURL: process.env.CONDUIT_BASE_URL,
      extraHTTPHeaders: {
        Authorization: `Token ${authToken}`,
      },
    });

    await use(authorizedRequest);
    await authorizedRequest.dispose();
  },
});
