// Incremental Static Regeneration (ISR) - Hybrid Rendering
// This page combines the best of both worlds: static speed + dynamic updates
// Static at first, but regenerates in the background when cache expires

export const revalidate = 60; // Revalidate every 60 seconds

interface Article {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface Stats {
  totalViews: number;
  lastUpdated: string;
}

async function getArticles(): Promise<Article[]> {
  console.log('🟡 [ISR] Fetching articles (will be cached for 60 seconds)');
  
  // This fetch will be cached and revalidated every 60 seconds
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6', {
    next: { revalidate: 60 } // Revalidate after 60 seconds
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch articles');
  }
  
  return res.json();
}

async function getStats(): Promise<Stats> {
  // Simulate some dynamic stats
  return {
    totalViews: Math.floor(Math.random() * 10000),
    lastUpdated: new Date().toISOString()
  };
}

export default async function HybridPage() {
  const generationTime = new Date().toISOString();
  const articles = await getArticles();
  const stats = await getStats();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Incremental Static Regeneration (ISR)</h1>
        <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-4">
          <p className="text-sm text-gray-700">
            <strong>Rendering Mode:</strong> Hybrid (Static + Background Revalidation)
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Generation Time:</strong> {generationTime}
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Revalidation:</strong> Every 60 seconds (revalidate = 60)
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Total Views:</strong> {stats.totalViews.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">How It Works</h2>
        <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
          <li><strong>First request:</strong> Page is generated statically at build time</li>
          <li><strong>Subsequent requests (within 60s):</strong> Cached static version is served instantly</li>
          <li><strong>After 60 seconds:</strong> Next request triggers background regeneration</li>
          <li><strong>During regeneration:</strong> Old static version is still served (no downtime)</li>
          <li><strong>After regeneration:</strong> New static version replaces the old one</li>
        </ol>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Use Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">News Sites</h3>
            <p className="text-sm text-gray-600">Articles updated hourly but served instantly</p>
          </div>
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">E-commerce</h3>
            <p className="text-sm text-gray-600">Product listings with periodic inventory updates</p>
          </div>
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">Event Pages</h3>
            <p className="text-sm text-gray-600">Ticket counts and schedules that change periodically</p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Latest Articles (Cached for 60s)</h2>
        <div className="space-y-3">
          {articles.map((article) => (
            <article 
              key={article.id} 
              className="bg-white border rounded p-4"
            >
              <h3 className="font-semibold mb-2">{article.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{article.body}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span>Article ID: {article.id}</span>
                <span>•</span>
                <span>Author: User {article.userId}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-3 text-xs text-gray-500 bg-gray-50 p-3 rounded">
          <strong>Cache behavior:</strong> These articles are fetched and cached for 60 seconds. 
          If you refresh within 60s, you'll see the same data (Generation Time won't change). 
          After 60s, the next visitor triggers a background update.
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 border-l-4 border-gray-400 p-4">
          <h3 className="font-semibold mb-2">Benefits</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Fast as static pages (served from cache)</li>
            <li>• Fresh content without full rebuilds</li>
            <li>• Lower server costs than pure SSR</li>
            <li>• Scalable to millions of pages</li>
            <li>• No downtime during updates</li>
          </ul>
        </div>

        <div className="bg-gray-50 border-l-4 border-gray-400 p-4">
          <h3 className="font-semibold mb-2">Revalidation Strategies</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li><code className="bg-gray-200 px-2 py-1 rounded text-xs">revalidate: 60</code> - Every minute</li>
            <li><code className="bg-gray-200 px-2 py-1 rounded text-xs">revalidate: 3600</code> - Every hour</li>
            <li><code className="bg-gray-200 px-2 py-1 rounded text-xs">revalidate: false</code> - Never (SSG)</li>
            <li><code className="bg-gray-200 px-2 py-1 rounded text-xs">revalidate: 0</code> - Every request (SSR)</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-4">
        <h3 className="font-semibold mb-2">Important Considerations</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Stale data is served during regeneration (eventual consistency)</li>
          <li>• First user after cache expiry triggers regeneration (slight delay for them)</li>
          <li>• Requires server infrastructure (not pure static hosting)</li>
          <li>• Cache-Control headers need proper configuration</li>
        </ul>
      </div>

      <div className="bg-gray-50 border-l-4 border-gray-400 p-4">
        <p className="text-sm text-gray-700">
          <strong>Note:</strong> Refresh the page multiple times within 60 seconds - 
          the Generation Time stays the same (cached). Wait 60+ seconds, then refresh - the next visitor will see an updated timestamp.
        </p>
      </div>
    </div>
  );
}
