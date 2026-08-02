import { expect, test } from "@playwright/test";
import { buildNewProduct } from "../../../apps/utils/platzi/data-generator-utils";
import {
  createProduct,
  deleteProduct,
  getAllProductsIds,
  getNonExistentProductId,
} from "../../../apps/utils/platzi/product-api-helper";

test("delete product", async ({ request }) => {
  // Arrange
  const newProduct = buildNewProduct();
  const createdProductResponse = await test.step("Create product", async () => {
    return await createProduct(request, newProduct);
  });

  // Action
  await test.step("Delete product", async () => {
    await deleteProduct(request, createdProductResponse.id);
  });

  // Assertion
  await test.step("Verify deleted product is absent", async () => {
    const allProductsIds = await getAllProductsIds(request);
    expect(allProductsIds).not.toContain(createdProductResponse.id);
  });
});

test("user cannot delete non-existent product", async ({ request }) => {
  // Arrange
  const nonExistentProductId =
    await test.step("Get non-existent product via API", async () => {
      return await getNonExistentProductId(request);
    });

  // Action
  const deleteProductResponse =
    await test.step("Delete non-existent product", async () => {
      return await deleteProduct(request, nonExistentProductId, false);
    });

  // Assertion
  await test.step("Verify error response details", async () => {
    expect(deleteProductResponse.name).toBe("EntityNotFoundError");
    expect(deleteProductResponse.message).toContain(
      `Could not find any entity of type "Product"`,
    );
  });
});
