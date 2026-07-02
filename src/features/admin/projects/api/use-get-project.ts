import { useQuery, UseQueryResult } from "@tanstack/react-query";

import { api } from "@/src/lib/hono";
import { ProjectResponse } from "@/src/types";

export function useGetProject(
  id?: string
): UseQueryResult<ProjectResponse, Error> {
  const query = useQuery<ProjectResponse>({
    enabled: !!id,
    queryKey: ["project", id],
    queryFn: async () => {
      const res = await api.projects[":id"].$get({
        param: { id },
      });
      if (!res.ok) throw new Error("Failed to fetch project");
      const { data } = (await res.json()) as any;
      return data;
    },
  });
  return query;
}
