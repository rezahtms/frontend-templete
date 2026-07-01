import { isServer, QueryClient } from "@tanstack/react-query";

import { makeQueryClient } from "./make-query-client";

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  if (isServer) {
    return makeQueryClient();
  }

  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }

  return browserQueryClient;
}
