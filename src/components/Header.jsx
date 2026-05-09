import Icon from './Icon';

const Header = () => {
    return (
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-500 rounded-xl shadow-lg shadow-amber-500/20">
                    <Icon name="ScanLine" className="w-6 h-6 text-slate-900" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">LexiScan Auto</h1>
                    <p className="text-slate-400 text-sm">Intelligent Legal Entity Extraction</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-slate-800 text-slate-400 text-xs font-medium rounded-full border border-slate-700">
                    Powered by Gemini AI
                </span>
            </div>
        </header>
    );
};

export default Header;
