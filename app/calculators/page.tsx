'use client';

import { useState, useEffect } from 'react';
import { PART_DATABASE, SMD_CODE_DATABASE } from '@/data/parts';

export default function CalculatorsPage() {
    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold font-outfit text-white mb-4">
                    Electronic <span className="neon-text-cyan">Lab Tools</span>
                </h1>
                <p className="text-zinc-400 max-w-2xl mx-auto">
                    Professional tools for identifying components, calculating values, and designing circuits.
                </p>
            </header>

            {/* Section 1: Identification Tools */}
            <section className="mb-16">
                <div className="flex items-center gap-3 mb-8">
                    <div className="h-px flex-1 bg-zinc-800"></div>
                    <h2 className="text-xl font-bold font-outfit text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                        <span className="text-neon-cyan">01.</span> Identification Tools
                    </h2>
                    <div className="h-px flex-1 bg-zinc-800"></div>
                </div>
                <div className="grid lg:grid-cols-2 gap-8">
                    <ComponentFinder />
                    <SmdMarkingDecoder />
                </div>
            </section>

            {/* Section 2: Calculation & Analysis */}
            <section>
                <div className="flex items-center gap-3 mb-8">
                    <div className="h-px flex-1 bg-zinc-800"></div>
                    <h2 className="text-xl font-bold font-outfit text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                        <span className="text-neon-pink">02.</span> Calculators & Analysis
                    </h2>
                    <div className="h-px flex-1 bg-zinc-800"></div>
                </div>
                <div className="grid lg:grid-cols-2 gap-8">
                    <ResistorColorCodeTool />
                    <SmdResistorTool />
                    <SmdCapacitorTool />
                    <OhmsLawCalculator />
                    <LedResistorCalculator />
                    <VoltageDividerCalculator />
                    <SeriesParallelCalculator />

                    {/* Pull-up / Pull-down Info - Full Width */}
                    <div className="lg:col-span-2">
                        <PullUpDownTool />
                    </div>
                </div>
            </section>
        </div>
    );
}

// --- COMPONENT FINDER TOOL (Full Part Numbers) ---
function ComponentFinder() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<typeof PART_DATABASE[string] | null>(null);

    useEffect(() => {
        const q = query.trim().toUpperCase();
        if (!q) { setResult(null); return; }

        // 1. Check exact match in PART_DATABASE
        const basePart = Object.keys(PART_DATABASE).find(k => q.startsWith(k));
        setResult(basePart ? PART_DATABASE[basePart] : null);
    }, [query]);

    const isMarking = query.trim().toUpperCase() in SMD_CODE_DATABASE;

    return (
        <CalculatorCard title="Component Finder" color="cyan" icon="🔍">
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search Part Number (e.g. BC547, AMS1117)"
                    className={`w-full bg-zinc-950 border ${isMarking ? 'border-neon-orange animate-pulse' : 'border-zinc-800'} rounded-xl px-5 py-3 text-white focus:border-neon-cyan focus:outline-none transition-all placeholder:text-zinc-600 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]`}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {isMarking && (
                    <div className="mt-2 text-[10px] text-neon-orange font-bold animate-in fade-in">
                        💡 Tip: This looks like an SMD Marking. Try the "Marking Decoder" box!
                    </div>
                )}
            </div>
            {result ? (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                    <div className="p-3 rounded-xl bg-neon-cyan/5 border border-neon-cyan/20">
                        <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Type</div>
                        <div className="text-neon-cyan font-bold leading-tight">{result.type}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                            <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Pinout</div>
                            <div className="text-white font-mono text-xs">{result.pins}</div>
                        </div>
                        <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                            <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Category</div>
                            <div className="text-zinc-400 text-xs">{result.category}</div>
                        </div>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                        <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Specifications</div>
                        <div className="text-zinc-400 text-xs leading-relaxed">{result.specs}</div>
                    </div>
                </div>
            ) : query.trim() !== '' && (
                <div className="text-center py-4 text-zinc-600 italic text-xs">Part not found in local library.</div>
            )}
        </CalculatorCard>
    );
}

