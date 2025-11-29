import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { PlusIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';

export default function BrandAssets() {
  const { data: assets, isLoading } = useQuery({
    queryKey: ['brand-assets'],
    queryFn: async () => {
      const response = await api.get('/brand-assets');
      return response.data.brandAssets;
    },
  });

  return (
    <div>
      <div className="sm:flex sm:items-center mb-6">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-gray-900">Brand Asset Library</h1>
          <p className="mt-2 text-sm text-gray-700">
            Centralized storage for logos, templates, and brand guidelines
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button className="btn-primary flex items-center gap-2">
            <ArrowUpTrayIcon className="h-5 w-5" />
            Upload Asset
          </button>
        </div>
      </div>

      {isLoading ? (
        <div>Loading brand assets...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {assets?.map((asset: any) => (
            <div key={asset.id} className="card group hover:shadow-md transition-shadow">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                {asset.mimeType.startsWith('image/') ? (
                  <img
                    src={asset.fileUrl}
                    alt={asset.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <div className="text-4xl text-gray-400">
                    📄
                  </div>
                )}
              </div>
              <h3 className="font-semibold text-gray-900 truncate">{asset.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{asset.type.replace('_', ' ')}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  asset.approvalStatus === 'APPROVED' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {asset.approvalStatus}
                </span>
                <span className="text-xs text-gray-500">v{asset.version}</span>
              </div>
              {asset.tags && asset.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {asset.tags.slice(0, 2).map((tag: string) => (
                    <span key={tag} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">
                      {tag}
                    </span>
                  ))}
                  {asset.tags.length > 2 && (
                    <span className="px-2 py-0.5 text-xs text-gray-500">
                      +{asset.tags.length - 2}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
          {(!assets || assets.length === 0) && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500">No brand assets yet. Upload your first asset!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
