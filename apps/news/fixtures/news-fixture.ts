import { test as base, request as APIRequest } from "@playwright/test";

/*
  Створити фікстуру, яка робить request з X-API-Key. 
  Ключ уже є — отримувати не треба. 
  На відміну від лекції, кроку з логіном не буде: токен одразу підставляється в extraHTTPHeaders.
*/

type NewsFixture = {
  request: any;
}

export const test = base.extend<NewsFixture>({
  request: async ({}, use) => {
    const requestContext = await APIRequest.newContext({
      extraHTTPHeaders: { "X-API-Key": "a343e2e6b6eb4b189eb11ce124408e5a" },
    });
    await use(requestContext);
    await requestContext.dispose();
  },
});
