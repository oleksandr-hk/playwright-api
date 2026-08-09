import { buildNewArticle } from "../../../utils/conduit/data-generator-utils";
import { expect, test } from "../fixtures/controllerProviderFixture";

//Задача 5. Переписати тести на контролери
test.describe("Conduit - Create Article Without Authorization (POST /api/articles)", () => {
  test.use({ isAuthorized: false });

  test("create article - without token should be unauthorized", async ({
    request,
    articleController
  }) => {
    const randomArticle = buildNewArticle();
    const response = await articleController.createArticle(randomArticle, {
      failOnStatusCode: false,
    });

    expect(response.status()).toBe(401);
  });
});

test.describe("Conduit - Validate Article Payload (POST /api/articles)", () => {
  test("create article - without title should return a client error", async ({
    request,
    articleController
  }) => {
    // Arrange
    const articleWithoutTitle = buildNewArticle();
    delete articleWithoutTitle.title;
    // Act
    const response = await articleController.createArticle(
      articleWithoutTitle,
      { failOnStatusCode: false },
    );
    const errorText = await response.text();

    // Assert
    //Application issue 500 error instead of 4xx
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  });
});
