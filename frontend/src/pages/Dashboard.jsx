import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, completed: 0 });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch tasks to compute stats
      const res = await api.get('/tasks?limit=5');
      const { tasks, pagination } = res.data.data;
      setRecentTasks(tasks);

      // Fetch all tasks to compute stats (without limit)
      const allRes = await api.get('/tasks?limit=1000');
      const allTasks = allRes.data.data.tasks;

      setStats({
        total: allTasks.length,
        todo: allTasks.filter((t) => t.status === 'TODO').length,
        inProgress: allTasks.filter((t) => t.status === 'IN_PROGRESS').length,
        completed: allTasks.filter((t) => t.status === 'COMPLETED').length,
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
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

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard">
      <h2>Welcome back, {user?.name}! 👋</h2>

      <div className="stats-grid">
        <StatsCard title="Total Tasks" value={stats.total} icon="📋" />
        <StatsCard title="To Do" value={stats.todo} icon="📝" />
        <StatsCard title="In Progress" value={stats.inProgress} icon="⏳" />
        <StatsCard title="Completed" value={stats.completed} icon="✅" />
      </div>

      <div className="section">
        <h3>Recent Tasks</h3>
        {recentTasks.length === 0 ? (
          <p className="empty-text">No tasks yet. Go to Tasks to create one!</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {recentTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{getStatusBadge(task.status)}</td>
                  <td>{new Date(task.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
