import { buildNewUser } from "../../../utils/conduit/data-generator-utils";
import { expect, test } from "../fixtures/controllerProviderFixture";

test.describe("Conduit - Update User Settings Without Authorization (PUT /api/user)", () => {
  test.use({ isAuthorized: false });

  test("user can't update setting without token", async ({ userController }) => {
    // Arrange
    const updatedUser = buildNewUser();

    // Act
    const response = await userController.updateUser(updatedUser, {
      failOnStatusCode: false,
    });

    // Assert
    expect(response.status()).toBe(401);
  });
});

test.describe("Conduit - Validate User Settings (PUT /api/user)", () => {
  test("update user with invalid email should return validation error", async ({
    userController,
  }) => {
    // Arrange
    const updatedUser = buildNewUser();
    updatedUser.email = "invalid-email";

    // Act
    const response = await userController.updateUser(updatedUser, {
      failOnStatusCode: false,
    });
    const errorText = await response.text();

    // Assert
    expect(response.status()).toBe(422);
    expect(errorText.trim().length).toBeGreaterThan(0);
    expect(errorText.toLowerCase()).toContain("email");
  });
});
