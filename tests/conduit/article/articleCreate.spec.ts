import { buildNewArticle } from "../../../utils/conduit/data-generator-utils";
import { expect, test } from "../fixtures/controllerProviderFixture";

//Задача 5. Переписати тести на контролери
test.describe("Conduit - Create Article (POST /api/articles)", () => {
  test("create article - should be created successfully", async ({
    request,
    articleController,
  }) => {
    // Arrange
    const newArticle = buildNewArticle();

    // Act
    const articleCreatedResponse =
      await articleController.createArticle(newArticle);
    const articleCreatedJson = (await articleCreatedResponse.json()).article;

    const fetchedArticleResponse = await articleController.getArticleBySlug(
      articleCreatedJson.slug,
    );
    const articleFetchedJson = (await fetchedArticleResponse.json()).article;

    // Assert
    expect(articleCreatedJson).toMatchObject({
      title: newArticle.title,
      description: newArticle.description,
      body: newArticle.body,
      tagList: newArticle.tagList,
    });

    expect(articleFetchedJson).toMatchObject({
      title: newArticle.title,
      description: newArticle.description,
      body: newArticle.body,
      tagList: newArticle.tagList,
    });
  });

  test("create article - description and body are optional", async ({
    request,
    articleController,
  }) => {
    // Arrange
    const articleWithoutOptionalFields = buildNewArticle();
    delete articleWithoutOptionalFields.description;
    delete articleWithoutOptionalFields.body;
    // Act
    const response = await articleController.createArticle(
      articleWithoutOptionalFields,
    );
    const createdArticle = (await response.json()).article;

    // Assert
    expect([200, 201]).toContain(response.status());
    expect(createdArticle).toMatchObject({
      title: articleWithoutOptionalFields.title,
      tagList: articleWithoutOptionalFields.tagList,
    });
    expect(createdArticle.description).toBeFalsy();
    expect(createdArticle.body).toBeFalsy();
  });

  test("create article - duplicate titles should get unique slugs", async ({
    request,
    articleController,
  }) => {
    // Arrange
    const article = buildNewArticle();

    // Act
    const firstResponse = await articleController.createArticle(article);
    const secondResponse = await articleController.createArticle(article);
    const firstArticle = (await firstResponse.json()).article;
    const secondArticle = (await secondResponse.json()).article;

    // Assert
    expect(firstArticle.title).toBe(article.title);
    expect(secondArticle.title).toBe(article.title);
    expect(firstArticle.slug).not.toBe(secondArticle.slug);
  });
});
