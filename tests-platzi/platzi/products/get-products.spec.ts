import { expect, test } from "@playwright/test";
import { buildNewProduct } from "../../../apps/utils/platzi/data-generator-utils";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProductsBySlug,
} from "../../../apps/utils/platzi/product-api-helper";

test.describe("Get a product", async () => {
  //global variables for whole describe section
  let createdProduct;
  let createdProductResponse;

  test.beforeEach(async ({ request }) => {
    // Arrange
    createdProduct = buildNewProduct();
    createdProductResponse = await createProduct(request, createdProduct);
  });

  test("get a single product by id", async ({ request }) => {
    // Action
    const fetchedProduct =
      await test.step("Fetch newly created product", async () => {
        return await getProductById(request, createdProductResponse.id);
      });

    // Assertion
    // Response via GET by id
    await test.step("Verify create product and get product by id responses", async () => {
      expect(fetchedProduct).toMatchObject({
        title: createdProduct.title,
        price: createdProduct.price,
        description: createdProduct.description,
        category: {
          id: createdProduct.categoryId,
        },
        images: createdProduct.images,
      });

      // Response from POST method
      expect(createdProductResponse).toMatchObject({
        title: createdProduct.title,
        price: createdProduct.price,
        description: createdProduct.description,
        category: {
          id: createdProduct.categoryId,
        },
        images: createdProduct.images,
      });
    });
  });

  test("get a single product by slug", async ({ request }) => {
    // Action
    const fetchedProduct = await getProductsBySlug(
      request,
      createdProduct.slug,
    );

    // Assertion
    await test.step("verify get by slug returns correct previously created product", async () => {
      expect(fetchedProduct).toMatchObject({
        title: createdProduct.title,
        slug: createdProduct.slug,
        price: createdProduct.price,
        description: createdProduct.description,
        category: {
          id: createdProduct.categoryId,
        },
        images: createdProduct.images,
      });
    });
  });

  test.afterEach(async ({ request }) => {
    // delate created products
    await deleteProduct(request, createdProductResponse.id);
  });
});