// --- SMD MARKING DECODER (Short Codes) ---
function SmdMarkingDecoder() {
    const [marking, setMarking] = useState('');
    const [result, setResult] = useState<typeof SMD_CODE_DATABASE[string] | null>(null);

    useEffect(() => {
        const m = marking.trim().toUpperCase();
        setResult(m ? SMD_CODE_DATABASE[m] || null : null);
    }, [marking]);

    const isFullPart = Object.keys(PART_DATABASE).some(k => marking.trim().toUpperCase().startsWith(k));

    return (
        <CalculatorCard title="SMD Marking Decoder" color="orange" icon="🆔">
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Enter SMD Code (e.g. A7, Y1, M7)"
                    className={`w-full bg-zinc-950 border ${isFullPart ? 'border-neon-cyan animate-pulse' : 'border-zinc-800'} rounded-xl px-5 py-3 text-white focus:border-neon-orange focus:outline-none transition-all placeholder:text-zinc-600 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]`}
                    value={marking}
                    onChange={(e) => setMarking(e.target.value)}
                />
                {isFullPart && (
                    <div className="mt-2 text-[10px] text-neon-cyan font-bold animate-in fade-in">
                        💡 Tip: This looks like a Full Part Number. Try the "Component Finder" box!
                    </div>
                )}
            </div>
            {result ? (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
                    <div className="p-3 rounded-xl bg-neon-orange/5 border border-neon-orange/20">
                        <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Likely Device</div>
                        <div className="text-neon-orange font-bold text-lg">{result.partNumber}</div>
                        <div className="text-zinc-300 text-xs mt-1">{result.type}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
                        <div className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Details / Package</div>
                        <div className="text-zinc-400 text-xs leading-relaxed">{result.specs}</div>
                    </div>
                </div>
            ) : marking.trim() !== '' && (
                <div className="text-center py-4 text-zinc-600 italic text-xs">Marking code not recognized.</div>
            )}
        </CalculatorCard>
    );
}

// --- SMD RESISTOR TOOL ---
function SmdResistorTool() {
    const [code, setCode] = useState('102');
    const [result, setResult] = useState('');

    useEffect(() => {
        const c = code.trim().toUpperCase();
        if (!c) { setResult('---'); return; }

        if (/^\d{3}$/.test(c)) {
            const val = parseInt(c.substring(0, 2)) * Math.pow(10, parseInt(c[2]));
            setResult(formatOhms(val));
        }
        else if (/^\d{4}$/.test(c)) {
            const val = parseInt(c.substring(0, 3)) * Math.pow(10, parseInt(c[3]));
            setResult(formatOhms(val));
        }
        else if (/^\d*R\d*$/.test(c)) {
            const val = parseFloat(c.replace('R', '.'));
            setResult(formatOhms(val));
        }
        else if (/^\d*K\d*$/.test(c)) {
            const val = parseFloat(c.replace('K', '.')) * 1000;
            setResult(formatOhms(val));
        }
        else { setResult('Invalid Code'); }
    }, [code]);

    const formatOhms = (val: number) => {
        if (val >= 1000000) return (val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 2) + ' MΩ';
        if (val >= 1000) return (val / 1000).toFixed(val % 1000 === 0 ? 0 : 2) + ' KΩ';
        return val.toFixed(val % 1 === 0 ? 0 : 2) + ' Ω';
    };

    return (
        <CalculatorCard title="SMD Resistor" color="purple" icon="🏷️">
            <div className="space-y-4">
                <Input label="Enter R-Code (e.g. 102, 4R7)" value={code} onChange={setCode} unit="Marks" />
                <div className="p-4 rounded-xl bg-neon-purple/5 border border-neon-purple/20 flex flex-col items-center">
                    <span className="text-zinc-500 text-[10px] mb-1 uppercase font-bold tracking-widest">Resistance</span>
                    <span className="text-3xl font-bold text-neon-purple">{result}</span>
                </div>
            </div>
        </CalculatorCard>
    );
}

