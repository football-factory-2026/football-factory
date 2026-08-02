// Types for the football prediction data
export interface Prediction {
  direction: string;
  score_1: string;
  score_2: string;
  confidence: string;
  deciding_factor: string;
  overridden_by: string | null;
  draw_probability: number;
  xG: { home: number; away: number };
  q0_type: string;
  q_weights: Record<string, number>;
  q1_motivation_gap: number;
  q2_net_injury: number;
  q2_synergy_triggered: boolean;
  q3_trend: {
    home_trend: string | null;
    away_trend: string | null;
    reversal_triggered: boolean;
    detail?: string;
  };
  q4_strength_gap: number;
  q5_market_signal: string;
  traps_triggered: string[];
  calibration_factors: string[];
}

export interface Match {
  match_id: string;
  league: string;
  league_code: string;
  round: string;
  home_team: string;
  away_team: string;
  kickoff: string;
  venue: string;
  prediction: Prediction;
  data_sources: string[];
  key_reasoning: string;
  data_quality: string;
  missing_data: string[];
  risk_flags?: string[];
}

export interface DailyReport {
  date: string;
  generated_at: string;
  model_version: string;
  matches_analyzed: number;
  matches: Match[];
  league_coverage: Record<string, number>;
  data_quality_summary: {
    matches_with_full_data: number;
    matches_with_partial_data: number;
    missing_key_data: string[];
    notes: string;
  };
}

export interface PerformanceMetrics {
  model: string;
  updated: string;
  total_predictions: number;
  direction_accuracy: number;
  draw_detection_rate: number;
  score_exact_rate: number;
  rolling_30d?: {
    direction_accuracy: number;
    total_matches: number;
  };
}
