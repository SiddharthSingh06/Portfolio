import { useQuery, UseQueryResult } from "@tanstack/react-query";

import { api } from "@/src/lib/hono";
import { ProjectResponse } from "@/src/types";

export function useGetProjects(
  withHidden: boolean = false
): UseQueryResult<ProjectResponse[], Error> {
  const query = useQuery<ProjectResponse[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await api.projects.$get({
        query: {
          withHidden,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch projects");
      const { data } = (await res.json()) as any;
      return data;
    },
  });
  return query;
}
