import { expect } from "@playwright/test";
import { createArticle } from "../../../apps/utils/conduit/conduit-api-helper";
import { test } from "../../../apps/conduit/fixtures/fixture";

const articles = [
  {
    title: "Setup article 1",
    description: "desc 1",
    body: "body 1",
    tagList: ["setup"],
  },
  {
    title: "Setup article 2",
    description: "desc 2",
    body: "body 2",
    tagList: ["setup"],
  },
  {
    title: "Setup article 3",
    description: "desc 3",
    body: "body 3",
    tagList: ["setup"],
  },
];

for (const article of articles) {
  test(`create article ${article.title}`, async ({ request }) => {
    console.log("Article setup")
    const responseArticle = await createArticle(request, article);
    expect(responseArticle.title).toBe(article.title);
    expect(responseArticle.description).toBe(article.description);
    expect(responseArticle.body).toBe(article.body);
    expect(responseArticle.tagList).toEqual(article.tagList);
  });
}
