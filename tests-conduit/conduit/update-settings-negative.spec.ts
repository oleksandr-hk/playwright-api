import test, { expect } from "@playwright/test";
import { UserController } from "../../apps/conduit/controllers/UserController";
import { buildNewUser } from "../../apps/utils/conduit/data-generator-utils";

test("user can't update setting without token", async ({ request }) => {
  //Arrange
  const userController = new UserController(request);
  const updatedUser = buildNewUser();

  //! Action;
  const response =
    await test.step("update user settings without token", async () => {
      return await userController.updateUserResponse("", updatedUser, false);
    });

  //Assertion
  expect(response.status()).toBe(401);
});
