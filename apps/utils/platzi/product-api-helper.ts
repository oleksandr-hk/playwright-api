import { APIRequestContext } from "@playwright/test";
import { getRandomElement } from "./data-generator-utils";

/** Fetches all products from the products endpoint. */
export async function getAllProducts(request: APIRequestContext) {
  const response = await request.get("api/v1/products", {
    failOnStatusCode: true,
  });
  const products = await response.json();
  return products;
}

/** Fetches all product ids from the products endpoint. */
export async function getAllProductsIds(request: APIRequestContext) {
  const response = await request.get("api/v1/products", {
    failOnStatusCode: true,
  });
  const products = await response.json();
  return products.map((product) => product.id);
}

/** Returns a product id that is not present in the current products list. */
export async function getNonExistentProductId(request: APIRequestContext) {
  const productsIds = await getAllProductsIds(request);
  return Math.max(...productsIds) + 1;
}

/** Fetches all products and returns one random product. */
export async function getRandomProduct(request: APIRequestContext) {
  const products = await getAllProducts(request);
  return getRandomElement(products);
}

/** Fetches a single product by id. */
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

/** Fetches products filtered by title. */
export async function getProductsByTitle(
  request: APIRequestContext,
  productTitle: string,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products`, {
    failOnStatusCode,
    params: {
      title: productTitle,
    },
  });
  const productsWithTitle = await response.json();
  return productsWithTitle;
}

/** Fetches products filtered by exact price. */
export async function getProductsByPrice(
  request: APIRequestContext,
  productPrice: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products`, {
    failOnStatusCode,
    params: {
      price: productPrice,
    },
  });
  const productsWithPrice = await response.json();
  return productsWithPrice;
}

/** Fetches products filtered by minimum and maximum price. */
export async function getProductsByPriceRange(
  request: APIRequestContext,
  priceMin: number,
  priceMax: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products`, {
    failOnStatusCode,
    params: {
      price_min: priceMin,
      price_max: priceMax,
    },
  });
  const productsWithPrice = await response.json();
  return productsWithPrice;
}

/** Fetches products filtered by category id. */
export async function getProductsByCategory(
  request: APIRequestContext,
  categoryId: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products`, {
    failOnStatusCode,
    params: {
      categoryId,
    },
  });
  const productsWithPrice = await response.json();
  return productsWithPrice;
}

/** Fetches products filtered by category, title, and price range. */
export async function getProductsByJoinFilters(
  request: APIRequestContext,
  categoryId: number,
  title: string,
  priceMin: number,
  priceMax: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products`, {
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

/** Fetches a product by its slug. */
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

/** Fetches products using offset and limit pagination. */
export async function getProductsWithPagination(
  request: APIRequestContext,
  offset: number,
  limit: number,
  failOnStatusCode: boolean = true,
) {
  const response = await request.get(`api/v1/products`, {
    failOnStatusCode,
    params: {
      offset,
      limit,
    },
  });
  const productsWithOffsetAndLimit = await response.json();
  return productsWithOffsetAndLimit;
}

/** Creates a product with the provided product data. */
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

/** Updates a product by id with the provided product data. */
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

/** Deletes a product by id. */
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