// --- SMD CAPACITOR TOOL ---
function SmdCapacitorTool() {
    const [code, setCode] = useState('100 6V');
    const [result, setResult] = useState<{ val: string, voltage: string } | null>(null);

    useEffect(() => {
        const c = code.trim().toUpperCase();
        if (!c) { setResult(null); return; }

        // Case 1: Electrolytic style "100 6V"
        const electrolyticMatch = c.match(/^(\d+)\s*(\d*\.?\d*)V$/);
        if (electrolyticMatch) {
            setResult({ val: `${electrolyticMatch[1]} µF`, voltage: `${electrolyticMatch[2]}V` });
            return;
        }

        // Case 2: Ceramic style "104"
        if (/^\d{3}$/.test(c)) {
            const base = parseInt(c.substring(0, 2));
            const multiplier = Math.pow(10, parseInt(c[2]));
            const pf = base * multiplier;
            let display = '';
            if (pf >= 1000000) display = (pf / 1000000).toFixed(2) + ' µF';
            else if (pf >= 1000) display = (pf / 1000).toFixed(2) + ' nF';
            else display = pf + ' pF';
            setResult({ val: display, voltage: 'Unknown' });
            return;
        }

        setResult(null);
    }, [code]);

    return (
        <CalculatorCard title="SMD Capacitor" color="orange" icon="🔋">
            <div className="space-y-4">
                <Input label="Enter C-Code (e.g. 104, 100 6V)" value={code} onChange={setCode} unit="Marks" />
                <div className="p-4 rounded-xl bg-neon-orange/5 border border-neon-orange/20 flex flex-col items-center">
                    <span className="text-zinc-500 text-[10px] mb-1 uppercase font-bold tracking-widest">Capacitance</span>
                    <span className="text-3xl font-bold text-neon-orange">{result?.val || '---'}</span>
                    <span className="text-zinc-500 text-[10px] mt-2 italic">Voltage: {result?.voltage || 'N/A'}</span>
                </div>
            </div>
        </CalculatorCard>
    );
}

// --- RESISTOR COLOR CODE TOOL ---
const COLORS = [
    { name: 'Black', hex: '#000000', val: 0, mult: 1, tol: null },
    { name: 'Brown', hex: '#8B4513', val: 1, mult: 10, tol: 1 },
    { name: 'Red', hex: '#FF0000', val: 2, mult: 100, tol: 2 },
    { name: 'Orange', hex: '#FFA500', val: 3, mult: 1000, tol: null },
    { name: 'Yellow', hex: '#FFFF00', val: 4, mult: 10000, tol: null },
    { name: 'Green', hex: '#008000', val: 5, mult: 100000, tol: 0.5 },
    { name: 'Blue', hex: '#0000FF', val: 6, mult: 1000000, tol: 0.25 },
    { name: 'Violet', hex: '#EE82EE', val: 7, mult: 10000000, tol: 0.1 },
    { name: 'Grey', hex: '#808080', val: 8, mult: 100000000, tol: 0.05 },
    { name: 'White', hex: '#FFFFFF', val: 9, mult: 1000000000, tol: null },
    { name: 'Gold', hex: '#FFD700', val: null, mult: 0.1, tol: 5 },
    { name: 'Silver', hex: '#C0C0C0', val: null, mult: 0.01, tol: 10 },
];

function ResistorColorCodeTool() {
    const [bands, setBands] = useState(4);
    const [selected, setSelected] = useState([1, 0, 2, 10]);

    useEffect(() => {
        if (bands === 5 && selected.length === 4) setSelected([1, 0, 0, 2, 10]);
        else if (bands === 4 && selected.length === 5) setSelected([1, 0, 2, 10]);
    }, [bands]);

    const calculate = () => {
        let value = 0;
        if (bands === 4) value = (COLORS[selected[0]].val! * 10 + COLORS[selected[1]].val!) * COLORS[selected[2]].mult;
        else value = (COLORS[selected[0]].val! * 100 + COLORS[selected[1]].val! * 10 + COLORS[selected[2]].val!) * COLORS[selected[3]].mult;
        const tolerance = COLORS[selected[selected.length - 1]].tol;
        let unit = 'Ω'; let displayVal = value;
        if (value >= 1000000) { displayVal = value / 1000000; unit = 'MΩ'; }
        else if (value >= 1000) { displayVal = value / 1000; unit = 'KΩ'; }
        return { val: displayVal.toFixed(displayVal % 1 === 0 ? 0 : 2), unit, tol: tolerance };
    };

    const { val, unit, tol } = calculate();

    return (
        <CalculatorCard title="Color Code R" color="pink" icon="🎨" className="lg:col-span-2">
            <div className="flex gap-4 mb-6 justify-center">
                <button onClick={() => setBands(4)} className={`px-4 py-1 rounded-full text-[10px] font-bold ${bands === 4 ? 'bg-neon-pink/20 border border-neon-pink text-neon-pink' : 'bg-zinc-900 text-zinc-600'}`}>4 BANDS</button>
                <button onClick={() => setBands(5)} className={`px-4 py-1 rounded-full text-[10px] font-bold ${bands === 5 ? 'bg-neon-pink/20 border border-neon-pink text-neon-pink' : 'bg-zinc-900 text-zinc-600'}`}>5 BANDS</button>
            </div>
            <div className="flex justify-center items-center gap-1 mb-6 h-10 bg-zinc-900/50 rounded-xl relative">
                <div className="absolute h-6 w-32 bg-zinc-800 rounded-lg -z-10 shadow-lg"></div>
                {selected.map((s, i) => (
                    <div key={i} className="w-3 h-8 shadow-md transition-all duration-300" style={{ backgroundColor: COLORS[s].hex, marginLeft: i === selected.length - 1 ? 'auto' : '0', marginRight: i === selected.length - 1 ? '0.5rem' : '0' }}></div>
                ))}
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 mb-4">
                {selected.map((s, i) => (
                    <select key={i} value={s} onChange={(e) => { const n = [...selected]; n[i] = parseInt(e.target.value); setSelected(n); }} className="bg-zinc-950 border border-zinc-900 text-[10px] text-white p-1.5 rounded outline-none focus:border-neon-pink">
                        {COLORS.map((c, idx) => {
                            if (i < selected.length - 2 && c.val === null) return null;
                            if (i === selected.length - 1 && c.tol === null) return null;
                            return <option key={idx} value={idx}>{c.name}</option>;
                        })}
                    </select>
                ))}
            </div>
            <div className="text-center font-bold text-neon-pink text-2xl">{val} {unit} <span className="text-sm text-zinc-500">±{tol}%</span></div>
        </CalculatorCard>
    );
}

