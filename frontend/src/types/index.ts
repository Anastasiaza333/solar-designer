
export interface SolarRequest {
  region: string;
  monthly_consumption: number;
  roof_area: number;
  budget: number;
  tilt_angle: number;
  azimuth: number;
  system_type: "grid" | "hybrid";
  autonomy_hours: number;
  backup_load: number;
  electricity_tariff: number;
  self_consumption_ratio: number;
  pr: number;
}

export interface MonthlyGeneration {
  month: string;
  generation: number;
  consumption: number;
}

export interface Configuration {
  panel_model: string;
  panel_count: number;
  power: number;
  used_area: number;
  inverter_model: string;
  inverter_power: number;
  battery_model: string | null;
  battery_count: number;
  battery_capacity: number;
  annual_generation: number;
  annual_consumption: number;
  annual_savings: number;
  total_cost: number;
  payback_period: number;
  score: number;
  monthly_generation: MonthlyGeneration[];
}

export interface SolarResponse {
  required_power: number;
  configurations_count: number;
  best_configuration: Configuration;
  alternatives: Configuration[];
}
