"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { budgetAllocation } from "../data/sampleData";

function formatWon(v: number) {
  return `${(v / 1000000).toFixed(0)}M`;
}

export default function BudgetPieChart() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <h3 className="text-base font-semibold text-gray-800 mb-4">플랫폼별 예산 배분</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={budgetAllocation}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
          >
            {budgetAllocation.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`₩${formatWon(Number(value))}`, "예산"]}
            contentStyle={{ borderRadius: 12, border: "1px solid #f0f0f0", fontSize: 12 }}
          />
          <Legend
            formatter={(value) => <span style={{ fontSize: 12, color: "#6b7280" }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
