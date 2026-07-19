import { APIRequestContext } from "@playwright/test";

/** Sends a GET request for all users and returns the raw response. */
export async function getAllUsersResponse (request: APIRequestContext, failOnStatusCode: boolean = true) {
  return await request.get("api/v1/users", {failOnStatusCode});
};

/** Fetches all users and returns the parsed response body. */
export async function getAllUsers (request: APIRequestContext, failOnStatusCode: boolean = true) {
  const response = await getAllUsersResponse(request, failOnStatusCode);
  const usersArray = await response.json();
  return usersArray;
};

/** Sends a GET request for a user by id and returns the raw response. */
export async function getUseByIdResponse (request: APIRequestContext, userId : number, failOnStatusCode: boolean = true) {
  return await request.get(`api/v1/users/${userId}`, {failOnStatusCode});
};

export async function createUser(request: APIRequestContext, user, failOnStatusCode: boolean = true) {
  return await request.post("api/v1/users", {
    failOnStatusCode,
    data: user
  })
};

/** Sends a PUT request to update a user by id and returns the raw response. */
export async function updateUser(request: APIRequestContext, userId: number, userData, failOnStatusCode: boolean = true) {
  return await request.put(`api/v1/users/${userId}`, {
    failOnStatusCode,
    data: userData
  })
};

/** Sends a DELETE request for a user by id and returns the raw response. */
export async function deleteUser(request: APIRequestContext, userId: number, failOnStatusCode: boolean = true) {
  return await request.delete(`api/v1/users/${userId}`, {failOnStatusCode});
};

/** Sends a POST request to check whether a user email is available. */
export async function checkEmailAvailability(request: APIRequestContext, email: string, failOnStatusCode: boolean = true) {
  return await request.post("api/v1/users/is-available", {
    failOnStatusCode,
    data: { email }
  });
};
