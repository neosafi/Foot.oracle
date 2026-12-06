import { demoPredictions } from "@/data/demo-predictions";
import type { Prediction } from "@/types/prediction";

export async function getFeaturedPredictions(): Promise<Prediction[]> {
  return demoPredictions;
}
