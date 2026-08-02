import { expect, test } from "@playwright/test";
import {
  createUser,
  getAllUsers,
  getUseByIdResponse,
} from "../../../apps/utils/platzi/user-api-helper";
import { User } from "../../../apps/platzi/schemas/user-schema";
import { buildNewUser } from "../../../apps/utils/platzi/data-generator-utils";

test.describe("create customer via post", async () => {
  let generatedUser;

  test.beforeEach(async ({ request }) => {
    //arrange
    generatedUser = buildNewUser();
  });

  test("create customer", async ({ request }) => {
    const createdUserResponse =
      await test.step("create a random user", async () => {
        return await createUser(request, generatedUser);
      });

    //created user from response
    const createdUser = await createdUserResponse.json();

    //action
    const fetchedUserResponse = await test.step("get user by id", async () => {
      return await getUseByIdResponse(request, createdUser.id);
    });

    //fetched user from get by id response
    const fetchedUser = await fetchedUserResponse.json();

    //assertion
    await test.step("verify status code for create/get by id response", async () => {
      expect(createdUserResponse.status()).toBe(201);
    });

    await test.step("verify json schema for fetched by id user", async () => {
      const result = User.safeParse(createdUser);
      expect(result.success, { message: result.error?.message }).toBeTruthy();
    });

    await test.step("verify created user and fetch by id responses contains correct data", async () => {
      //created user response verification
      expect.soft(createdUser.name).toEqual(generatedUser.name);
      expect.soft(createdUser.email).toEqual(generatedUser.email);
      expect.soft(createdUser.password).toEqual(generatedUser.password);
      expect.soft(createdUser.avatar).toEqual(generatedUser.avatar);

      //fetched by id response
      expect.soft(fetchedUser.name).toEqual(generatedUser.name);
      expect.soft(fetchedUser.email).toEqual(generatedUser.email);
      expect.soft(fetchedUser.password).toEqual(generatedUser.password);
      expect.soft(fetchedUser.avatar).toEqual(generatedUser.avatar);
    });

    await test.step("check required headers", async () => {
      await test.step("check that headers", async () => {
        const headers = fetchedUserResponse.headers();

        expect.soft(headers["access-control-allow-origin"]).toBe("*");
        expect
          .soft(headers["content-type"])
          .toBe("application/json; charset=utf-8");
        expect.soft(headers["content-security-policy"]).toContain("base-uri");
        expect.soft(headers["server"]).toBe("Heroku");
      });
    });
  });

  test("user can't create a customer without required fields", async ({
    request,
  }) => {
    //arrange
    delete generatedUser.name;

    //act
    const createdUserResponse =
      await test.step("attempt to create user without name", async () => {
        return await createUser(request, generatedUser, false);
      });

    //assert
    await test.step("verify user wasn't created", async () => {
      expect(createdUserResponse.status()).toBe(500);
      const allUsers = await getAllUsers(request);
      expect(
        allUsers.find((user) => user.email == generatedUser.email),
      ).toBeFalsy();
    });
  });

  test("user can't create a customer with invalid email", async ({
    request,
  }) => {
    //arrange
    generatedUser.email = "testEmailgmail.com";

    //act
    const createdUserResponse =
      await test.step("attempt to create user with invalid email", async () => {
        return await createUser(request, generatedUser, false);
      });

    //assert
    await test.step("verify user wasn't created", async () => {
      expect(createdUserResponse.status()).toBe(400);
      const allUsers = await getAllUsers(request);
      expect(
        allUsers.find((user) => user.email == generatedUser.email),
      ).toBeFalsy();
    });

    await test.step("verify user creation error message", async () => {
      const errorResponse = await createdUserResponse.json();
      expect.soft(errorResponse.message).toContain("email must be an email");
      expect.soft(errorResponse.error).toEqual("Bad Request");
      expect.soft(errorResponse.statusCode).toEqual(400);
    });
  });
});
