import test, {
  request as APIRequest,
  APIRequestContext,
} from '@playwright/test';

class ArticleController {
  // property або властивість
  request: APIRequestContext;
  articlesEndpoint = '/api/articles';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // метод або method
  async getArticle(params: { offset: number; limit: number }) {
    const response = await this.request.get(this.articlesEndpoint, {
      params: params,
      failOnStatusCode: true,
    });

    return response;
  }

  async createArticle(article: {
    author: {};
    title: string;
    description: string;
    body: string;
    tagList: Array<string>;
  }) {
    await this.request.post('/api/articles', {
      headers: {
        //   authorization: `Token ${token}`,
      },
      data: {
        article: article,
      },
      failOnStatusCode: true,
    });
  }
}

// =>
test('working with class', async ({ request }) => {
  const articleController = new ArticleController(request);

  // await articleController.createArticle();
  const response = await articleController.getArticle({ offset: 0, limit: 10 });

  console.log(await response.json());
});
