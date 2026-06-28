import { APIRequestContext } from "@playwright/test";
import { getRandomElement, getRandomInt } from "./data-generator-utils";


export async function getAllProducts(request: APIRequestContext) {
  const response = await request.get("api/v1/products", {
    failOnStatusCode: true,
  });
  const products = await response.json();
  return products;
}

export async function getAllProductsIds(request: APIRequestContext) {
  const response = await request.get("api/v1/products", {
    failOnStatusCode: true,
  });
  const products = await response.json();
  return products.map((product) => product.id);
}

export async function getNonExistentProductId(request: APIRequestContext) {
  const productsIds = await getAllProductsIds(request);
  return Math.max(...productsIds) + 1;
}

export async function getRandomProduct(request: APIRequestContext) {
  const products = await getAllProducts(request);
  return getRandomElement(products);
}

export async function getProductById(
  request: APIRequestContext,
  productId: number,
  failOnStatusCode:  boolean = true
) {
  const response = await request.get(`api/v1/products/${productId}`, {
    failOnStatusCode,
  });
  const product = await response.json();
  return product;
}

export async function getProductsByTitle(
  request: APIRequestContext,
  productTitle: string,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products/`, {
    failOnStatusCode,
    params: {
      title: productTitle,
    },
  });
  const productsWithTitle = await response.json();
  return productsWithTitle;
}

export async function getProductsByPrice(
  request: APIRequestContext,
  productPrice: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products/`, {
    failOnStatusCode,
    params: {
      price: productPrice,
    },
  });
  const productsWithPrice = await response.json();
  return productsWithPrice;
}

export async function getProductsByPriceRange(
  request: APIRequestContext,
  priceMin: number,
  priceMax: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products/`, {
    failOnStatusCode,
    params: {
      price_min: priceMin,
      price_max: priceMax,
    },
  });
  const productsWithPrice = await response.json();
  return productsWithPrice;
}

export async function getProductsByCategory(
  request: APIRequestContext,
  categoryId: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products/`, {
    failOnStatusCode,
    params: {
      categoryId,
    },
  });
  const productsWithPrice = await response.json();
  return productsWithPrice;
}

export async function getProductsByJoinFilters(
  request: APIRequestContext,
  categoryId: number,
  title: string,
  priceMin: number,
  priceMax: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products/`, {
    failOnStatusCode,
    params: {
      categoryId,
      title,
      price_min: priceMin,
      price_max: priceMax,
    },
  });
  const productsWithFilters = await response.json();
  return productsWithFilters;
}

export async function getProductsBySlug(
  request: APIRequestContext,
  slug: string,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products/slug/${slug}`, {
    failOnStatusCode,
  });
  const productsWithRequiredSlug = await response.json();
  return productsWithRequiredSlug;
}

export async function getProductsWithPagination(
  request: APIRequestContext,
  offset: number,
  limit: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products/`, {
    failOnStatusCode,
    params: {
      offset,
      limit,
    },
  });
  const productsWithOffsetAndLimit = await response.json();
  return productsWithOffsetAndLimit;
}

export async function createProduct(
  request: APIRequestContext,
  productData,
  failOnStatusCode: boolean = true,
) {
  const response = await request.post("api/v1/products", {
    failOnStatusCode,
    data: productData,
  });
  const createdProduct = await response.json();
  return createdProduct;
}

export async function updateProduct(
  request: APIRequestContext,
  productId: number,
  productData,
  failOnStatusCode: boolean = true,
) {
  const response = await request.put(`api/v1/products/${productId}`, {
    failOnStatusCode,
    data: productData,
  });
  const updatedProduct = await response.json();
  return updatedProduct;
}

export async function deleteProduct(
  request: APIRequestContext,
  productId: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.delete(`api/v1/products/${productId}`, {
    failOnStatusCode,
  });
  const deletedProduct = await response.json();
  return deletedProduct;
}
