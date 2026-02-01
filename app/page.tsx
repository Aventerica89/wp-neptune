export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900">
            WP Neptune CSS Generator
          </h1>
          <p className="mt-2 text-gray-600">
            Generate Control Panel Pattern CSS components from screenshots
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <h3 className="mt-2 text-sm font-semibold text-gray-900">
              Ready to generate components
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Upload a screenshot to get started
            </p>
            <div className="mt-6">
              <p className="text-sm text-gray-500">
                Status: Next.js app initialized ✓
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Next: Install dependencies with <code className="bg-gray-100 px-2 py-1 rounded">npm install</code>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
