import { expect, test } from "@playwright/test";
import {
  checkEmailAvailability,
  createUser,
  deleteUser,
} from "../../../apps/utils/platzi/user-api-helper";
import {
  buildNewUser,
  generateRandomString,
} from "../../../apps/utils/platzi/data-generator-utils";

test.describe("check email availability via post", async () => {
  let createdUserIds;

  test.beforeEach(async () => {
    createdUserIds = [];
  });

  test.afterEach(async ({ request }) => {
    await test.step("delete created users", async () => {
      for (const userId of createdUserIds) {
        await deleteUser(request, userId, false);
      }
    });
  });

  // Expected failure: API/application issue, free email returns isAvailable: false.
  test.fail("available email returns true", async ({ request }) => {
    // Arrange
    const availableEmail = `available-${generateRandomString(12)}@example.com`;

    // Act
    const availabilityResponse = await test.step(
      "check available email",
      async () => {
        return await checkEmailAvailability(request, availableEmail);
      },
    );

    const availability = await availabilityResponse.json();

    // Assert
    await test.step("verify email is available", async () => {
      expect(availabilityResponse.status()).toBe(201);
      expect(availability).toEqual({
        isAvailable: true,
      });
    });
  });

  test("registered email returns false", async ({ request }) => {
    // Arrange
    const generatedUser = buildNewUser();

    const createdUserResponse = await test.step("create a random user", async () => {
      return await createUser(request, generatedUser);
    });

    const createdUser = await createdUserResponse.json();
    createdUserIds.push(createdUser.id);

    // Act
    const availabilityResponse = await test.step(
      "check registered email",
      async () => {
        return await checkEmailAvailability(request, generatedUser.email);
      },
    );

    const availability = await availabilityResponse.json();

    // Assert
    await test.step("verify email is not available", async () => {
      expect(availabilityResponse.status()).toBe(201);
      expect(availability).toEqual({
        isAvailable: false,
      });
    });
  });

  // Expected failure: API/application issue, free email returns isAvailable: false before creation.
  test.fail("email becomes unavailable after user creation", async ({ request }) => {
    // Arrange
    const generatedUser = buildNewUser();
    generatedUser.email = `available-before-create-${generateRandomString(12)}@example.com`;

    const beforeCreateAvailabilityResponse = await test.step(
      "check email before user creation",
      async () => {
        return await checkEmailAvailability(request, generatedUser.email);
      },
    );

    const beforeCreateAvailability =
      await beforeCreateAvailabilityResponse.json();

    const createdUserResponse = await test.step("create user with checked email", async () => {
      return await createUser(request, generatedUser);
    });

    const createdUser = await createdUserResponse.json();
    createdUserIds.push(createdUser.id);

    // Act
    const afterCreateAvailabilityResponse = await test.step(
      "check email after user creation",
      async () => {
        return await checkEmailAvailability(request, generatedUser.email);
      },
    );

    const afterCreateAvailability = await afterCreateAvailabilityResponse.json();

    // Assert
    await test.step("verify email availability changed", async () => {
      expect(beforeCreateAvailabilityResponse.status()).toBe(201);
      expect(createdUserResponse.status()).toBe(201);
      expect(afterCreateAvailabilityResponse.status()).toBe(201);

      expect(beforeCreateAvailability).toEqual({
        isAvailable: true,
      });
      expect(afterCreateAvailability).toEqual({
        isAvailable: false,
      });
    });
  });
});
