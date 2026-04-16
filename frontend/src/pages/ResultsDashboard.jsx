import React, { useState, useMemo } from 'react';
import { 
  Trophy, 
  Download, 
  Search, 
  ChevronUp, 
  ChevronDown, 
  Award, 
  CheckCircle2, 
  Cpu, 
  Filter
} from 'lucide-react';
import { clsx } from 'clsx';

const ResultsDashboard = ({ data }) => {
  const [filterScore, setFilterScore] = useState(0);
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAndSortedData = useMemo(() => {
    if (!data) return [];
    
    return data
      .filter(item => 
        item.score >= filterScore && 
        item.filename.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => {
        if (sortOrder === 'asc') return a.score - b.score;
        return b.score - a.score;
      });
  }, [data, filterScore, sortOrder, searchTerm]);

  const topCandidate = filteredAndSortedData.length > 0 ? filteredAndSortedData[0] : null;

  const downloadCSV = () => {
    if (!data) return;
    
    const headers = ['Filename', 'Score', 'Skills Matched'];
    const rows = data.map(item => [
      item.filename,
      `${item.score}%`,
      item.matched_skills.join('; ')
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'resume_rankings.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
        <div className="bg-slate-100 p-6 rounded-full">
          <Cpu className="h-12 w-12 text-slate-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">No results found</h3>
        <p className="text-slate-500 max-w-sm">Try adjusting your filters or upload more resumes to see rankings.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Candidate Highight */}
      {topCandidate && (
        <section className="relative overflow-hidden glass-card p-8 border-l-8 border-l-yellow-400 bg-gradient-to-r from-yellow-50/50 to-white/50">
          <div className="absolute top-0 right-0 p-4">
            <Trophy className="h-24 w-24 text-yellow-400 opacity-20 rotate-12" />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="bg-yellow-400 p-4 rounded-3xl shadow-xl shadow-yellow-400/20">
              <Award className="h-10 w-10 text-white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-wider mb-2">
                Best Match
              </span>
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">{topCandidate.filename}</h2>
              <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                {topCandidate.matched_skills.slice(0, 5).map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-lg bg-white border border-yellow-200 text-yellow-700 text-sm font-semibold">
                    {skill}
                  </span>
                ))}
                {topCandidate.matched_skills.length > 5 && (
                  <span className="px-3 py-1 rounded-lg bg-white border border-yellow-200 text-yellow-700 text-sm font-semibold">
                    +{topCandidate.matched_skills.length - 5} more
                  </span>
                )}
              </div>
            </div>
            <div className="text-center">
              <p className="text-slate-500 text-sm font-medium mb-1">Match Accuracy</p>
              <p className="text-5xl font-black text-slate-800">{topCandidate.score}%</p>
            </div>
          </div>
        </section>
      )}

      {/* Controls & Filters */}
      <section className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search filename..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
          
          <div className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2 rounded-xl">
            <Filter className="h-4 w-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-600">Min Score:</span>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={filterScore}
              onChange={(e) => setFilterScore(parseInt(e.target.value))}
              className="w-24 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <span className="text-sm font-bold text-primary-600 w-8">{filterScore}%</span>
          </div>
        </div>

        <button 
          onClick={downloadCSV}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-800 text-white font-semibold hover:bg-slate-900 transition-all shadow-lg shadow-slate-800/20"
        >
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </section>

      {/* Results Table */}
      <section className="glass-card overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-sm font-bold text-slate-600">Rank</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">Candidate Filename</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">
                  <button 
                    onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                    className="flex items-center gap-2 hover:text-primary-600 transition-colors"
                  >
                    Match Score
                    {sortOrder === 'desc' ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                  </button>
                </th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">Skills Detected</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAndSortedData.map((item, index) => (
                <tr key={item.filename} className="hover:bg-primary-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold",
                      index === 0 ? "bg-yellow-100 text-yellow-700" : "bg-slate-100 text-slate-600"
                    )}>
                      #{index + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-800 truncate max-w-xs">{item.filename}</p>
                    <p className="text-xs text-slate-400 capitalize">Resume Document</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-[120px] h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={clsx(
                            "h-full rounded-full transition-all duration-1000",
                            item.score > 80 ? "bg-emerald-500" : item.score > 50 ? "bg-primary-500" : "bg-amber-500"
                          )}
                          style={{ width: `${item.score}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-black text-slate-700 w-10">{item.score}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.matched_skills.slice(0, 3).map(skill => (
                        <span key={skill} className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase border border-emerald-100">
                          {skill}
                        </span>
                      ))}
                      {item.matched_skills.length > 3 && (
                        <span className="text-[10px] font-bold text-slate-400">
                          +{item.matched_skills.length - 3} more
                        </span>
                      )}
                      {item.matched_skills.length === 0 && (
                         <span className="text-[10px] font-bold text-slate-300 italic">No direct matches</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {item.score > 70 ? (
                      <span className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <CheckCircle2 className="h-3.5 w-3.5" /> High Potential
                      </span>
                    ) : item.score > 40 ? (
                      <span className="flex items-center gap-1.5 text-primary-600 font-bold text-xs">
                         Consider
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-slate-400 font-bold text-xs">
                         Low Match
                      </span>
                   )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ResultsDashboard;
