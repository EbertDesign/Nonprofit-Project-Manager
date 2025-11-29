import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';
import {
  RocketLaunchIcon,
  CheckCircleIcon,
  UsersIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

export default function Dashboard() {
  const { organization } = useAuthStore();

  const { data: stats, isLoading } = useQuery({
    queryKey: ['organization-stats'],
    queryFn: async () => {
      const response = await api.get('/organizations/current/stats');
      return response.data;
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const statCards = [
    {
      name: 'Active Campaigns',
      value: stats?.stats.campaigns.active || 0,
      total: stats?.stats.campaigns.total || 0,
      icon: RocketLaunchIcon,
      color: 'bg-primary-500',
    },
    {
      name: 'Tasks Completion',
      value: `${Math.round(stats?.stats.tasks.completionRate || 0)}%`,
      total: `${stats?.stats.tasks.completed || 0}/${stats?.stats.tasks.total || 0}`,
      icon: CheckCircleIcon,
      color: 'bg-green-500',
    },
    {
      name: 'Active Volunteers',
      value: stats?.stats.collaborators.activeVolunteers || 0,
      total: `${stats?.stats.collaborators.total || 0} total`,
      icon: UsersIcon,
      color: 'bg-impact-500',
    },
    {
      name: 'Goals Completed',
      value: stats?.stats.goals.completed || 0,
      total: `${stats?.stats.goals.total || 0} total`,
      icon: ChartBarIcon,
      color: 'bg-blue-500',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Command Center</h1>
        <p className="mt-2 text-sm text-gray-600">
          Welcome back! Here's what's happening with {organization?.name}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`${stat.color} rounded-lg p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.total}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Campaigns</h2>
          <div className="space-y-3">
            {stats?.recentCampaigns?.map((campaign: any) => (
              <div key={campaign.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{campaign.name}</p>
                  <p className="text-sm text-gray-600">{campaign.type}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  campaign.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                  campaign.status === 'PLANNING' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {campaign.status}
                </span>
              </div>
            )) || <p className="text-gray-500 text-sm">No campaigns yet</p>}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Tasks</h2>
          <div className="space-y-3">
            {stats?.upcomingTasks?.slice(0, 5).map((task: any) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{task.title}</p>
                  {task.campaign && (
                    <p className="text-xs text-gray-600">{task.campaign.name}</p>
                  )}
                </div>
                <div className="text-right ml-4">
                  <p className="text-xs text-gray-500">
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                  </p>
                  <span className={`text-xs font-medium ${
                    task.priority === 'HIGH' ? 'text-red-600' :
                    task.priority === 'MEDIUM' ? 'text-yellow-600' :
                    'text-gray-600'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            )) || <p className="text-gray-500 text-sm">No upcoming tasks</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
