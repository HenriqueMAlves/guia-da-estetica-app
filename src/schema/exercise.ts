export type Exercise = {
  id: string;
  name: string;
  type: string;
  sets: string;
  reps: string;
  rest_time: number | null;
  observation: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  workoutId: string;
};
