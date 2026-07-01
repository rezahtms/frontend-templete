import { QueryClient } from "@tanstack/react-query";

import { defaultQueryOptions } from "./query-options";

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: defaultQueryOptions,
  });
}
