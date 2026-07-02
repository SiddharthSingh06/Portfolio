import { useQuery, UseQueryResult } from "@tanstack/react-query";

import { api } from "@/src/lib/hono";
import { stackItem, stackType } from "@/src/models/stack-model";

export function useGetStack(
  withHidden: boolean = false
): UseQueryResult<{ type: stackType["type"]; items: stackItem[] }[], Error> {
  const query = useQuery<{ type: stackType["type"]; items: stackItem[] }[]>({
    queryKey: ["stack", withHidden],
    queryFn: async () => {
      const res = await api.stack.$get({
        query: {
          withHidden,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch stack");
      const { data } = (await res.json()) as any;
      return data;
    },
  });
  return query;
}
