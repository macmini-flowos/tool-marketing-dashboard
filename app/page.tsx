import {
  Eye,
  ChartLine,
  CursorClick,
  UsersThree,
  Money,
  TrendUp,
  Target,
  ChartPie,
} from "@phosphor-icons/react/dist/ssr";
import KpiCard from "./components/KpiCard";
import TrendChart from "./components/TrendChart";
import BudgetPieChart from "./components/BudgetPieChart";
import ContentBarChart from "./components/ContentBarChart";
import PlatformTable from "./components/PlatformTable";
import TopContentsTable from "./components/TopContentsTable";
import { campaignInfo, kpiData, kpiPrevMonth } from "./data/sampleData";

function pct(curr: number, prev: number) {
  return Math.round(((curr - prev) / prev) * 100);
}

function fmtNum(n: number) {
  if (n >= 10000000) return `${(n / 10000000).toFixed(1)}천만`;
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 10000) return `${(n / 10000).toFixed(1)}만`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return String(n);
}

function fmtWon(n: number) {
  return `₩${(n / 1000000).toFixed(0)}M`;
}

export default function DashboardPage() {
  const kpis = [
    {
      title: "총 도달수",
      value: fmtNum(kpiData.totalReach),
      prev: fmtNum(kpiPrevMonth.totalReach),
      change: pct(kpiData.totalReach, kpiPrevMonth.totalReach),
      icon: <UsersThree size={20} weight="thin" />,
    },
    {
      title: "총 노출수",
      value: fmtNum(kpiData.totalImpressions),
      prev: fmtNum(kpiPrevMonth.totalImpressions),
      change: pct(kpiData.totalImpressions, kpiPrevMonth.totalImpressions),
      icon: <Eye size={20} weight="thin" />,
    },
    {
      title: "평균 참여율",
      value: `${kpiData.engagementRate}%`,
      prev: `${kpiPrevMonth.engagementRate}%`,
      change: pct(kpiData.engagementRate, kpiPrevMonth.engagementRate),
      icon: <ChartLine size={20} weight="thin" />,
    },
    {
      title: "총 클릭수 / CTR",
      value: fmtNum(kpiData.totalClicks),
      prev: fmtNum(kpiPrevMonth.totalClicks),
      change: pct(kpiData.totalClicks, kpiPrevMonth.totalClicks),
      icon: <CursorClick size={20} weight="thin" />,
      unit: `CTR ${kpiData.ctr}%`,
    },
    {
      title: "총 전환수",
      value: kpiData.totalConversions.toLocaleString(),
      prev: kpiPrevMonth.totalConversions.toLocaleString(),
      change: pct(kpiData.totalConversions, kpiPrevMonth.totalConversions),
      icon: <Target size={20} weight="thin" />,
      unit: `CVR ${kpiData.conversionRate}%`,
    },
    {
      title: "총 집행금액",
      value: fmtWon(kpiData.totalAdSpend),
      prev: fmtWon(kpiPrevMonth.totalAdSpend),
      change: pct(kpiData.totalAdSpend, kpiPrevMonth.totalAdSpend),
      icon: <Money size={20} weight="thin" />,
    },
    {
      title: "ROAS",
      value: `${kpiData.roas}x`,
      prev: `${kpiPrevMonth.roas}x`,
      change: pct(kpiData.roas, kpiPrevMonth.roas),
      icon: <TrendUp size={20} weight="thin" />,
    },
    {
      title: "CPA",
      value: `₩${kpiData.cpa.toLocaleString()}`,
      prev: `₩${kpiPrevMonth.cpa.toLocaleString()}`,
      change: -pct(kpiData.cpa, kpiPrevMonth.cpa),
      icon: <ChartPie size={20} weight="thin" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-indigo-600 uppercase tracking-widest mb-0.5">
              {campaignInfo.agency}
            </p>
            <h1 className="text-lg font-semibold text-gray-900">{campaignInfo.brand} 마케팅 성과 대시보드</h1>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">{campaignInfo.campaign}</p>
            <p className="text-xs text-gray-400">{campaignInfo.period}</p>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-6 py-8 space-y-8">
        {/* KPI Grid */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">핵심 성과 지표 (KPI)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {kpis.map((kpi) => (
              <KpiCard key={kpi.title} {...kpi} />
            ))}
          </div>
        </section>

        {/* Charts Row 1 */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendChart />
          </div>
          <BudgetPieChart />
        </section>

        {/* Charts Row 2 */}
        <section>
          <ContentBarChart />
        </section>

        {/* Platform Table */}
        <section>
          <PlatformTable />
        </section>

        {/* Top Contents */}
        <section>
          <TopContentsTable />
        </section>
      </main>

      <footer className="max-w-screen-xl mx-auto px-6 py-6 border-t border-gray-100 mt-8">
        <p className="text-xs text-gray-400 text-center">
          {campaignInfo.agency} · {campaignInfo.campaign} · Sample Data
        </p>
      </footer>
    </div>
  );
}