// --- ESSENTIAL CALCULATORS ---
function OhmsLawCalculator() {
    const [v, setV] = useState(''); const [i, setI] = useState('');
    const [r, setR] = useState(''); const [p, setP] = useState('');
    const calculate = () => {
        const valV = parseFloat(v); const valI = parseFloat(i); const valR = parseFloat(r);
        if (!isNaN(valI) && !isNaN(valR)) { setV((valI * valR).toFixed(2)); setP((valI * valI * valR).toFixed(2)); }
        else if (!isNaN(valV) && !isNaN(valR) && valR !== 0) { setI((valV / valR).toFixed(3)); setP((valV * valV / valR).toFixed(2)); }
        else if (!isNaN(valV) && !isNaN(valI)) { setR((valV / valI).toFixed(2)); setP((valV * valI).toFixed(2)); }
    };
    return (
        <CalculatorCard title="Ohm's Law" color="cyan" icon="⚡">
            <div className="grid grid-cols-2 gap-3 mb-4">
                <Input label="V (Volts)" value={v} onChange={setV} />
                <Input label="I (Amps)" value={i} onChange={setI} />
                <Input label="R (Ohms)" value={r} onChange={setR} />
                <Input label="P (Watts)" value={p} onChange={setP} />
            </div>
            <button onClick={calculate} className="w-full py-2 bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan rounded-lg text-xs font-bold hover:bg-neon-cyan/20 transition-all">Calculate</button>
        </CalculatorCard>
    );
}

function LedResistorCalculator() {
    const [vSupply, setVSupply] = useState('5');
    const [vLed, setVLed] = useState('2.0');
    const [iLed, setILed] = useState('20');
    const [result, setResult] = useState<number | null>(null);
    const calculate = () => {
        const vs = parseFloat(vSupply); const vl = parseFloat(vLed); const il = parseFloat(iLed) / 1000;
        if (vs > vl && il > 0) setResult(Math.ceil((vs - vl) / il));
    };
    return (
        <CalculatorCard title="LED Resistor" color="pink" icon="💡">
            <div className="grid grid-cols-2 gap-3 mb-4">
                <Input label="Supply V" value={vSupply} onChange={setVSupply} className="col-span-2" />
                <Input label="LED V" value={vLed} onChange={setVLed} />
                <Input label="LED mA" value={iLed} onChange={setILed} />
            </div>
            <button onClick={calculate} className="w-full py-2 bg-neon-pink/10 border border-neon-pink/30 text-neon-pink rounded-lg text-xs font-bold hover:bg-neon-pink/20 transition-all">Calculate</button>
            {result && <div className="mt-4 text-center font-bold text-neon-pink text-xl">{result} Ω</div>}
        </CalculatorCard>
    );
}

