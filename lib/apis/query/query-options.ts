import type { DefaultOptions } from "@tanstack/react-query";

export const defaultQueryOptions: DefaultOptions = {
  queries: {
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,

    retry: 1,

    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    refetchOnMount: false,
  },

  mutations: {
    retry: 0,
  },
};
