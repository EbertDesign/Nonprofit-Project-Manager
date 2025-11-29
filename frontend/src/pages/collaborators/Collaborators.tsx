import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';

export default function Collaborators() {
  const { data: collaborators, isLoading } = useQuery({
    queryKey: ['collaborators'],
    queryFn: async () => {
      const response = await api.get('/collaborators');
      return response.data.collaborators;
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Collaborators</h1>
        <p className="mt-2 text-sm text-gray-700">
          Manage your team of staff, volunteers, and contractors
        </p>
      </div>

      {isLoading ? (
        <div>Loading collaborators...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collaborators?.map((collab: any) => (
            <div key={collab.id} className="card">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-medium text-primary-700">
                    {collab.user.firstName[0]}
                    {collab.user.lastName[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">
                    {collab.user.firstName} {collab.user.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">{collab.user.email}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      collab.type === 'STAFF' ? 'bg-blue-100 text-blue-800' :
                      collab.type === 'VOLUNTEER' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {collab.type}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      collab.availabilityStatus === 'AVAILABLE' ? 'bg-green-100 text-green-800' :
                      collab.availabilityStatus === 'BUSY' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {collab.availabilityStatus}
                    </span>
                  </div>
                  {collab.skills && collab.skills.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-medium text-gray-500 mb-1">Skills:</p>
                      <div className="flex flex-wrap gap-1">
                        {collab.skills.slice(0, 3).map((skill: string) => (
                          <span key={skill} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded">
                            {skill}
                          </span>
                        ))}
                        {collab.skills.length > 3 && (
                          <span className="px-2 py-0.5 text-xs text-gray-500">
                            +{collab.skills.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  {collab._count && (
                    <div className="mt-3 pt-3 border-t border-gray-200 flex gap-3 text-xs text-gray-600">
                      <span>{collab._count.assignedTasks} tasks</span>
                      <span>{collab._count.campaigns} campaigns</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {(!collaborators || collaborators.length === 0) && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500">No collaborators yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
