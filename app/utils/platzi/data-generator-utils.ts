import { faker } from "@faker-js/faker";

/** Returns a random element from the provided array. */
export function getRandomElement<T>(elements: T[]): T {
  return elements[Math.floor(Math.random() * elements.length)];
}

/** Generates a random alphanumeric string with the requested length. */
export function generateRandomString(length: number): string {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  return Array.from(
    { length },
    () => characters[Math.floor(Math.random() * characters.length)],
  ).join("");
}

/** Generates a random integer between min and max, inclusive. */
export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Builds valid product data for product creation tests. */
export function buildNewProduct() {
  const randomNameSuffix = getRandomInt(100, 1000000);

  return {
    title: `Classic Red Baseball Cap ${randomNameSuffix}`,
    slug: `classic-red-baseball-cap-${randomNameSuffix}`,
    price: 250,
    description:
      "Elevate your casual wardrobe with this timeless red baseball cap. Crafted from durable fabric, it features a comfortable fit with an adjustable strap at the back, ensuring one size fits all. Perfect for sunny days or adding a sporty touch to your outfit.",
    categoryId: 1,
    images: [
      "https://i.imgur.com/cBuLvBi.jpeg",
      "https://i.imgur.com/N1GkCIR.jpeg",
      "https://i.imgur.com/kKc9A5p.jpeg",
    ],
  };
}

/** Builds valid product data for product update tests. */
export function buildUpdatedProduct() {
  const randomNameSuffix = getRandomInt(100, 1000000);

  return {
    title: `Updated title ${randomNameSuffix}`,
    slug: `updated-slug-${randomNameSuffix}`,
    price: 250,
    description: "updated description",
  };
}

/** Builds valid user data for user creation tests. */
export function buildNewUser() {
  return {
    name: faker.person.firstName(),
    email: faker.internet.email(),
    password: generateRandomString(12),
    avatar: faker.image.avatar(),
  };
}
