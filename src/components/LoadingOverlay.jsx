import Icon from './Icon';
import { LOADING_STEPS } from '../constants';

const LoadingOverlay = ({ step }) => {
    return (
        <div className="glass-panel rounded-2xl p-12 flex flex-col items-center justify-center text-center space-y-8 min-h-[500px]">
            <div className="relative">
                <div className="w-24 h-24 border-4 border-slate-800 border-t-amber-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Icon name="Cpu" className="w-8 h-8 text-amber-500 animate-pulse-slow" />
                </div>
            </div>
            <div className="space-y-3">
                <h3 className="text-xl font-bold text-white tracking-wide">{LOADING_STEPS[step]}</h3>
                <div className="flex gap-1 justify-center">
                    {LOADING_STEPS.map((_, i) => (
                        <div key={i} className={`h-1 w-8 rounded-full transition-all duration-500 ${i <= step ? "bg-amber-500" : "bg-slate-800"}`} />
                    ))}
                </div>
                <p className="text-slate-500 text-sm italic">Simulating multi-stage OCR + NER pipeline</p>
            </div>
        </div>
    );
};

export default LoadingOverlay;
