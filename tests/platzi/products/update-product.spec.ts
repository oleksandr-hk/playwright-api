import test, { expect } from "@playwright/test";
import {
  buildNewProduct,
  buildUpdatedProduct,
} from "../../../apps/utils/platzi/data-generator-utils";
import {
  createProduct,
  deleteProduct,
  getNonExistentProductId,
  getProductById,
  updateProduct,
} from "../../../apps/utils/platzi/product-api-helper";

test.describe("user can update product", () => {
  let createdProduct;
  let createdProductResponse;

  test.beforeEach(async ({ request }) => {
    //arrange
    createdProduct = buildNewProduct();
    createdProductResponse = await createProduct(request, createdProduct);
  });

  test.skip("update product", async ({ request }) => {
    // Action
    const updatedProduct = buildUpdatedProduct();
    const updatedProductResponse =
      await test.step("Update product", async () => {
        return await updateProduct(
          request,
          createdProductResponse.id,
          updatedProduct,
        );
      });

    const fetchedProductResponse =
      await test.step("Get updated product response by id", async () => {
        return await getProductById(request, createdProductResponse.id);
      });

    // Assertion
    await test.step("Verify updated product and get product by id responses", async () => {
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
  });

  test.afterEach(async ({ request }) => {
    // delete created product
    await deleteProduct(request, createdProductResponse.id);
  });
});

test.describe("user cannot update product", () => {
  test("user cannot update non-existent product", async ({ request }) => {
    // Arrange
    const nonExistentProductId =
      await test.step("Get non-existent product id", async () => {
        return await getNonExistentProductId(request);
      });
    const updatedProduct = buildUpdatedProduct();

    // Action
    const updateProductResponse =
      await test.step("Update non-existent product", async () => {
        return await updateProduct(
          request,
          nonExistentProductId,
          updatedProduct,
          false,
        );
      });

    // Assertion
    await test.step("Verify product was not found", async () => {
      expect(updateProductResponse.name).toBe("EntityNotFoundError");
      expect(updateProductResponse.message).toContain(
        `Could not find any entity of type "Product"`,
      );
    });
  });
});
