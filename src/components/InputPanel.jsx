import { useRef } from 'react';
import Icon from './Icon';

const InputPanel = ({ 
    inputText, 
    setInputText, 
    inputMode, 
    setInputMode, 
    onAnalyze, 
    onLoadSample, 
    onFileUpload, 
    isDragging, 
    onDragOver, 
    onDragLeave, 
    onDrop, 
    isLoading 
}) => {
    const fileInputRef = useRef(null);

    return (
        <section className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 rounded-2xl space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                        <Icon name="FileText" className="w-5 h-5 text-amber-500" />
                        Document Input
                    </h2>
                    <button 
                        onClick={onLoadSample}
                        className="text-xs font-medium text-amber-500 hover:text-amber-400 transition-colors"
                    >
                        Load Sample Contract
                    </button>
                </div>

                <div className="flex p-1 bg-slate-900 rounded-lg">
                    <button 
                        onClick={() => setInputMode("upload")}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${inputMode === "upload" ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"}`}
                    >
                        Upload File
                    </button>
                    <button 
                        onClick={() => setInputMode("paste")}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${inputMode === "paste" ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"}`}
                    >
                        Paste Text
                    </button>
                </div>

                {inputMode === "upload" ? (
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={onDragOver}
                        onDragLeave={onDragLeave}
                        onDrop={onDrop}
                        className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer ${isDragging ? "border-amber-500 bg-amber-500/5" : "border-slate-700 bg-slate-900/50 hover:border-amber-500/50"}`}
                    >
                        <div className="p-4 bg-slate-800 rounded-full text-slate-400">
                            <Icon name="UploadCloud" className="w-8 h-8" />
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-medium text-slate-300">Click to upload or drag and drop</p>
                            <p className="text-xs text-slate-500 mt-1">PDF or TXT (Max 5MB)</p>
                        </div>
                        <input 
                            type="file" 
                            ref={fileInputRef}
                            onChange={onFileUpload}
                            accept=".pdf,.txt"
                            className="hidden" 
                        />
                    </div>
                ) : (
                    <textarea 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Paste your contract text here..."
                        className="w-full h-80 bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm text-slate-300 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-all custom-scrollbar resize-none"
                    />
                )}

                <button 
                    disabled={!inputText.trim() || isLoading}
                    onClick={onAnalyze}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${!inputText.trim() || isLoading ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-amber-500 hover:bg-amber-400 text-slate-900 shadow-amber-500/20 active:scale-[0.98]"}`}
                >
                    {isLoading ? (
                        <>
                            <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            <Icon name="Zap" className="w-5 h-5" />
                            Analyse Document
                        </>
                    )}
                </button>
            </div>
        </section>
    );
};

export default InputPanel;
