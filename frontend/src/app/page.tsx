import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            📚 Lecture Notes Q&A
          </h1>
          <p className="text-gray-600 mt-1">
            Ask questions about your uploaded lecture materials
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Quick Start Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              🚀 Quick Start
            </h2>
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold mr-3">1.</span>
                <span>Upload your PDF lecture notes</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-3">2.</span>
                <span>Ask natural language questions</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-3">3.</span>
                <span>Get answers sourced from your notes</span>
              </li>
            </ol>
          </div>

          {/* Features Card */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              ✨ Features
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li>✅ PDF upload and processing</li>
              <li>✅ AI-powered question answering</li>
              <li>✅ Source citations</li>
              <li>✅ Query history</li>
            </ul>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 space-y-4">
          <Link
            href="/upload"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition"
          >
            Upload Documents
          </Link>
          <Link
            href="/qa"
            className="inline-block ml-4 bg-gray-200 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
          >
            Ask a Question
          </Link>
        </div>
      </div>
    </main>
  )
}
