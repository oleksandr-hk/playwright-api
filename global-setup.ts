import { expect, FullConfig, request } from "@playwright/test";

async function globalSetup(config: FullConfig) {
  console.log("Global Setup started 66");
  //check env status before test execution
  let apiRequest = await request.newContext({
    baseURL: config.projects[2].use.baseURL,
  });

  //health check for articles endpoint
  const response = await apiRequest.get("/api/articles", {
    failOnStatusCode: true,
  });
  expect(response).toBeOK();
}

export default globalSetup;
