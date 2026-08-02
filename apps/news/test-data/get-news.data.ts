export type EverythingRequestParams = {
  q?: string;
  searchIn?: "title" | "description" | "content" | string;
  domains?: string;
  excludeDomains?: string;
  from?: string;
  to?: string;
  language?: string;
  sortBy?: "relevancy" | "popularity" | "publishedAt" | string;
  pageSize?: number;
  page?: number;
};

export type EverythingTestData = {
  testName: string;
  params: EverythingRequestParams;
  expectedStatusCode: number;
  expectedResponseStatus: "ok" | "error";
  expectedErrorCode?: string;
};

const formatDate = (date: Date): string => {
  return date.toISOString().split("T")[0];
};

const getDateWithOffset = (daysOffset: number): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysOffset);

  return formatDate(date);
};

const today = getDateWithOffset(0);
const yesterday = getDateWithOffset(-1);
const sevenDaysAgo = getDateWithOffset(-7);
const tomorrow = getDateWithOffset(1);

export const testData: EverythingTestData[] = [
  {
    testName: "search articles about technology",
    params: {
      q: "technology",
      language: "en",
      pageSize: 10,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search articles published today",
    params: {
      q: "news",
      from: today,
      to: today,
      language: "en",
      sortBy: "publishedAt",
      pageSize: 10,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search articles published yesterday",
    params: {
      q: "Apple",
      from: yesterday,
      to: yesterday,
      language: "en",
      sortBy: "popularity",
      pageSize: 10,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search articles for the last seven days",
    params: {
      q: "artificial intelligence",
      from: sevenDaysAgo,
      to: today,
      language: "en",
      sortBy: "relevancy",
      pageSize: 20,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search keyword only in article titles",
    params: {
      q: "Microsoft",
      searchIn: "title",
      language: "en",
      sortBy: "publishedAt",
      pageSize: 10,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search keyword in title and description",
    params: {
      q: "climate",
      searchIn: "title,description",
      language: "en",
      sortBy: "relevancy",
      pageSize: 15,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search articles from specific domains",
    params: {
      q: "technology",
      domains: "techcrunch.com,engadget.com",
      language: "en",
      sortBy: "popularity",
      pageSize: 10,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search articles excluding a domain",
    params: {
      q: "business",
      excludeDomains: "bbc.co.uk",
      language: "en",
      sortBy: "publishedAt",
      pageSize: 10,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "request second page of results",
    params: {
      q: "sports",
      language: "en",
      sortBy: "publishedAt",
      pageSize: 5,
      page: 2,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "search using advanced query syntax",
    params: {
      q: "crypto AND (bitcoin OR ethereum)",
      language: "en",
      sortBy: "relevancy",
      pageSize: 10,
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "accept date range from the future",
    params: {
      q: "technology",
      from: tomorrow,
      to: tomorrow,
      language: "en",
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "reject page size greater than maximum",
    params: {
      q: "technology",
      pageSize: 101,
    },
    expectedStatusCode: 400,
    expectedResponseStatus: "error",
    expectedErrorCode: "pageSizeTooBig",
  },
  {
    testName: "accept unsupported sort option",
    params: {
      q: "technology",
      sortBy: "newest",
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
  {
    testName: "accept unsupported language",
    params: {
      q: "technology",
      language: "ua",
    },
    expectedStatusCode: 200,
    expectedResponseStatus: "ok",
  },
];
