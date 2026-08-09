import { buildNewUser } from "../../../utils/conduit/data-generator-utils";
import { UserController } from "../../../apps/conduit/controllers/UserController";
import { expect, test } from "../fixtures/controllerProviderFixture";

test.describe("Conduit - Update User Settings (PUT /api/user)", () => {
  //application issue 500 error returned
  test("user can successfully update setting", async ({
    request,
    userController,
  }) => {
    //Arrange
    const updatedUser = buildNewUser();

    //Act
    const updatedUserResponseData =
      await userController.updateUser(updatedUser);
    const updatedJson = (await updatedUserResponseData.json()).user;

    const fetchedUserResponseData = await userController.getCurrentUser();
    const fetchedJson = (await fetchedUserResponseData.json()).user;

    //Assertion
    expect(updatedJson).toMatchObject({
      username: updatedUser.username,
      email: updatedUser.email,
      image: updatedUser.image,
      bio: updatedUser.bio,
    });

    expect(fetchedJson).toMatchObject({
      username: updatedUser.username,
      email: updatedUser.email,
      image: updatedUser.image,
      bio: updatedUser.bio,
    });
  });
});
