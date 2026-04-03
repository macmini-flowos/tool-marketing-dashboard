"use client";

import { topContents } from "../data/sampleData";

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return String(n);
}

const platformColors: Record<string, string> = {
  Instagram: "bg-pink-100 text-pink-700",
  YouTube: "bg-red-100 text-red-700",
  TikTok: "bg-gray-100 text-gray-700",
  Facebook: "bg-blue-100 text-blue-700",
  "X(Twitter)": "bg-slate-100 text-slate-700",
  "Naver Blog": "bg-green-100 text-green-700",
};

export default function TopContentsTable() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <h3 className="text-base font-semibold text-gray-800 mb-4">상위 콘텐츠 TOP 10</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-400 border-b border-gray-100">
              <th className="text-left pb-3 font-medium w-8">#</th>
              <th className="text-left pb-3 font-medium">콘텐츠</th>
              <th className="text-right pb-3 font-medium">도달수</th>
              <th className="text-right pb-3 font-medium">참여율</th>
              <th className="text-right pb-3 font-medium">클릭수</th>
              <th className="text-right pb-3 font-medium">전환수</th>
            </tr>
          </thead>
          <tbody>
            {topContents.map((c) => (
              <tr key={c.rank} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 text-gray-400 font-mono text-xs">{String(c.rank).padStart(2, "0")}</td>
                <td className="py-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-gray-700 leading-tight">{c.title}</span>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${platformColors[c.platform] || "bg-gray-100 text-gray-700"}`}>
                        {c.platform}
                      </span>
                      <span className="text-xs text-gray-400">{c.type}</span>
                    </div>
                  </div>
                </td>
                <td className="text-right py-3 text-gray-600">{fmt(c.reach)}</td>
                <td className="text-right py-3">
                  <span className="text-emerald-600 font-medium">{c.engagement}%</span>
                </td>
                <td className="text-right py-3 text-gray-600">{fmt(c.clicks)}</td>
                <td className="text-right py-3 text-gray-600">{c.conversions.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
