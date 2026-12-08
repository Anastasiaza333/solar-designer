
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import type {
  MonthlyGeneration
} from "../types";

interface Props {
  data: MonthlyGeneration[];
}

export default function GenerationChart({
  data
}: Props) {
  return (
    <section className="card">
      <h2>Прогноз генерації електроенергії</h2>

      <p className="muted">
        Порівняння місячної генерації та споживання
      </p>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 11 }}
          />

          <YAxis />

          <Tooltip />
          <Legend />

          <Bar
            dataKey="generation"
            name="Генерація, кВт·год"
            fill="#16a34a"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="consumption"
            name="Споживання, кВт·год"
            fill="#94a3b8"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}
