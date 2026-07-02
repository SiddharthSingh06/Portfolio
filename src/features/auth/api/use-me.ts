import { useQuery, UseQueryResult } from "@tanstack/react-query";

import { api } from "@/src/lib/hono";

export function useMe(): UseQueryResult<
  { user: { name: string; email: string } },
  Error
> {
  const query = useQuery<{ user: { name: string; email: string } }>({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await api.auth.me.$get();
      if (!res.ok) throw new Error("Failed to fetch account");
      const data = (await res.json()) as any;
      return data;
    },
  });
  return query;
}
