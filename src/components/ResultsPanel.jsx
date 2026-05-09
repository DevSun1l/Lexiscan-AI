import Icon from './Icon';
import { ENTITY_CONFIG } from '../constants';

const ResultsPanel = ({ results, onCopyJson, onDownloadJson }) => {
    const getConfidence = (value) => {
        if (value === null || value === undefined || (Array.isArray(value) && value.length === 0)) {
            return { label: "Not Found", color: "bg-slate-800 text-slate-500" };
        }
        if (typeof value === "string" && value.length > 50) {
            return { label: "Medium", color: "bg-amber-500/10 text-amber-500" };
        }
        return { label: "High", color: "bg-emerald-500/10 text-emerald-500" };
    };

    const entityCount = results ? Object.values(results).filter(v => v !== null && (!Array.isArray(v) || v.length > 0)).length : 0;

    return (
        <section className="lg:col-span-7">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl font-bold text-white">Extracted Entities</h2>
                        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            Analysis Complete
                        </span>
                    </div>
                    <div className="text-slate-400 text-sm font-medium">
                        <span className="text-emerald-400">{entityCount}</span> of 10 entities identified
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(ENTITY_CONFIG).map(([key, config]) => {
                        const value = results[key];
                        const isFound = value !== null && (!Array.isArray(value) || value.length > 0);
                        const confidence = getConfidence(value);
                        
                        return (
                            <div key={key} className="glass-panel p-5 rounded-xl border-l-4 border-l-transparent hover:border-l-amber-500 transition-all group">
                                <div className="flex justify-between items-start mb-3">
                                    <div className={`p-2 rounded-lg ${config.color.split(" ")[0]} border ${config.color.split(" ").slice(-1)[0]}`}>
                                        <Icon name={config.icon} className="w-4 h-4" />
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${confidence.color}`}>
                                        {confidence.label}
                                    </span>
                                </div>
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{config.label}</p>
                                <div className="min-h-[1.5rem]">
                                    {isFound ? (
                                        <p className="text-sm font-bold text-slate-200">
                                            {config.isBoolean 
                                                ? (value ? "Detected" : "Not Detected")
                                                : (Array.isArray(value) ? value.join(", ") : value)
                                            }
                                        </p>
                                    ) : (
                                        <p className="text-sm italic text-slate-600">Not found in document</p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex gap-4">
                    <button 
                        onClick={onCopyJson}
                        className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 border border-slate-700 transition-all"
                    >
                        <Icon name="Copy" className="w-4 h-4 text-slate-400" />
                        Copy JSON
                    </button>
                    <button 
                        onClick={onDownloadJson}
                        className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 border border-slate-700 transition-all"
                    >
                        <Icon name="Download" className="w-4 h-4 text-slate-400" />
                        Download JSON
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ResultsPanel;
