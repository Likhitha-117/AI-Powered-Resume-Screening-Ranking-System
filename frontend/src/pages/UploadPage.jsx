import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileText, Upload, X, Loader2, AlertCircle, BrainCircuit } from 'lucide-react';
import { resumeService } from '../services/api';
import { clsx } from 'clsx';

const UploadPage = ({ onAnalysisComplete }) => {
  const [files, setFiles] = useState([]);
  const [jdText, setJdText] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    setFiles(prev => [...prev, ...acceptedFiles]);
    setError(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    }
  });

  const removeFile = (name) => {
    setFiles(files.filter(f => f.name !== name));
  };

  const handleAnalyze = async () => {
    if (files.length === 0) {
      setError('Please upload at least one resume.');
      return;
    }
    if (!jdText.trim()) {
      setError('Please provide a job description.');
      return;
    }

    try {
      setError(null);
      setIsUploading(true);
      
      // 1. Upload files
      const uploadRes = await resumeService.uploadResumes(files);
      setIsUploading(false);
      
      // 2. Analyze
      setIsAnalyzing(true);
      const analysisRes = await resumeService.analyzeResumes(jdText, uploadRes.files);
      setIsAnalyzing(false);
      
      onAnalysisComplete(analysisRes.results);
    } catch (err) {
      console.error(err);
      setError('An error occurred during processing. Please check if the backend is running.');
      setIsUploading(false);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* JD Input */}
      <section className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="text-primary-500 h-5 w-5" />
          <h2 className="text-lg font-bold text-slate-800">Job Description</h2>
        </div>
        <textarea
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          placeholder="Paste the job description here..."
          className="w-full h-48 p-4 rounded-xl border border-slate-200 bg-white/50 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all custom-scrollbar text-slate-700"
        />
      </section>

      {/* Upload Zone */}
      <section className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Upload className="text-primary-500 h-5 w-5" />
          <h2 className="text-lg font-bold text-slate-800">Upload Resumes</h2>
        </div>
        
        <div 
          {...getRootProps()} 
          className={clsx(
            "border-2 border-dashed rounded-2xl p-10 transition-all cursor-pointer flex flex-col items-center justify-center gap-4",
            isDragActive ? "border-primary-500 bg-primary-50/50" : "border-slate-200 hover:border-primary-400 hover:bg-slate-50/50"
          )}
        >
          <input {...getInputProps()} />
          <div className="bg-primary-100 p-4 rounded-full">
            <Upload className="text-primary-600 h-8 w-8" />
          </div>
          <div className="text-center">
            <p className="text-slate-800 font-semibold text-lg">
              {isDragActive ? "Drop files here" : "Drag & drop resumes here"}
            </p>
            <p className="text-slate-500">Supports PDF and DOCX files</p>
          </div>
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((file) => (
              <div key={file.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileText className="text-slate-400 h-5 w-5 shrink-0" />
                  <span className="text-sm font-medium text-slate-700 truncate">{file.name}</span>
                </div>
                <button 
                  onClick={() => removeFile(file.name)}
                  className="text-slate-400 hover:text-red-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3">
          <AlertCircle className="h-5 w-5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Action Button */}
      <div className="flex justify-center">
        <button
          onClick={handleAnalyze}
          disabled={isUploading || isAnalyzing || files.length === 0 || !jdText.trim()}
          className="px-10 py-4 rounded-2xl bg-primary-600 text-white font-bold text-lg shadow-xl shadow-primary-600/30 hover:bg-primary-700 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none flex items-center gap-3"
        >
          {isUploading ? (
            <><Loader2 className="h-5 w-5 animate-spin" /> Uploading...</>
          ) : isAnalyzing ? (
            <><Loader2 className="h-5 w-5 animate-spin" /> AI Analyzing...</>
          ) : (
            <>Analyze & Rank</>
          )}
        </button>
      </div>

      {/* Progress Overlays */}
      {(isUploading || isAnalyzing) && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="glass-card max-w-sm w-full p-8 text-center space-y-4">
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-primary-200"></div>
              <div className="absolute inset-0 rounded-full border-4 border-primary-600 border-t-transparent animate-spin"></div>
              <BrainCircuit className="absolute inset-0 m-auto text-primary-600 h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">
              {isUploading ? "Uploading Data" : "AI Processing"}
            </h3>
            <p className="text-slate-500">
              {isUploading ? "Sending resumes to the server..." : "Scanning text & computing semantic scores..."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPage;
