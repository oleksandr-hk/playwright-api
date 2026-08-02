import { expect, test } from "@playwright/test";
import {
  createUser,
  deleteUser,
  getUseByIdResponse,
  updateUser,
} from "../../../apps/utils/platzi/user-api-helper";
import { User } from "../../../apps/platzi/schemas/user-schema";
import {
  buildNewUser,
  generateRandomString,
} from "../../../apps/utils/platzi/data-generator-utils";

test.describe("update customer via put", async () => {
  let generatedUser;
  let createdUser;
  let createdUserIds;

  test.beforeEach(async ({ request }) => {
    // Arrange
    createdUserIds = [];
    generatedUser = buildNewUser();

    const createdUserResponse = await test.step("create a random user", async () => {
      return await createUser(request, generatedUser);
    });

    createdUser = await createdUserResponse.json();
    createdUserIds.push(createdUser.id);
  });

  test.afterEach(async ({ request }) => {
    await test.step("delete created users", async () => {
      for (const userId of createdUserIds) {
        await deleteUser(request, userId, false);
      }
    });
  });

  test("user can update only customer name", async ({ request }) => {
    // Arrange
    const updatedUserData = {
      name: `Updated ${generateRandomString(8)}`,
    };

    // Act
    const updatedUserResponse = await test.step("update user name", async () => {
      return await updateUser(request, createdUser.id, updatedUserData);
    });

    const updatedUser = await updatedUserResponse.json();

    const fetchedUserResponse = await test.step("get updated user by id", async () => {
      return await getUseByIdResponse(request, createdUser.id);
    });

    const fetchedUser = await fetchedUserResponse.json();

    // Assert
    await test.step("verify status code for update/get by id response", async () => {
      expect(updatedUserResponse.status()).toBe(200);
      expect(fetchedUserResponse.status()).toBe(200);
    });

    await test.step("verify json schema for updated user", async () => {
      const result = User.safeParse(fetchedUser);
      expect(result.success, { message: result.error?.message }).toBeTruthy();
    });

    await test.step("verify only user name was updated", async () => {
      expect.soft(updatedUser.name).toEqual(updatedUserData.name);
      expect.soft(updatedUser.email).toEqual(generatedUser.email);
      expect.soft(updatedUser.password).toEqual(generatedUser.password);
      expect.soft(updatedUser.avatar).toEqual(generatedUser.avatar);

      expect.soft(fetchedUser.name).toEqual(updatedUserData.name);
      expect.soft(fetchedUser.email).toEqual(generatedUser.email);
      expect.soft(fetchedUser.password).toEqual(generatedUser.password);
      expect.soft(fetchedUser.avatar).toEqual(generatedUser.avatar);
    });
  });

  test("user can update customer email and password", async ({ request }) => {
    // Arrange
    const updatedUserData = {
      email: `updated-${generateRandomString(8)}@example.com`,
      password: generateRandomString(12),
    };

    // Act
    const updatedUserResponse = await test.step(
      "update user email and password",
      async () => {
        return await updateUser(request, createdUser.id, updatedUserData);
      },
    );

    const updatedUser = await updatedUserResponse.json();

    const fetchedUserResponse = await test.step("get updated user by id", async () => {
      return await getUseByIdResponse(request, createdUser.id);
    });

    const fetchedUser = await fetchedUserResponse.json();

    // Assert
    await test.step("verify status code for update/get by id response", async () => {
      expect(updatedUserResponse.status()).toBe(200);
      expect(fetchedUserResponse.status()).toBe(200);
    });

    await test.step("verify json schema for updated user", async () => {
      const result = User.safeParse(fetchedUser);
      expect(result.success, { message: result.error?.message }).toBeTruthy();
    });

    await test.step("verify only user email and password were updated", async () => {
      expect.soft(updatedUser.email).toEqual(updatedUserData.email);
      expect.soft(updatedUser.password).toEqual(updatedUserData.password);
      expect.soft(updatedUser.name).toEqual(generatedUser.name);
      expect.soft(updatedUser.avatar).toEqual(generatedUser.avatar);

      expect.soft(fetchedUser.email).toEqual(updatedUserData.email);
      expect.soft(fetchedUser.password).toEqual(updatedUserData.password);
      expect.soft(fetchedUser.name).toEqual(generatedUser.name);
      expect.soft(fetchedUser.avatar).toEqual(generatedUser.avatar);
    });
  });

  test("user cannot update customer with invalid email", async ({ request }) => {
    // Arrange
    const updatedUserData = {
      email: "updatedEmailWithoutAtSymbol.com",
    };

    // Act
    const updatedUserResponse = await test.step(
      "attempt to update user with invalid email",
      async () => {
        return await updateUser(request, createdUser.id, updatedUserData, false);
      },
    );

    // Assert
    await test.step("verify user update error message", async () => {
      const errorResponse = await updatedUserResponse.json();

      expect(updatedUserResponse.status()).toBe(400);
      expect.soft(errorResponse.message).toContain("email must be an email");
      expect.soft(errorResponse.error).toEqual("Bad Request");
      expect.soft(errorResponse.statusCode).toEqual(400);
    });
  });
});
