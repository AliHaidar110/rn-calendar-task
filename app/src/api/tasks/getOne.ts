import { useQuery } from "@tanstack/react-query";

import { apiClient } from "../client";
import { endPoints } from "../endpoints";
import { TASKS_QUERY_KEY } from "./keys";
import { TaskResponse } from "./model";

const getTaskDetails = async (id: string):Promise<TaskResponse> => {
  const { data } = await apiClient.get(endPoints.SINGLE_TASK(id));
  return data;
};

export const useGetTaskDetails = (id: string) => {
  return useQuery({
    queryKey: [TASKS_QUERY_KEY, id],
    queryFn: () => getTaskDetails(id),
    enabled: !!id,
  });
};
