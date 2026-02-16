import { useQuery } from "@tanstack/react-query";

import { apiClient } from "../client";
import { endPoints } from "../endpoints";
import { TASKS_QUERY_KEY } from "./keys";
import { TaskResponse } from "./model";

const getAllTasks = async (): Promise<TaskResponse[]> => {
  const { data } = await apiClient.get(endPoints.TASKS);
  return data;
};

export const useGetAllTasks = () => {
  return useQuery({
    queryKey: [TASKS_QUERY_KEY],
    queryFn: getAllTasks,
  });
};
