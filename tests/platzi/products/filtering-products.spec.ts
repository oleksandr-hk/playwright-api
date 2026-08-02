import { expect, test } from "@playwright/test";
import {
  getProductsByTitle,
  getRandomProduct,
  getProductsByPrice,
  getProductsByPriceRange,
  getProductsByCategory,
  getProductsByJoinFilters,
  getProductsWithPagination,
} from "../../../apps/utils/platzi/product-api-helper";
import {
  generateRandomString,
  getRandomInt,
} from "../../../apps/utils/platzi/data-generator-utils";

test.describe("GET products by title", { tag: ["@getProductByTitle"] }, () => {
  test("product search by valid title return results", async ({ request }) => {
    // Arrange
    const randomProduct = await getRandomProduct(request);

    // Action
    const productsByTitle = await getProductsByTitle(
      request,
      randomProduct.title,
    );

    // Assertion
    expect(productsByTitle.length).toBeGreaterThan(0);

    for (const product of productsByTitle) {
      expect(product.title).toBeDefined();
      expect(randomProduct.title).toBeDefined();

      expect(product.title).toContain(randomProduct.title);
    }
  });

  test("product search by invalid title return zero results", async ({
    request,
  }) => {
    // Arrange
    const randomStringLength = 5;
    const randomProduct = await getRandomProduct(request);
    const invalidProductTitle =
      randomProduct.title + generateRandomString(randomStringLength);

    // Action
    const productsByTitle = await getProductsByTitle(
      request,
      invalidProductTitle,
      false,
    );

    // Assertion
    expect(productsByTitle).toHaveLength(0);
  });
});

test.describe("GET products by price", { tag: ["@getProductByPrice"] }, () => {
  test("get product by price", async ({ request }) => {
    // Arrange
    const randomProduct = await getRandomProduct(request);

    // Action
    const productsByPrice = await getProductsByPrice(
      request,
      randomProduct.price,
    );

    // Assertion
    expect(productsByPrice.length).toBeGreaterThan(0);

    for (const product of productsByPrice) {
      expect(product.price).toBeDefined();
      expect(randomProduct.price).toBeDefined();

      expect(product.price).toBe(randomProduct.price);
    }
  });

  test("get products by invalid price returns 0 results", async ({
    request,
  }) => {
    // Arrange
    const notValidPrice = getRandomInt(-100, 0);

    // Action
    const productsByPrice = await getProductsByPrice(request, notValidPrice);

    // Assertion
    expect(productsByPrice).toHaveLength(0);
  });

  // Expected failure: API/application issue, price range filtering does not work correctly.
  test.fail(
    "get products by price range returns products within price range",
    async ({ request }) => {
      // Arrange
      const randomProduct = await getRandomProduct(request);
      const minPrice = 0;
      const maxPrice = randomProduct.price;

      // Action
      const productsByPrice = await getProductsByPriceRange(
        request,
        minPrice,
        maxPrice,
      );

      // Assertion
      expect(productsByPrice.length).toBeGreaterThan(0);

      for (const product of productsByPrice) {
        expect(product.price).toBeDefined();
        expect(minPrice).toBeDefined();
        expect(maxPrice).toBeDefined();

        expect(product.price).toBeGreaterThanOrEqual(minPrice);
        expect(product.price).toBeLessThanOrEqual(maxPrice);
      }
    },
  );

  // Expected failure: API/application issue, invalid price range filtering does not work correctly.
  test.fail(
    "get products by invalid price range returns zero products",
    async ({ request }) => {
      // Arrange
      const randomProduct = await getRandomProduct(request);
      const minPrice = randomProduct.price;
      const maxPrice = 0;

      // Action
      const productsByPrice = await getProductsByPriceRange(
        request,
        minPrice,
        maxPrice,
      );

      // Assertion
      expect(productsByPrice).toHaveLength(0);
    },
  );
});

test.describe(
  "GET products by category",
  { tag: ["@getProductsByCategory"] },
  () => {
    test("get products by valid category", async ({ request }) => {
      // Arrange
      const randomProduct = await getRandomProduct(request);

      // Action
      const productsByCategory = await getProductsByCategory(
        request,
        randomProduct.category.id,
      );

      // Assertion
      expect(productsByCategory.length).toBeGreaterThan(0);

      for (const product of productsByCategory) {
        expect(product.category).toBeDefined();
        expect(product.category.id).toBeDefined();
        expect(randomProduct.category).toBeDefined();
        expect(randomProduct.category.id).toBeDefined();

        expect(product.category.id).toBe(randomProduct.category.id);
      }
    });

    test("get products by invalid category id", async ({ request }) => {
      // Arrange
      const invalidCategoryId = getRandomInt(1000, 2000);

      // Action
      const productsByCategory = await getProductsByCategory(
        request,
        invalidCategoryId,
      );

      // Assertion
      expect(productsByCategory).toHaveLength(0);
    });
  },
);

test("get products by join filters", async ({ request }) => {
  // Arrange
  const randomProduct = await getRandomProduct(request);
  const minPrice = 0;
  const maxPrice = randomProduct.price;

  // Action
  const productsByFilters = await getProductsByJoinFilters(
    request,
    randomProduct.category.id,
    randomProduct.title,
    minPrice,
    maxPrice,
  );

  // Assertion
  expect(productsByFilters.length).toBeGreaterThan(0);

  for (const product of productsByFilters) {
    expect(product.category.id).toBe(randomProduct.category.id);
    expect(product.title).toContain(randomProduct.title);
    expect(product.price).toBeGreaterThanOrEqual(minPrice);
    expect(product.price).toBeLessThanOrEqual(maxPrice);
  }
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
