import { test } from "../../../app/news/fixtures/news-fixture";
import { expect } from "@playwright/test";
import { testData } from "../../../app/news/test-data/get-news.data";

for (const {
  testName,
  params,
  expectedStatusCode,
  expectedResponseStatus,
  expectedErrorCode,
} of testData) {
  test(`get news: ${testName}`, async ({ request }) => {
    const response = await request.get("/v2/everything", {
      params,
    });

    const responseBody = await response.json();

    expect(response.status()).toBe(expectedStatusCode);
    expect(responseBody.status).toBe(expectedResponseStatus);

    if (expectedErrorCode) {
      expect(responseBody.code).toBe(expectedErrorCode);
    }
  });
}
