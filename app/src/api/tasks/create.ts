import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "../client";
import { endPoints } from "../endpoints";
import { Task, TaskResponse } from "./model";
import { TASKS_QUERY_KEY } from "./keys";

const submitTask = async (payload: Task): Promise<TaskResponse[]> => {
  console.log(payload, "Asdasd");
  const { data } = await apiClient.post(endPoints.TASKS, payload);
  return data;
};

export const useSubmitTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: submitTask,
    onError: (error) => {
      console.log("Error submitting task", error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
    },
  });
};
