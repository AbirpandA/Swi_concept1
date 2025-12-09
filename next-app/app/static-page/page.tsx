// Static Site Generation (SSG)
// This page is pre-rendered at build time and served as static HTML
// Perfect for content that doesn't change often - blogs, marketing pages, product listings

export const revalidate = false; // Never revalidate - fully static

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

async function getPosts(): Promise<Post[]> {
  console.log('🔵 [SSG] Fetching posts at BUILD TIME');
  
  // This fetch happens ONLY during build
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5', {
    cache: 'force-cache' // Explicitly cache forever
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch posts');
  }
  
  return res.json();
}

export default async function StaticPage() {
  const buildTime = new Date().toISOString();
  const posts = await getPosts();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Static Site Generation (SSG)</h1>
        <div className="bg-gray-50 border-l-4 border-gray-400 p-4 mb-4">
          <p className="text-sm text-gray-700">
            <strong>Rendering Mode:</strong> Static (Pre-rendered at Build Time)
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Build Time:</strong> {buildTime}
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Revalidation:</strong> Never (revalidate = false)
          </p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-3">How It Works</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Content is fetched and rendered once during <code className="bg-gray-100 px-2 py-1 rounded">npm run build</code></li>
          <li>The resulting HTML is cached and served instantly to all users</li>
          <li>No server computation needed on each request = ⚡ Lightning fast</li>
          <li>Perfect for content that rarely changes</li>
        </ul>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Use Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">Blog Posts</h3>
            <p className="text-sm text-gray-600">Content doesn't change between deployments</p>
          </div>
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">Product Pages</h3>
            <p className="text-sm text-gray-600">Catalog that updates on new releases</p>
          </div>
          <div className="bg-white border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-2 text-gray-900">Marketing Pages</h3>
            <p className="text-sm text-gray-600">Landing pages, about pages, docs</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Sample Blog Posts (Fetched at Build Time)</h2>
        <div className="space-y-3">
          {posts.map((post) => (
            <article key={post.id} className="bg-white border rounded p-4">
              <h3 className="font-semibold mb-2">{post.title}</h3>
              <p className="text-sm text-gray-600">{post.body}</p>
              <p className="text-xs text-gray-400 mt-2">Post ID: {post.id}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 bg-gray-50 border-l-4 border-gray-400 p-4">
        <h3 className="font-semibold mb-2">Performance Benefits</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Instant page loads (served from CDN)</li>
          <li>• Zero server load per request</li>
          <li>• SEO-optimized with pre-rendered HTML</li>
          <li>• Cost-effective for high traffic sites</li>
        </ul>
      </div>

      <div className="mt-4 bg-gray-50 border-l-4 border-gray-400 p-4">
        <p className="text-sm text-gray-700">
          <strong>Note:</strong> Refresh this page multiple times - the Build Time timestamp never changes! 
          This page was generated once during build and is now being served as static HTML.
        </p>
      </div>
    </div>
  );
}
