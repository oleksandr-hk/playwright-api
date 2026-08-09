import { ArticleController } from "../../../apps/conduit/controllers/ArticleController";
import { test as base } from "./fixtures";
import { UserController } from "../../../apps/conduit/controllers/UserController";

type Fixtures = {
  articleController: ArticleController;
  userController: UserController;
};

export const test = base.extend<Fixtures>({
  articleController: async ({ request }, use) => {
    await use(new ArticleController(request));
  },
  userController: async ({ request }, use) => {
    await use(new UserController(request));
  },
});

export { expect } from '@playwright/test';
