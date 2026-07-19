import { promises } from "fs";

export async function readFile(fileName: string) {
  return await promises.readFile(fileName, { encoding: "utf-8" });
}

export async function saveToFile(fileName: string, content: string) {
  await promises.appendFile(fileName, content);
}
