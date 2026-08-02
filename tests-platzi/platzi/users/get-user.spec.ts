import { expect, test } from "@playwright/test";
import {
  createUser,
  getAllUsersResponse,
  getUseByIdResponse,
} from "../../../apps/utils/platzi/user-api-helper";
import { User, Users } from "../../../apps/platzi/schemas/user-schema";
import { buildNewUser } from "../../../apps/utils/platzi/data-generator-utils";

test("get customer list returns correct data", async ({ request }) => {
  //act
  const allUsersResponse = await getAllUsersResponse(request);

  //assertions
  await test.step("check response json correspond to expected json schema", async () => {
    const usersArray = await allUsersResponse.json();
    const result = Users.safeParse(usersArray);
    expect(usersArray.length).toBeGreaterThan(0);
    expect(result.success, { message: result.error?.message }).toBeTruthy();
  });

  await test.step("check that status code = 200", async () => {
    expect(allUsersResponse.status()).toBe(200);
  });

  await test.step("check required headers", async () => {
    await test.step("check that headers", async () => {
      const headers = allUsersResponse.headers();

      expect.soft(headers["access-control-allow-origin"]).toBe("*");
      expect
        .soft(headers["content-type"])
        .toBe("application/json; charset=utf-8");
      expect.soft(headers["content-security-policy"]).toContain("base-uri");
      expect.soft(headers["server"]).toBe("Heroku");
    });
  });
});

test("get customer by id endpoint returns correct result", async ({
  request,
}) => {
  //arrange
  const generatedUser = buildNewUser();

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
    expect(fetchedUserResponse.status()).toBe(200);
  });

  await test.step("verify json schema for fetched by id user", async () => {
    const result = User.safeParse(fetchedUser);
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

  })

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
