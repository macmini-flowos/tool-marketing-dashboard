"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { dailyData } from "../data/sampleData";

function formatNum(v: number) {
  if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `${(v / 1000).toFixed(0)}K`;
  return String(v);
}

export default function TrendChart() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <h3 className="text-base font-semibold text-gray-800 mb-6">일별 성과 추이</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={dailyData} margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#9ca3af" }} />
          <YAxis tickFormatter={formatNum} tick={{ fontSize: 12, fill: "#9ca3af" }} width={48} />
          <Tooltip
            formatter={(value, name) => [formatNum(Number(value)), String(name)]}
            contentStyle={{ borderRadius: 12, border: "1px solid #f0f0f0", fontSize: 12 }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="reach" stroke="#6366f1" name="도달수" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="impressions" stroke="#f59e0b" name="노출수" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="clicks" stroke="#10b981" name="클릭수" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
