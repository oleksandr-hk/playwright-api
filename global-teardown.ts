import { FullConfig } from "@playwright/test";

async function globalTearDown(config: FullConfig) {
  console.log('Global Teardown started');
  console.log('Global Teardown finished');
}

export default globalTearDown;