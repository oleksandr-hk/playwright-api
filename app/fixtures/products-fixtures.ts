import { request as APIRequest } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { test as base} from "./base-fixture"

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
  requestData: async ({}, use) => {
    const randomNum = Math.floor(Math.random() * 1000000);
    const uniqueTittle = `New Product` + randomNum;
    const data = {
      title: uniqueTittle,
      price: faker.number.int({ min: 1, max: 10000 }),
      description: faker.lorem.text(),
      categoryId: 1,
      images: ["https://placehold.co/600x400"],
    };
    await use(data);
  },
});
