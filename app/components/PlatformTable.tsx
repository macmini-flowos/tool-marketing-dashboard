"use client";

import { platformData } from "../data/sampleData";

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return String(n);
}

function fmtWon(n: number) {
  return `₩${(n / 1000000).toFixed(0)}M`;
}

export default function PlatformTable() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <h3 className="text-base font-semibold text-gray-800 mb-4">플랫폼별 성과 요약</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-400 border-b border-gray-100">
              <th className="text-left pb-3 font-medium">플랫폼</th>
              <th className="text-right pb-3 font-medium">도달수</th>
              <th className="text-right pb-3 font-medium">노출수</th>
              <th className="text-right pb-3 font-medium">참여율</th>
              <th className="text-right pb-3 font-medium">클릭수</th>
              <th className="text-right pb-3 font-medium">전환수</th>
              <th className="text-right pb-3 font-medium">집행금액</th>
            </tr>
          </thead>
          <tbody>
            {platformData.map((p) => (
              <tr key={p.platform} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: p.color }}
                    />
                    <span className="font-medium text-gray-700">{p.platform}</span>
                  </div>
                </td>
                <td className="text-right py-3 text-gray-600">{fmt(p.reach)}</td>
                <td className="text-right py-3 text-gray-600">{fmt(p.impressions)}</td>
                <td className="text-right py-3">
                  <span className="text-emerald-600 font-medium">{p.engagementRate}%</span>
                </td>
                <td className="text-right py-3 text-gray-600">{fmt(p.clicks)}</td>
                <td className="text-right py-3 text-gray-600">{fmt(p.conversions)}</td>
                <td className="text-right py-3 text-gray-600">{fmtWon(p.spend)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