function VoltageDividerCalculator() {
    const [vin, setVin] = useState('5'); const [r1, setR1] = useState('1000'); const [r2, setR2] = useState('1000');
    const [vout, setVout] = useState('2.50');
    useEffect(() => {
        const v = parseFloat(vin); const res1 = parseFloat(r1); const res2 = parseFloat(r2);
        if (!isNaN(v) && !isNaN(res1) && !isNaN(res2) && (res1 + res2) !== 0) setVout((v * (res2 / (res1 + res2))).toFixed(2));
    }, [vin, r1, r2]);
    return (
        <CalculatorCard title="Voltage Divider" color="purple" icon="🔽">
            <div className="grid grid-cols-2 gap-3">
                <Input label="Vin" value={vin} onChange={setVin} className="col-span-2" />
                <Input label="R1" value={r1} onChange={setR1} />
                <Input label="R2" value={r2} onChange={setR2} />
            </div>
            <div className="mt-4 text-right text-neon-purple font-bold text-xl">{vout} V</div>
        </CalculatorCard>
    );
}

function SeriesParallelCalculator() {
    const [mode, setMode] = useState<'series' | 'parallel'>('series');
    const [resistors, setResistors] = useState(['100', '100']);
    const add = () => setResistors([...resistors, '100']);
    const calculate = () => {
        const values = resistors.map(r => parseFloat(r)).filter(r => !isNaN(r));
        if (values.length === 0) return 0;
        if (mode === 'series') return values.reduce((a, b) => a + b, 0);
        const invSum = values.reduce((a, b) => a + (b !== 0 ? 1 / b : 0), 0);
        return invSum !== 0 ? 1 / invSum : 0;
    };
    return (
        <CalculatorCard title="Network R" color="green" icon="🔗">
            <div className="flex gap-2 mb-3">
                <button onClick={() => setMode('series')} className={`flex-1 py-1 text-[10px] font-bold rounded ${mode === 'series' ? 'bg-neon-green/20 border border-neon-green text-neon-green' : 'bg-zinc-900 text-zinc-600'}`}>SERIES</button>
                <button onClick={() => setMode('parallel')} className={`flex-1 py-1 text-[10px] font-bold rounded ${mode === 'parallel' ? 'bg-neon-green/20 border border-neon-green text-neon-green' : 'bg-zinc-900 text-zinc-600'}`}>PARALLEL</button>
            </div>
            <div className="space-y-2 mb-3">
                {resistors.map((r, i) => <Input key={i} label={`R${i + 1}`} value={r} onChange={(val) => { const n = [...resistors]; n[i] = val; setResistors(n); }} />)}
            </div>
            <div className="flex justify-between items-center font-bold text-neon-green">
                <button onClick={add} className="text-[10px] underline">+ Add</button>
                <span className="text-xl">{calculate().toFixed(2)} Ω</span>
            </div>
        </CalculatorCard>
    );
}

function PullUpDownTool() {
    return (
        <CalculatorCard title="Pull Info" color="orange" icon="🎚️">
            <div className="space-y-2 text-[10px]">
                <div className="p-2 bg-zinc-900 rounded border border-zinc-800"><b className="text-neon-orange">10kΩ Standard:</b> General input stability.</div>
                <div className="p-2 bg-zinc-900 rounded border border-zinc-800"><b className="text-neon-orange">1kΩ - 4.7kΩ:</b> High speed / I2C buses.</div>
                <p className="text-zinc-600 italic">Prevents "Floating" state on CMOS inputs.</p>
            </div>
        </CalculatorCard>
    );
}

// --- SHARED UI ---
function CalculatorCard({ title, color, icon, children, className = "" }: { title: string, color: string, icon: string, children: React.ReactNode, className?: string }) {
    const borderClass = `neon-border-${color}`;
    const textClass = `neon-text-${color}`;
    return (
        <div className={`p-6 rounded-2xl bg-black/40 border ${borderClass} relative overflow-hidden group ${className}`}>
            <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{icon}</span>
                <h2 className={`text-lg font-bold ${textClass}`}>{title}</h2>
            </div>
            {children}
        </div>
    );
}

function Input({ label, value, onChange, unit, className = "" }: { label: string, value: string, onChange: (val: string) => void, unit?: string, className?: string }) {
    return (
        <div className={`space-y-1 ${className}`}>
            <label className="text-[10px] font-bold text-zinc-600 uppercase ml-1">{label}</label>
            <div className="relative">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:border-zinc-500 outline-none transition-all shadow-[inset_0_0_5px_rgba(0,0,0,0.5)]"
                />
            </div>
        </div>
    );
}
