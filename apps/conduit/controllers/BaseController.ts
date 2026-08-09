import { APIRequestContext } from "@playwright/test";

//Задача 1. BaseController
export class BaseController {
  request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }
}
