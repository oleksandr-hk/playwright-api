import { buildNewUser } from "../../app/utils/conduit/data-generator-utils";
import { UserController } from "../../app/controllers/UserController";
import process from "process";
import { test } from "../../app/conduit/fixtures/fixture";
import { expect, request as APIRequest } from "@playwright/test";

test.describe("user settings", async () => {
  test("user can successfully update setting", async ({
    userData,
    request,
  }) => {
    //Arrange
    const userController = new UserController(request);
    const updatedUser = buildNewUser();

    //! Action;
    const authToken = await userController.login(
      userData.email,
      userData.password,
    );

    const updatedUserResponseData =
      await test.step("update user settings", async () => {
        return await userController.updateUser(authToken, updatedUser);
      });
    const fetchedUserResponseData =
      await test.step("get updated user data", async () => {
        return userController.getCurrentUser(authToken);
      });

    //Assertion
    await test.step("Verify updated setting", async () => {
      expect(updatedUserResponseData).toMatchObject({
        username: updatedUser.username,
        email: updatedUser.email,
        image: updatedUser.image,
        bio: updatedUser.bio,
      });
      expect(fetchedUserResponseData).toMatchObject({
        username: updatedUser.username,
        email: updatedUser.email,
        image: updatedUser.image,
        bio: updatedUser.bio,
      });
    });
  });
});
