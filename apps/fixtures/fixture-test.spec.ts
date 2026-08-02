import { test } from "./base-fixture.ts";
import { Users } from './Users.ts'

test.use({ email: Users.STANDARD});
test("create product", async ({ request, requestData }) => {
  console.log('test started')
  const response = await request.post("/api/v1/products/", {
    data: requestData,
    failOnStatusCode: true,
  });
  console.log('test completed')
});
