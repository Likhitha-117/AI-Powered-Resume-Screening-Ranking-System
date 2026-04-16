import React, { useState } from 'react';
import { Upload, LayoutDashboard, BrainCircuit, Info, Menu, X } from 'lucide-react';
import UploadPage from './pages/UploadPage';
import ResultsDashboard from './pages/ResultsDashboard';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const App = () => {
  const [currentPage, setCurrentPage] = useState('upload');
  const [results, setResults] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const sidebarItems = [
    { id: 'upload', label: 'Screen Resumes', icon: Upload },
    { id: 'results', label: 'Results Dashboard', icon: LayoutDashboard },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f8fafc]">
      {/* Sidebar */}
      <aside 
        className={cn(
          "glass-sidebar fixed md:relative z-50 h-full transition-all duration-300 ease-in-out flex flex-col",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary-500 p-2 rounded-xl">
            <BrainCircuit className="text-white h-6 w-6" />
          </div>
          {isSidebarOpen && (
            <span className="font-bold text-xl text-white tracking-tight">AI Screener</span>
          )}
        </div>

        <nav className="flex-1 px-4 mt-6">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              disabled={item.id === 'results' && !results}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all duration-200",
                currentPage === item.id 
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white",
                item.id === 'results' && !results && "opacity-50 cursor-not-allowed"
              )}
            >
              <item.icon className="h-5 w-5" />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
           <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white"
           >
            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            {isSidebarOpen && <span className="font-medium">Collapse</span>}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto custom-scrollbar">
        <header className="sticky top-0 z-40 bg-white/50 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-800">
            {currentPage === 'upload' ? 'Upload & Analyze' : 'Rankings & Analytics'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium text-slate-500">Recruiter Session</p>
              <p className="text-sm font-bold text-slate-700">Active Mode</p>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {currentPage === 'upload' ? (
            <UploadPage onAnalysisComplete={(data) => {
              setResults(data);
              setCurrentPage('results');
            }} />
          ) : (
            <ResultsDashboard data={results} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
