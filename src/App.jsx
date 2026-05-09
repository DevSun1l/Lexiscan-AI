import { useState } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import ResultsPanel from './components/ResultsPanel';
import LoadingOverlay from './components/LoadingOverlay';
import Icon from './components/Icon';
import { SAMPLE_CONTRACT, LOADING_STEPS } from './constants';
import { callGemini } from './api/gemini';
import { parsePdf } from './utils/pdfParser';

function App() {
    const [inputText, setInputText] = useState("");
    const [inputMode, setInputMode] = useState("paste"); 
    const [isLoading, setIsLoading] = useState(false);
    const [loadingStep, setLoadingStep] = useState(0);
    const [results, setResults] = useState(null);
    const [error, setError] = useState(null);
    const [isDragging, setIsDragging] = useState(false);

    const simulatePipeline = async () => {
        setIsLoading(true);
        setResults(null);
        setError(null);
        
        for (let i = 0; i < LOADING_STEPS.length; i++) {
            setLoadingStep(i);
            await new Promise(resolve => setTimeout(resolve, i === 1 ? 800 : (i === 2 ? 1000 : 500)));
        }
    };

    const handleAnalyze = async () => {
        if (!inputText.trim()) return;

        try {
            const pipelinePromise = simulatePipeline();
            const apiPromise = callGemini(inputText);
            const [_, extractedData] = await Promise.all([pipelinePromise, apiPromise]);
            setResults(extractedData);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) processFile(file);
    };

    const processFile = async (file) => {
        try {
            if (file.type === "application/pdf") {
                const text = await parsePdf(file);
                setInputText(text);
                setInputMode("paste");
            } else {
                const text = await file.text();
                setInputText(text);
                setInputMode("paste");
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) processFile(file);
    };

    const loadSample = () => {
        setInputText(SAMPLE_CONTRACT);
        setInputMode("paste");
    };

    const downloadJson = () => {
        const blob = new Blob([JSON.stringify(results, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "lexiscan-entities.json";
        a.click();
    };

    const copyJson = () => {
        navigator.clipboard.writeText(JSON.stringify(results, null, 2));
        alert("JSON copied to clipboard!");
    };

    return (
        <div className="min-h-screen flex flex-col p-4 md:p-8 max-w-7xl mx-auto space-y-8">
            <Header />

            <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <InputPanel 
                    inputText={inputText}
                    setInputText={setInputText}
                    inputMode={inputMode}
                    setInputMode={setInputMode}
                    onAnalyze={handleAnalyze}
                    onLoadSample={loadSample}
                    onFileUpload={handleFileUpload}
                    isDragging={isDragging}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    isLoading={isLoading}
                />

                <section className="lg:col-span-7">
                    {!results && !isLoading && !error && (
                        <div className="glass-panel rounded-2xl p-12 flex flex-col items-center justify-center text-center space-y-4">
                            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center text-slate-600 mb-2">
                                <Icon name="FileSearch" className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-300">Ready to Analyze</h3>
                            <p className="text-slate-500 max-w-xs">Upload or paste a contract to extract key legal entities and clauses automatically.</p>
                        </div>
                    )}

                    {isLoading && <LoadingOverlay step={loadingStep} />}

                    {results && (
                        <ResultsPanel 
                            results={results}
                            onCopyJson={copyJson}
                            onDownloadJson={downloadJson}
                        />
                    )}

                    {error && (
                        <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 flex gap-3 mt-6">
                            <Icon name="AlertCircle" className="w-5 h-5 text-rose-500 shrink-0" />
                            <div>
                                <p className="text-sm font-semibold text-rose-500">Analysis Error</p>
                                <p className="text-xs text-rose-400/80 mt-1">{error}</p>
                            </div>
                        </div>
                    )}
                </section>
            </main>

            <footer className="mt-auto pt-8 border-t border-slate-800 text-center">
                <p className="text-slate-600 text-xs tracking-widest uppercase">
                    &copy; 2024 LexiScan Auto &bull; Proprietary Legal NLP Demo
                </p>
            </footer>
        </div>
    );
}

export default App;
