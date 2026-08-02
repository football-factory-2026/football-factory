import predictions from "./latest-predictions.json";
import type { DailyReport } from "@/lib/types";

export const latestData: DailyReport = predictions as DailyReport;
export { predictions };
