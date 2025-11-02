import Navbar from '../../components/Navbar';

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navbar />
      
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
        {/* Animated Logo/Icon */}
        <div className="relative mb-8">
          <div className="w-24 h-24 border-8 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl">
            🛠️
          </div>
        </div>

        {/* Main Message */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          GerInvolved Page: Coming Soon™
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-6 text-center max-w-2xl">
          This page is currently under construction...
        </p>

        {/* Funny Developer Status */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 max-w-md text-center space-y-3">
          <p className="text-gray-300 text-lg">
            <span className="text-yellow-400 font-semibold">Developer Status:</span>
          </p>
          <p className="text-gray-400 italic">
            ☕ Coffee consumed: <span className="text-white font-mono">parseInt(∞)</span>
          </p>
          <p className="text-gray-400 italic">
            😴 Sleep debt: <span className="text-white font-mono">MAX_SAFE_INTEGER</span>
          </p>
          <p className="text-gray-400 italic">
            🐛 Bugs fixed: <span className="text-white font-mono">99</span>
          </p>
          <p className="text-gray-400 italic">
            🐛 New bugs created: <span className="text-white font-mono">127</span>
          </p>
          <div className="pt-4 border-t border-gray-700">
            <p className="text-blue-400 font-medium">
              "It works on my machine!" - Every tired engineer
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 w-full max-w-md">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>42%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full animate-pulse" style={{width: '42%'}}></div>
          </div>
        </div>
      </div>
    </main>
  );
}
