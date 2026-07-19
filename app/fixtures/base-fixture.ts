import { test as base, request as APIRequest } from "@playwright/test";

type MyFixtures = {
  requestData: {
    title: string;
    price: number;
    description: string;
    categoryId: number;
    images: Array<string>;
  },
  cleanup: void;
  email: string;
};

export const test = base.extend<MyFixtures>({
  email: undefined, 

  request: async ({ request, email }, use) => {
    console.log(email);
    //get auth token
    //create a new request object
    //save token to new request object
    //return request object with token
    const response = await request.post("/api/v1/auth/login", {
      data: {
        email: "john@mail.com",
        password: "changeme",
      },
    });

    const json = await response.json();
    const token = json["access_token"];

    const req = await APIRequest.newContext({
      failOnStatusCode: true,
      extraHTTPHeaders: { Authorization: `Bearer ${token}` },
    });
    await use(req);
  },

  //auto fixture
  cleanup: [
    async ({ request }, use) => {
      console.log('before test')
      await use(undefined);
      console.log('after test')
    }, 
    {auto: false}
  ]
});
