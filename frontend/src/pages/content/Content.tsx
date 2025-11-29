import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function Content() {
  const { data: content, isLoading } = useQuery({
    queryKey: ['content'],
    queryFn: async () => {
      const response = await api.get('/content');
      return response.data.content;
    },
  });

  return (
    <div>
      <div className="sm:flex sm:items-center mb-6">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-gray-900">Content Pipeline</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage content from ideation to publication
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button className="btn-primary flex items-center gap-2">
            <PlusIcon className="h-5 w-5" />
            New Content
          </button>
        </div>
      </div>

      {isLoading ? (
        <div>Loading content...</div>
      ) : (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Campaign</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Publish Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {content?.map((item: any) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-3 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.title}</div>
                      {item.description && (
                        <div className="text-sm text-gray-500 line-clamp-1">{item.description}</div>
                      )}
                    </td>
                    <td className="px-3 py-4 text-sm text-gray-900">{item.type.replace('_', ' ')}</td>
                    <td className="px-3 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        item.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' :
                        item.status === 'READY_TO_PUBLISH' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-sm text-gray-900">
                      {item.campaign?.name || '-'}
                    </td>
                    <td className="px-3 py-4 text-sm text-gray-900">
                      {item.publishDate ? new Date(item.publishDate).toLocaleDateString() : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {(!content || content.length === 0) && (
              <div className="text-center py-12">
                <p className="text-gray-500">No content yet. Create your first content piece!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
