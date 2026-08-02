import { faker } from "@faker-js/faker";
import { UserData } from "../../conduit/types";

/** Builds valid user data for conduit */
export function buildNewUser(): UserData {
  return {
    bio: faker.internet.displayName(),
    email:
      faker.string.alpha({
        length: 10,
        casing: "lower",
      }) + "@gmail.com",
    password: String(faker.number.int({ min: 1000, max: 5000 })),
    username: faker.person.firstName().toLowerCase(),
    image: faker.image.url(),
  };
}
