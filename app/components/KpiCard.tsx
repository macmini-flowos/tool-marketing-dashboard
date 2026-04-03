"use client";

import { ArrowUp, ArrowDown } from "@phosphor-icons/react";

interface KpiCardProps {
  title: string;
  value: string;
  prev: string;
  change: number;
  icon: React.ReactNode;
  unit?: string;
}

export default function KpiCard({ title, value, prev, change, icon, unit }: KpiCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-gray-50 rounded-xl text-gray-600">{icon}</div>
        <span
          className={`flex items-center gap-0.5 text-sm font-medium px-2 py-1 rounded-full ${
            isPositive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
          }`}
        >
          {isPositive ? <ArrowUp weight="bold" size={12} /> : <ArrowDown weight="bold" size={12} />}
          {Math.abs(change)}%
        </span>
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-semibold text-gray-900">
          {value}
          {unit && <span className="text-base font-normal text-gray-400 ml-1">{unit}</span>}
        </p>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xs text-gray-400">전월: {prev}</p>
      </div>
    </div>
  );
}
