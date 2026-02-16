export type TaskResponse = Task & {
  id: string;
};
export type Task = {
  title: string;
  description: string;
  date: string;
};
