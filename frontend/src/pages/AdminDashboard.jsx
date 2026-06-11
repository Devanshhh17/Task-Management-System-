import { useState, useEffect } from 'react';
import api from '../services/api';
import StatsCard from '../components/StatsCard';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [statsRes, usersRes, tasksRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/tasks?limit=10'),
      ]);
      setStats(statsRes.data.data);
      setUsers(usersRes.data.data);
      setTasks(tasksRes.data.data.tasks);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      fetchAdminData();
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      TODO: 'badge-todo',
      IN_PROGRESS: 'badge-progress',
      COMPLETED: 'badge-completed',
    };
    const labels = {
      TODO: 'To Do',
      IN_PROGRESS: 'In Progress',
      COMPLETED: 'Completed',
    };
    return <span className={`badge ${colors[status]}`}>{labels[status]}</span>;
  };

  if (loading) return <div className="loading">Loading admin dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      {/* Stats */}
      {stats && (
        <div className="stats-grid">
          <StatsCard title="Total Users" value={stats.totalUsers} icon="👥" />
          <StatsCard title="Total Tasks" value={stats.totalTasks} icon="📋" />
          <StatsCard title="Completed" value={stats.completedTasks} icon="✅" />
          <StatsCard title="Pending" value={stats.pendingTasks} icon="⏳" />
        </div>
      )}

      {/* Users Table */}
      <div className="section">
        <h3>All Users</h3>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Tasks</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`}>{user.role}</span></td>
                <td>{user._count.tasks}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* All Tasks Table */}
      <div className="section">
        <h3>All Tasks</h3>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Assigned To</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.user?.name || 'N/A'}</td>
                <td>{getStatusBadge(task.status)}</td>
                <td>{new Date(task.createdAt).toLocaleDateString()}</td>
                <td>
                  <button className="btn btn-sm btn-delete" onClick={() => handleDeleteTask(task.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
