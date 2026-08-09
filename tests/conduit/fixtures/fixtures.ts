import {
  APIRequestContext,
  test as base,
  request as APIRequest,
  expect,
} from "@playwright/test";
import { promises } from "fs";

type Fixtures = {
  isAuthorized: boolean;
  nonAuthRequest: APIRequestContext;
  user: string;
};

export const test = base.extend<Fixtures>({
  isAuthorized: true,
  user: process.env.CONDUIT_EMAIL || "admin@gm.com",
  request: async ({ request, isAuthorized, user }, use) => {
    if (isAuthorized === true) {
      // отримаємо токен
      const token = await getToken(request, user);

      // const isValid = await isTokenValid(request, token);

      // створюємо новий контекст реквесту
      const req = await APIRequest.newContext({
        baseURL: process.env.CONDUIT_BASE_URL,
        extraHTTPHeaders: {
          Authorization: `Token ${token}`,
        },
      });

      // повертаємо новий контекст
      await use(req);
      await req.dispose();
    } else {
      await use(request);
    }
  },
  nonAuthRequest: async ({ request }, use) => {
    await use(request);
  },
});

export { expect } from "@playwright/test";

async function isTokenValid(request: APIRequestContext, token: string) {
  if (token.split(".").length !== 3 || /\s/.test(token)) {
    return false;
  }

  const response = await request.get("/api/user", {
    headers: {
      Authorization: `Token ${token}`,
    },
    failOnStatusCode: false,
  });

  return response.ok();
}

async function getToken(request: APIRequestContext, email: string) {
  let token: string;

  try {
    console.log("reading existing token");
    token = (await promises.readFile(".token", { encoding: "utf-8" })).trim();

    console.log("checking existing token");
    const isValid = await isTokenValid(request, token);
    expect(isValid).toBeTruthy();
    console.log("existing token is valid");
  } catch (error) {
    console.log("getting new token");
    const response = await request.post("/api/users/login", {
      data: {
        user: {
          email: email,
          password: process.env.CONDUIT_PASSWORD,
        },
      },
      failOnStatusCode: true,
    });

    const json = await response.json();
    token = json["user"]["token"];

    console.log("saving new token to file .token");
    const temporaryTokenFile = `.token.${process.pid}-${Date.now()}-${Math.random()}`;
    await promises.writeFile(temporaryTokenFile, token);
    await promises.rename(temporaryTokenFile, ".token");
    console.log("token saved");
  }

  return token;
}
