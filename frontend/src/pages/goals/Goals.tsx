import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function Goals() {
  const { data: goals, isLoading } = useQuery({
    queryKey: ['goals'],
    queryFn: async () => {
      const response = await api.get('/goals');
      return response.data.goals;
    },
  });

  const getProgressPercentage = (goal: any) => {
    if (!goal.targetMetric || !goal.currentProgress) return 0;
    return Math.min(100, Math.round((goal.currentProgress / goal.targetMetric) * 100));
  };

  return (
    <div>
      <div className="sm:flex sm:items-center mb-6">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-gray-900">Goals & Objectives</h1>
          <p className="mt-2 text-sm text-gray-700">
            Track progress towards your organization's goals
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button className="btn-primary flex items-center gap-2">
            <PlusIcon className="h-5 w-5" />
            New Goal
          </button>
        </div>
      </div>

      {isLoading ? (
        <div>Loading goals...</div>
      ) : (
        <div className="space-y-6">
          {goals?.map((goal: any) => {
            const progress = getProgressPercentage(goal);
            return (
              <div key={goal.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{goal.name}</h3>
                    {goal.description && (
                      <p className="text-sm text-gray-600 mt-1">{goal.description}</p>
                    )}
                  </div>
                  <span className={`ml-4 px-3 py-1 text-sm font-medium rounded-full ${
                    goal.status === 'ON_TRACK' ? 'bg-green-100 text-green-800' :
                    goal.status === 'COMPLETE' ? 'bg-blue-100 text-blue-800' :
                    goal.status === 'AT_RISK' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {goal.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs font-medium text-gray-500">Type</p>
                    <p className="text-sm text-gray-900 mt-1">{goal.type.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">Target</p>
                    <p className="text-sm text-gray-900 mt-1">
                      {goal.targetMetric ? `${goal.targetMetric} ${goal.unit || ''}` : 'Not set'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">Current Progress</p>
                    <p className="text-sm text-gray-900 mt-1">
                      {goal.currentProgress ? `${goal.currentProgress} ${goal.unit || ''}` : 'No progress'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">Deadline</p>
                    <p className="text-sm text-gray-900 mt-1">
                      {goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'Not set'}
                    </p>
                  </div>
                </div>

                {goal.targetMetric && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Progress</span>
                      <span className="text-sm font-medium text-gray-900">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          progress >= 100 ? 'bg-green-500' :
                          progress >= 75 ? 'bg-blue-500' :
                          progress >= 50 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {goal._count && goal._count.campaigns > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      Linked to {goal._count.campaigns} campaign{goal._count.campaigns > 1 ? 's' : ''}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
          {(!goals || goals.length === 0) && (
            <div className="card text-center py-12">
              <p className="text-gray-500">No goals yet. Create your first goal to start tracking progress!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
