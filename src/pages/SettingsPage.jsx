import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export default function SettingsPage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    newsletter: false,
    securityAlerts: true,
    marketing: false,
  });
  const [saved, setSaved] = useState(false);

  function handleSave(e) {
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
        {/* Profile */}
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

        {/* Notifications */}
        <div className="card">
          <h2 className="card-title">Notifications</h2>
          <div className="toggle-list">
            {Object.entries(notifications).map(([key, val]) => (
              <label key={key} className="toggle-item">
                <div>
                  <span className="font-medium">{key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}</span>
                  <p className="text-muted text-sm">
                    {key === "orderUpdates" && "Get notified when an order status changes"}
                    {key === "newsletter" && "Receive our weekly product newsletter"}
                    {key === "securityAlerts" && "Important alerts about your account security"}
                    {key === "marketing" && "Promotional emails and special offers"}
                  </p>
                </div>
                <div className={`toggle ${val ? "on" : ""}`} onClick={() => setNotifications((n) => ({ ...n, [key]: !val }))}>
                  <div className="toggle-thumb" />
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Danger zone */}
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
