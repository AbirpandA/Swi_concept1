// Server-Side Rendering (SSR)
// This page is rendered on EVERY request with fresh data
// Perfect for real-time dashboards, user-specific content, live feeds

export const dynamic = 'force-dynamic'; // Force dynamic rendering
export const revalidate = 0; // Never cache

interface Metric {
  id: number;
  name: string;
  value: string;
  change: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  github: string;
}

async function getLiveMetrics(): Promise<Metric[]> {
  console.log('🔴 [SSR] Fetching live metrics on REQUEST');
  
  // Simulate real-time metrics
  const timestamp = Date.now();
  return [
    { id: 1, name: 'Active Users', value: String(Math.floor(Math.random() * 1000)), change: '+12%' },
    { id: 2, name: 'Server Load', value: `${Math.floor(Math.random() * 100)}%`, change: '-5%' },
    { id: 3, name: 'Response Time', value: `${Math.floor(Math.random() * 200)}ms`, change: '+8%' },
    { id: 4, name: 'Request/sec', value: String(Math.floor(Math.random() * 5000)), change: '+23%' },
  ];
}

async function getCurrentUser(): Promise<User> {
  console.log('🔴 [SSR] Fetching user data on REQUEST');
  
  // User data from JSON array
  const users = [
    {
      id: 1,
      name: 'AbirpandA',
      email: 'abirpanda335@gmail.com',
      github: 'https://github.com/AbirpandA'
    }
  ];
  
  // Simulate async fetch by returning first user
  return users[0];
}

export default async function DynamicPage() {
  const requestTime = new Date().toISOString();
  const metrics = await getLiveMetrics();
  const user = await getCurrentUser();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Server-Side Rendering (SSR)</h1>
        <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-4">
          <p className="text-sm text-gray-700">
            <strong>Rendering Mode:</strong> Dynamic (Rendered on Every Request)
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Request Time:</strong> {requestTime}
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Caching:</strong> Disabled (cache: 'no-store')
          </p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-3">How It Works</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Page is rendered fresh on <strong>every single request</strong></li>
          <li>Server fetches the latest data before sending HTML to the client</li>
          <li>Guarantees users always see up-to-date information</li>
          <li>Higher server load, but maximum data freshness</li>
        </ul>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Use Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">Live Dashboards</h3>
            <p className="text-sm text-gray-600">Real-time analytics and monitoring</p>
          </div>
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">User Profiles</h3>
            <p className="text-sm text-gray-600">Personalized content per user</p>
          </div>
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">Stock Tickers</h3>
            <p className="text-sm text-gray-600">Financial data that changes constantly</p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Live Metrics Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {metrics.map((metric) => (
            <div key={metric.id} className="bg-white border rounded p-4">
              <p className="text-sm text-gray-600 mb-1">{metric.name}</p>
              <p className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</p>
              <p className="text-sm text-gray-500">{metric.change}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          These metrics are generated fresh on every page load - refresh to see them change.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Current User Profile</h2>
        <div className="bg-white border border-gray-300 rounded p-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1 text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{user.email}</p>
              <a 
                href={user.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                {user.github}
              </a>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          User data fetched from JSON array on this request
        </p>
      </div>

      <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-4">
        <h3 className="font-semibold mb-2">When to Use SSR</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Data changes frequently and must be current</li>
          <li>• Content is personalized per user/session</li>
          <li>• You need access to request headers/cookies</li>
          <li>• SEO is important AND data is dynamic</li>
        </ul>
      </div>

      <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-4">
        <h3 className="font-semibold mb-2">Trade-offs</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Higher server costs (compute on every request)</li>
          <li>• Slower TTFB (Time To First Byte) vs static pages</li>
          <li>• Requires server infrastructure (can't use static hosting)</li>
          <li>• More complex caching strategies needed at scale</li>
        </ul>
      </div>

      <div className="bg-gray-50 border-l-4 border-gray-400 p-4">
        <p className="text-sm text-gray-700">
          <strong>Note:</strong> Refresh this page and watch the Request Time and metrics change. 
          Every refresh triggers a new server render with fresh data.
        </p>
      </div>
    </div>
  );
}
