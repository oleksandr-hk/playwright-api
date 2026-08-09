import { ArticleData } from "../types";
import { BaseController } from "./BaseController";

//Задача 2. ArticleController через extends
export class ArticleController extends BaseController {
  articlesEndpoint = "/api/articles";

  async getArticles(
    params?: {
      offset?: number;
      limit?: number;
      tag?: string;
      author?: string;
      favorited?: string;
    },
    options?: { failOnStatusCode?: boolean; timeout?: number },
  ) {
    return await this.request.get(this.articlesEndpoint, {
      params: params,
      failOnStatusCode: options?.failOnStatusCode,
    });
  }

  async getArticleBySlug(
    slug: string,
    options?: { failOnStatusCode?: boolean; timeout?: number },
  ) {
    return await this.request.get(this.articlesEndpoint + `/${slug}`, {
      failOnStatusCode: options?.failOnStatusCode,
    });
  }

  async createArticle(
    article: ArticleData,
    options?: { failOnStatusCode?: boolean; timeout?: number },
  ) {
    return await this.request.post(this.articlesEndpoint, {
      data: {
        article: article,
      },
      failOnStatusCode: options?.failOnStatusCode,
    });
  }
}
