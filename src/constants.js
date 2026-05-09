export const SAMPLE_CONTRACT = `SERVICE AGREEMENT

This Service Agreement ("Agreement") is entered into as of January 15, 2024 
("Effective Date") by and between GlobalTech LLC, a Delaware corporation 
("Service Provider"), and Meridian Capital Ltd, incorporated under the laws 
of the United Arab Emirates ("Client").

1. SERVICES. Service Provider agrees to deliver software development and 
   AI consulting services as outlined in Schedule A.

2. TERM. This Agreement shall commence on the Effective Date and terminate 
   on December 31, 2026, unless earlier terminated.

3. COMPENSATION. Client agrees to pay Service Provider a total contract value 
   of $2,500,000, payable on Net 30 days from invoice date terms.

4. GOVERNING LAW. This Agreement shall be governed by the Laws of the 
   United Arab Emirates. Any disputes shall be subject to the jurisdiction 
   of the courts of the State of New York, USA.

5. CONFIDENTIALITY. Both parties agree to maintain strict confidentiality 
   of all proprietary information exchanged under this Agreement.

6. ARBITRATION. Any disputes arising under this Agreement shall be resolved 
   through binding arbitration under the ICC Rules.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date 
first written above.

GlobalTech LLC                    Meridian Capital Ltd
By: John R. Mitchell              By: Priya Sharma
Title: Chief Executive Officer    Title: Managing Director`;

export const ENTITY_CONFIG = {
    party_names: { label: "Party Names", color: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: "Users" },
    effective_date: { label: "Effective Date", color: "bg-purple-500/20 text-purple-400 border-purple-500/30", icon: "Calendar" },
    termination_date: { label: "Termination Date", color: "bg-purple-500/20 text-purple-400 border-purple-500/30", icon: "CalendarOff" },
    contract_value: { label: "Total Contract Value", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", icon: "DollarSign" },
    jurisdiction: { label: "Jurisdiction", color: "bg-amber-500/20 text-amber-400 border-amber-500/30", icon: "MapPin" },
    governing_law: { label: "Governing Law", color: "bg-amber-500/20 text-amber-400 border-amber-500/30", icon: "Gavel" },
    payment_terms: { label: "Payment Terms", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", icon: "CreditCard" },
    confidentiality_clause: { label: "Confidentiality Clause", color: "bg-amber-500/20 text-amber-400 border-amber-500/30", icon: "ShieldCheck", isBoolean: true },
    arbitration_clause: { label: "Arbitration Clause", color: "bg-amber-500/20 text-amber-400 border-amber-500/30", icon: "Scale", isBoolean: true },
    signatory_names: { label: "Signatory Names", color: "bg-rose-500/20 text-rose-400 border-rose-500/30", icon: "PenTool" }
};

export const LOADING_STEPS = [
    "Scanning document...",
    "Running OCR pipeline...",
    "Extracting named entities...",
    "Validating results..."
];
