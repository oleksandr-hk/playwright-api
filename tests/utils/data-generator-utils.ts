export function getRandomElement<T>(elements: T[]): T {
  return elements[Math.floor(Math.random() * elements.length)];
}

export function generateRandomString(length: number): string {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  return Array.from(
    { length },
    () => characters[Math.floor(Math.random() * characters.length)],
  ).join("");
}

export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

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

export function buildUpdatedProduct() {
  const randomNameSuffix = getRandomInt(100, 1000000);

  return {
    title: `Updated title ${randomNameSuffix}`,
    slug: `updated-slug-${randomNameSuffix}`,
    price: 250,
    description: "updated description",
  };
}