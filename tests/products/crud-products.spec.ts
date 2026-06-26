import { test, expect } from "@playwright/test";

import {
  createProduct,
  deleteProduct,
  getAllProductsIds,
  getProductById,
  getProductsBySlug,
  getProductsWithPagination,
  updateProduct,
} from "../utils/api-helper";
import { buildNewProduct, buildUpdatedProduct } from "../utils/data-generator-utils";

test("get a single product by id", async ({ request }) => {
  // Arrange
  const newProduct = buildNewProduct();
  const createdProductResponse = await createProduct(request, newProduct);

  // Action
  const fetchedProduct = await getProductById(
    request,
    createdProductResponse.id,
  );

  // Assertion
  // Response via GET by id
  expect(fetchedProduct).toMatchObject({
    title: newProduct.title,
    price: newProduct.price,
    description: newProduct.description,
    category: {
      id: newProduct.categoryId,
    },
    images: newProduct.images,
  });

  // Response from POST method
  expect(createdProductResponse).toMatchObject({
    title: newProduct.title,
    price: newProduct.price,
    description: newProduct.description,
    category: {
      id: newProduct.categoryId,
    },
    images: newProduct.images,
  });
});

test("get a single product by slug", async ({ request }) => {
  // Arrange
  const newProduct = buildNewProduct();
  await createProduct(request, newProduct);

  // Action
  const fetchedProduct = await getProductsBySlug(request, newProduct.slug);

  // Assertion
  expect(fetchedProduct).toMatchObject({
    title: newProduct.title,
    slug: newProduct.slug,
    price: newProduct.price,
    description: newProduct.description,
    category: {
      id: newProduct.categoryId,
    },
    images: newProduct.images,
  });
});

test("update product", async ({ request }) => {
  // Arrange
  const newProduct = buildNewProduct();
  const createdProductResponse = await createProduct(request, newProduct);

  // Action
  const updatedProduct = buildUpdatedProduct();
  const updatedProductResponse = await updateProduct(
    request,
    createdProductResponse.id,
    updatedProduct,
  );

  const fetchedProductResponse = await getProductById(
    request,
    createdProductResponse.id,
  );

  // Assertion
  expect(updatedProductResponse).toMatchObject({
    title: updatedProduct.title,
    slug: updatedProduct.slug,
    price: updatedProduct.price,
    description: updatedProduct.description,
  });

  expect(fetchedProductResponse).toMatchObject({
    title: updatedProduct.title,
    slug: updatedProduct.slug,
    price: updatedProduct.price,
    description: updatedProduct.description,
  });
});

test("delete product", async ({ request }) => {
  // Arrange
  const newProduct = buildNewProduct();
  const createdProductResponse = await createProduct(request, newProduct);

  // Action
  await deleteProduct(request, createdProductResponse.id);

  // Assertion
  const allProductsIds = await getAllProductsIds(request);
  expect(allProductsIds).not.toContain(createdProductResponse.id);
});

test("pagination return only required amount of elements", async ({
  request,
}) => {
  // Arrange
  const offset = 0;
  const limit = 5;

  // Action
  const products = await getProductsWithPagination(request, offset, limit);

  // Assertion
  expect(products).toHaveLength(limit);
});
