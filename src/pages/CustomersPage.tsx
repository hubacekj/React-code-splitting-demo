interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  spent: string;
  joined: string;
  avatar: string;
}

const customers: Customer[] = [
  { id: 1, name: "Olivia Martin", email: "olivia@email.com", orders: 12, spent: "$1,248.00", joined: "Jan 2025", avatar: "OM" },
  { id: 2, name: "Jackson Lee", email: "jackson@email.com", orders: 7, spent: "$539.00", joined: "Mar 2025", avatar: "JL" },
  { id: 3, name: "Isabella Nguyen", email: "isabella@email.com", orders: 24, spent: "$3,842.00", joined: "Aug 2024", avatar: "IN" },
  { id: 4, name: "William Kim", email: "william@email.com", orders: 3, spent: "$297.00", joined: "Nov 2025", avatar: "WK" },
  { id: 5, name: "Sofia Davis", email: "sofia@email.com", orders: 19, spent: "$2,156.00", joined: "Jun 2024", avatar: "SD" },
  { id: 6, name: "James Wilson", email: "james@email.com", orders: 9, spent: "$891.00", joined: "Sep 2025", avatar: "JW" },
  { id: 7, name: "Mia Anderson", email: "mia@email.com", orders: 31, spent: "$5,420.00", joined: "Feb 2024", avatar: "MA" },
  { id: 8, name: "Benjamin Thomas", email: "benjamin@email.com", orders: 5, spent: "$425.00", joined: "Dec 2025", avatar: "BT" },
];

export default function CustomersPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Customers</h1>
          <p className="text-muted">{customers.length} registered customers</p>
        </div>
        <button className="btn btn-primary">+ Add Customer</button>
      </header>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>Orders</th>
              <th>Total Spent</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>
                  <div className="avatar">{c.avatar}</div>
                </td>
                <td className="font-medium">{c.name}</td>
                <td className="text-muted">{c.email}</td>
                <td>{c.orders}</td>
                <td>{c.spent}</td>
                <td className="text-muted">{c.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
