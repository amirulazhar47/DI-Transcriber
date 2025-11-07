
import React from 'react';
import { useTranscription } from './hooks/useTranscription';
import Controls from './components/Controls';
import TranscriptionLog from './components/TranscriptionLog';
import { StatusIndicator } from './components/StatusIndicator';

const App: React.FC = () => {
  const { status, transcriptionLog, startRecording, stopRecording, error } = useTranscription();

  return (
    <div className="min-h-screen bg-brand-dark text-brand-light flex flex-col font-sans">
      <header className="w-full bg-brand-secondary p-4 shadow-md sticky top-0 z-10">
        <h1 className="text-xl md:text-2xl font-bold text-center text-accent-blue">
          AI Domestic Inquiry Transcriber
        </h1>
        <p className="text-center text-sm text-gray-400 mt-1">
          Transkripsi Siasatan Dalaman (Bahasa Melayu & Inggeris)
        </p>
      </header>

      <main className="flex flex-col flex-grow w-full max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-brand-secondary rounded-lg shadow-xl flex-grow flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-700 flex items-center justify-center">
            <StatusIndicator status={status} />
          </div>

          <TranscriptionLog log={transcriptionLog} />
          
          {error && (
            <div className="p-4 bg-red-500/20 text-red-300 border-t border-red-500/30">
              <p className="font-semibold">Error:</p>
              <p>{error}</p>
            </div>
          )}
        </div>
      </main>
      
      <footer className="sticky bottom-0 bg-brand-dark/80 backdrop-blur-sm p-4 border-t border-brand-primary">
          <Controls
            isRecording={status === 'recording'}
            onStart={startRecording}
            onStop={stopRecording}
          />
      </footer>
    </div>
  );
};

export default App;
