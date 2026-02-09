import { type FormEvent, useState } from "react";
import { useAuth } from "../hooks/useAuth";

type NotificationKey = "orderUpdates" | "newsletter" | "securityAlerts" | "marketing";

const notificationMeta: Record<NotificationKey, { label: string; description: string }> = {
  orderUpdates: { label: "Order Updates", description: "Get notified when an order status changes" },
  newsletter: { label: "Newsletter", description: "Receive our weekly product newsletter" },
  securityAlerts: { label: "Security Alerts", description: "Important alerts about your account security" },
  marketing: { label: "Marketing", description: "Promotional emails and special offers" },
};

export default function SettingsPage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [notifications, setNotifications] = useState<Record<NotificationKey, boolean>>({
    orderUpdates: true,
    newsletter: false,
    securityAlerts: true,
    marketing: false,
  });
  const [saved, setSaved] = useState(false);

  function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Settings</h1>
          <p className="text-muted">Manage your account preferences</p>
        </div>
      </header>

      <div className="settings-grid">
        <div className="card">
          <h2 className="card-title">Profile</h2>
          <form onSubmit={handleSave} className="settings-form">
            <label className="field">
              <span>Full Name</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input" />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
            </label>
            <label className="field">
              <span>Role</span>
              <input type="text" value={user?.role ?? "Member"} disabled className="input" />
            </label>
            <button type="submit" className="btn btn-primary">
              {saved ? "Saved!" : "Save Changes"}
            </button>
          </form>
        </div>

        <div className="card">
          <h2 className="card-title">Notifications</h2>
          <div className="toggle-list">
            {(Object.keys(notifications) as NotificationKey[]).map((key) => (
              <label key={key} className="toggle-item">
                <div>
                  <span className="font-medium">{notificationMeta[key].label}</span>
                  <p className="text-muted text-sm">{notificationMeta[key].description}</p>
                </div>
                <div
                  className={`toggle ${notifications[key] ? "on" : ""}`}
                  onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key] }))}
                >
                  <div className="toggle-thumb" />
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="card card-danger">
          <h2 className="card-title">Danger Zone</h2>
          <p className="text-muted" style={{ marginBottom: "1rem" }}>
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <button className="btn btn-danger">Delete Account</button>
        </div>
      </div>
    </div>
  );
}
