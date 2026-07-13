import { getUser } from "../services/authService";

function Dashboard() {

  const user = getUser();

  return (
    <div className="container mt-5">

      <h2>Dashboard</h2>

      <hr />

      <h4>Welcome</h4>

      <h3>{user?.name}</h3>

      <p>{user?.email}</p>

      <p>Role: {user?.role}</p>

    </div>
  );
}

export default Dashboard;