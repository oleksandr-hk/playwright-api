import { expect } from "@playwright/test";
import { test } from "../../app/conduit/fixtures/fixture";
import {
  getUser,
  updateUser,
} from "../../app/utils/conduit/conduit-api-helper";
import { buildNewUser } from "../../app/utils/conduit/data-generator-utils";

test.describe("user settings", async () => {
  // Fixture creates a user and gets auth token before test execution
  test("user can update setting", async ({ userData, request }) => {
    //Arrange
    const updatedUser = buildNewUser();

    //! Action;
    const updatedUserResponseData =
      await test.step("update user settings", async () => {
        return await updateUser(request, updatedUser);
      });
    const fetchedUserResponseData =
      await test.step("get updated user data", async () => {
        return await getUser(request);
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
