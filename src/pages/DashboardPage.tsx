import { useAuth } from "../hooks/useAuth";

interface Stat {
  label: string;
  value: string;
  change: string;
  up: boolean;
}

interface Order {
  id: string;
  customer: string;
  amount: string;
  status: "Completed" | "Processing" | "Shipped";
  date: string;
}

const stats: Stat[] = [
  { label: "Total Revenue", value: "$48,352", change: "+12.5%", up: true },
  { label: "Active Users", value: "2,431", change: "+8.1%", up: true },
  { label: "Conversion Rate", value: "3.24%", change: "-0.4%", up: false },
  { label: "Avg. Order Value", value: "$64.80", change: "+2.3%", up: true },
];

const recentOrders: Order[] = [
  { id: "ORD-7291", customer: "Olivia Martin", amount: "$129.00", status: "Completed", date: "Feb 8, 2026" },
  { id: "ORD-7290", customer: "Jackson Lee", amount: "$39.00", status: "Processing", date: "Feb 8, 2026" },
  { id: "ORD-7289", customer: "Isabella Nguyen", amount: "$299.00", status: "Completed", date: "Feb 7, 2026" },
  { id: "ORD-7288", customer: "William Kim", amount: "$99.00", status: "Shipped", date: "Feb 7, 2026" },
  { id: "ORD-7287", customer: "Sofia Davis", amount: "$449.00", status: "Completed", date: "Feb 6, 2026" },
];

const activity = [
  { text: "New user registration: Marcus Johnson", time: "2 min ago" },
  { text: "Order #ORD-7291 marked as completed", time: "15 min ago" },
  { text: "Product 'Wireless Headphones' back in stock", time: "1 hr ago" },
  { text: "Payment received from Isabella Nguyen", time: "2 hr ago" },
  { text: "Inventory alert: 'USB-C Hub' running low", time: "3 hr ago" },
];

const statusBadge: Record<Order["status"], string> = {
  Completed: "badge-success",
  Processing: "badge-warning",
  Shipped: "badge-info",
};

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="text-muted">Welcome back, {user?.name ?? "User"}</p>
        </div>
        <span className="badge badge-primary">
          {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </span>
      </header>

      <div className="grid grid-4">
        {stats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <span className="stat-label">{s.label}</span>
            <span className="stat-value">{s.value}</span>
            <span className={`stat-change ${s.up ? "up" : "down"}`}>
              {s.up ? "\u2191" : "\u2193"} {s.change}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-2-1">
        <div className="card">
          <h2 className="card-title">Recent Orders</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id}>
                  <td className="font-mono">{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.amount}</td>
                  <td>
                    <span className={`badge ${statusBadge[o.status]}`}>{o.status}</span>
                  </td>
                  <td className="text-muted">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2 className="card-title">Activity</h2>
          <ul className="activity-list">
            {activity.map((a, i) => (
              <li key={i} className="activity-item">
                <div className="activity-dot" />
                <div>
                  <p>{a.text}</p>
                  <span className="text-muted text-sm">{a.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
