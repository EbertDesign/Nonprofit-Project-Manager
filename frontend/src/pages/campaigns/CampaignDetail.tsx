import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>();

  const { data: campaign, isLoading } = useQuery({
    queryKey: ['campaign', id],
    queryFn: async () => {
      const response = await api.get(`/campaigns/${id}`);
      return response.data.campaign;
    },
  });

  if (isLoading) return <div>Loading campaign...</div>;
  if (!campaign) return <div>Campaign not found</div>;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{campaign.name}</h1>
        <p className="mt-2 text-gray-600">{campaign.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Campaign Details</h2>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">Status</dt>
                <dd className="mt-1 text-sm text-gray-900">{campaign.status}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Type</dt>
                <dd className="mt-1 text-sm text-gray-900">{campaign.type}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Priority</dt>
                <dd className="mt-1 text-sm text-gray-900">{campaign.priority}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Start Date</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {campaign.startDate ? new Date(campaign.startDate).toLocaleDateString() : 'Not set'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Tasks</h2>
            {campaign.tasks && campaign.tasks.length > 0 ? (
              <div className="space-y-2">
                {campaign.tasks.map((task: any) => (
                  <div key={task.id} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                    <span className="text-sm">{task.title}</span>
                    <span className="text-xs text-gray-500">{task.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No tasks yet</p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Collaborators</h2>
            {campaign.collaborators && campaign.collaborators.length > 0 ? (
              <div className="space-y-2">
                {campaign.collaborators.map((collab: any) => (
                  <div key={collab.id} className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-xs font-medium text-primary-700">
                        {collab.collaborator.user.firstName[0]}
                        {collab.collaborator.user.lastName[0]}
                      </span>
                    </div>
                    <div className="text-sm">
                      <p className="font-medium">
                        {collab.collaborator.user.firstName} {collab.collaborator.user.lastName}
                      </p>
                      {collab.role && <p className="text-xs text-gray-500">{collab.role}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No collaborators assigned</p>
            )}
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Goals</h2>
            {campaign.goals && campaign.goals.length > 0 ? (
              <div className="space-y-2">
                {campaign.goals.map((goalLink: any) => (
                  <div key={goalLink.id} className="text-sm">
                    <p className="font-medium">{goalLink.goal.name}</p>
                    <p className="text-xs text-gray-500">{goalLink.goal.type}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No goals linked</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
