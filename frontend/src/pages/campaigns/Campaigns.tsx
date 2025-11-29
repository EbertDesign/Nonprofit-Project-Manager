import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function Campaigns() {
  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['campaigns'],
    queryFn: async () => {
      const response = await api.get('/campaigns');
      return response.data.campaigns;
    },
  });

  return (
    <div>
      <div className="sm:flex sm:items-center mb-6">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-gray-900">Campaigns</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage your fundraising, awareness, and program campaigns
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button className="btn-primary flex items-center gap-2">
            <PlusIcon className="h-5 w-5" />
            New Campaign
          </button>
        </div>
      </div>

      {isLoading ? (
        <div>Loading campaigns...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns?.map((campaign: any) => (
            <Link
              key={campaign.id}
              to={`/campaigns/${campaign.id}`}
              className="card hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{campaign.name}</h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  campaign.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                  campaign.status === 'PLANNING' ? 'bg-blue-100 text-blue-800' :
                  campaign.status === 'COMPLETE' ? 'bg-gray-100 text-gray-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {campaign.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{campaign.type}</span>
                <span className={`font-medium ${
                  campaign.priority === 'HIGH' ? 'text-red-600' :
                  campaign.priority === 'MEDIUM' ? 'text-yellow-600' :
                  'text-gray-600'
                }`}>
                  {campaign.priority}
                </span>
              </div>
              {campaign._count && (
                <div className="mt-4 pt-4 border-t border-gray-200 flex gap-4 text-xs text-gray-600">
                  <span>{campaign._count.tasks} tasks</span>
                  <span>{campaign._count.collaborators} collaborators</span>
                  <span>{campaign._count.content} content</span>
                </div>
              )}
            </Link>
          ))}
          {(!campaigns || campaigns.length === 0) && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500">No campaigns yet. Create your first campaign to get started!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
