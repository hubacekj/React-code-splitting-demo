const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
const revenueData = [32_000, 41_000, 37_500, 52_000, 44_800, 48_352];
const maxRevenue = Math.max(...revenueData);

interface Channel {
  name: string;
  visitors: number;
  pct: number;
}

const channels: Channel[] = [
  { name: "Organic Search", visitors: 12_420, pct: 42 },
  { name: "Direct", visitors: 8_230, pct: 28 },
  { name: "Social Media", visitors: 4_710, pct: 16 },
  { name: "Email Campaigns", visitors: 2_940, pct: 10 },
  { name: "Referral", visitors: 1_180, pct: 4 },
];

const topPages = [
  { path: "/products/wireless-headphones", views: 4_820, bounce: "32%" },
  { path: "/products/4k-monitor", views: 3_210, bounce: "28%" },
  { path: "/collections/electronics", views: 2_940, bounce: "41%" },
  { path: "/products/mechanical-keyboard", views: 2_180, bounce: "35%" },
  { path: "/sale", views: 1_960, bounce: "22%" },
];

export default function AnalyticsPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Analytics</h1>
          <p className="text-muted">Performance overview for the last 6 months</p>
        </div>
      </header>

      <div className="card">
        <h2 className="card-title">Monthly Revenue</h2>
        <div className="bar-chart">
          {revenueData.map((val, i) => (
            <div className="bar-col" key={months[i]}>
              <span className="bar-value">${(val / 1000).toFixed(1)}k</span>
              <div className="bar" style={{ height: `${(val / maxRevenue) * 100}%` }} />
              <span className="bar-label">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title">Traffic Sources</h2>
          <ul className="channel-list">
            {channels.map((ch) => (
              <li key={ch.name} className="channel-item">
                <div className="channel-info">
                  <span className="font-medium">{ch.name}</span>
                  <span className="text-muted">{ch.visitors.toLocaleString()} visitors</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${ch.pct}%` }} />
                </div>
                <span className="channel-pct">{ch.pct}%</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2 className="card-title">Top Pages</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Views</th>
                <th>Bounce</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((p) => (
                <tr key={p.path}>
                  <td className="font-mono text-sm">{p.path}</td>
                  <td>{p.views.toLocaleString()}</td>
                  <td className="text-muted">{p.bounce}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
