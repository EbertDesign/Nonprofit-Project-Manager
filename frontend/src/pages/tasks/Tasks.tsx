import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function Tasks() {
  const { data: myTasks } = useQuery({
    queryKey: ['my-tasks'],
    queryFn: async () => {
      const response = await api.get('/tasks/my-tasks');
      return response.data.tasks;
    },
  });

  const { data: allTasks } = useQuery({
    queryKey: ['all-tasks'],
    queryFn: async () => {
      const response = await api.get('/tasks');
      return response.data.tasks;
    },
  });

  return (
    <div>
      <div className="sm:flex sm:items-center mb-6">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage and track all tasks across your campaigns
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button className="btn-primary flex items-center gap-2">
            <PlusIcon className="h-5 w-5" />
            New Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">My Tasks</h2>
          <div className="space-y-2">
            {myTasks?.map((task: any) => (
              <div key={task.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{task.title}</p>
                    {task.campaign && (
                      <p className="text-xs text-gray-600 mt-1">{task.campaign.name}</p>
                    )}
                  </div>
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${
                    task.status === 'COMPLETE' ? 'bg-green-100 text-green-800' :
                    task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span className={`font-medium ${
                    task.priority === 'HIGH' ? 'text-red-600' :
                    task.priority === 'MEDIUM' ? 'text-yellow-600' :
                    'text-gray-600'
                  }`}>
                    {task.priority}
                  </span>
                  {task.dueDate && (
                    <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  )}
                </div>
              </div>
            ))}
            {(!myTasks || myTasks.length === 0) && (
              <p className="text-gray-500 text-sm">No tasks assigned to you</p>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold mb-4">All Tasks</h2>
          <div className="space-y-2">
            {allTasks?.slice(0, 10).map((task: any) => (
              <div key={task.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{task.title}</p>
                    {task.campaign && (
                      <p className="text-xs text-gray-600 mt-1">{task.campaign.name}</p>
                    )}
                  </div>
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${
                    task.status === 'COMPLETE' ? 'bg-green-100 text-green-800' :
                    task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
            {(!allTasks || allTasks.length === 0) && (
              <p className="text-gray-500 text-sm">No tasks yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
