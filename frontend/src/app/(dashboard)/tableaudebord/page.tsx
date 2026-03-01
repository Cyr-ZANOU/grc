"use client";

import { MoreHorizontal, Shield, Activity, AlertCircle, FileCheck, ChevronDown } from "lucide-react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const dataTrend = [
    { name: 'Oct 2019', in: 1200, out: 2800 },
    { name: 'Nov 2019', in: 1800, out: 3000 },
    { name: 'Dec 2019', in: 800, out: 4200 },
    { name: 'Jan 2020', in: 1000, out: 2600 },
    { name: 'Feb 2020', in: 1400, out: 2800 },
    { name: 'Mar 2020', in: 900, out: 3600 },
];

const dataGender = [
    { name: 'Male', value: 300 },
    { name: 'Female', value: 700 },
];
const COLORS = ['#6b25f3', '#ff8b46'];

const dataAdmitted = [
    { name: '07 am', uv: 20 },
    { name: '08 am', uv: 113, point: true },
    { name: '09 am', uv: 50 },
    { name: '10 am', uv: 100 },
    { name: '11 am', uv: 90 },
    { name: '12 pm', uv: 105 },
];

const dataCardio = [
    { name: '14', pv: 2400 },
    { name: '15', pv: 1398 },
    { name: '16', pv: 9800 },
    { name: '17', pv: 3908 },
    { name: '18', pv: 4800, point: true },
    { name: '19', pv: 3800 },
];

const CustomPointAdmitted = (props: any) => {
    const { cx, cy, payload } = props;
    if (!payload.point) return null;
    return (
        <g>
            <circle cx={cx} cy={cy} r={4} fill="#ff8b46" stroke="#fff" strokeWidth={2} />
            <rect x={cx - 15} y={cy - 25} width={30} height={16} rx={4} fill="#1c1c1c" />
            <text x={cx} y={cy - 14} fill="#fff" textAnchor="middle" fontSize={10} fontWeight="bold">{payload.uv}</text>
        </g>
    );
};

const CustomPointCardio = (props: any) => {
    const { cx, cy, payload } = props;
    if (!payload.point) return null;
    return (
        <g>
            <circle cx={cx} cy={cy} r={4} fill="#fff" stroke="#6b25f3" strokeWidth={2} />
            <text x={cx} y={cy - 12} fill="#fff" textAnchor="middle" fontSize={11} fontWeight="bold">{payload.pv}</text>
        </g>
    );
};

export default function DashboardPage() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 animate-in fade-in slide-in-from-bottom-2 duration-500">

            {/* 4 Top Cards */}
            <div className="bg-white rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)] flex items-center relative min-h-[120px]">
                <div className="absolute top-5 right-5 text-slate-300 cursor-pointer hover:text-slate-500"><MoreHorizontal size={20} /></div>
                <div className="w-16 h-16 rounded-full bg-[#f6edff] flex items-center justify-center mr-5 shrink-0">
                    <Shield className="text-[#6b25f3]" size={24} />
                </div>
                <div>
                    <h2 className="text-[1.7rem] leading-none font-extrabold text-slate-800 tracking-tight">3,256</h2>
                    <p className="text-[13px] font-semibold text-slate-400 mt-1">Actifs concernés</p>
                </div>
            </div>

            <div className="bg-white rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)] flex items-center relative min-h-[120px]">
                <div className="absolute top-5 right-5 text-slate-300 cursor-pointer hover:text-slate-500"><MoreHorizontal size={20} /></div>
                <div className="w-16 h-16 rounded-full bg-[#eaf4ff] flex items-center justify-center mr-5 shrink-0">
                    <Activity className="text-[#2b8aef]" size={24} />
                </div>
                <div>
                    <h2 className="text-[1.7rem] leading-none font-extrabold text-slate-800 tracking-tight">394</h2>
                    <p className="text-[13px] font-semibold text-slate-400 mt-1">Risques identifiés</p>
                </div>
            </div>

            <div className="bg-white rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)] flex items-center relative min-h-[120px]">
                <div className="absolute top-5 right-5 text-slate-300 cursor-pointer hover:text-slate-500"><MoreHorizontal size={20} /></div>
                <div className="w-16 h-16 rounded-full bg-[#fff0ea] flex items-center justify-center mr-5 shrink-0">
                    <FileCheck className="text-[#ff8b46]" size={24} />
                </div>
                <div>
                    <h2 className="text-[1.7rem] leading-none font-extrabold text-slate-800 tracking-tight">92 %</h2>
                    <p className="text-[13px] font-semibold text-slate-400 mt-1">Score Conformité</p>
                </div>
            </div>

            <div className="bg-white rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)] flex items-center relative min-h-[120px]">
                <div className="absolute top-5 right-5 text-slate-300 cursor-pointer hover:text-slate-500"><MoreHorizontal size={20} /></div>
                <div className="w-16 h-16 rounded-full bg-[#ffeef2] flex items-center justify-center mr-5 shrink-0">
                    <AlertCircle className="text-[#f75e7a]" size={24} />
                </div>
                <div>
                    <h2 className="text-[1.7rem] leading-none font-extrabold text-slate-800 tracking-tight">38</h2>
                    <p className="text-[13px] font-semibold text-slate-400 mt-1">Campagnes actives</p>
                </div>
            </div>

            {/* Main Charts Row */}
            <div className="md:col-span-3 bg-white rounded-[1.25rem] pt-8 px-8 pb-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
                <div className="flex justify-between items-center mb-10">
                    <h3 className="font-ex font-bold text-lg text-slate-800 tracking-tight">Risques vs. Conformité Trend</h3>
                    <div className="flex items-center text-[13px] font-medium text-slate-400">
                        Show <span className="text-slate-700 font-bold mx-1">by months</span> <ChevronDown size={14} className="ml-0.5 cursor-pointer" />
                    </div>
                </div>
                <div className="flex ml-0">
                    <div className="h-[260px] flex-[1.2]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dataTrend} margin={{ top: 0, right: 30, left: -20, bottom: 0 }} barSize={10} barGap={6}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#a0aab8', fontSize: 12, fontWeight: 600 }} dy={15} />
                                <Tooltip cursor={{ fill: '#f8f9fa' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="in" fill="#3ee0c0" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="out" fill="#6b25f3" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="w-64 ml-8 flex flex-col items-center justify-center relative translate-y-[-10px]">
                        <div className="relative w-40 h-40">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={[{ value: 28 }, { value: 72 }]} innerRadius={55} outerRadius={70} dataKey="value" stroke="none" startAngle={90} endAngle={-270}>
                                        <Cell fill="#3ee0c0" />
                                        <Cell fill="#6b25f3" />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Shield size={22} className="text-slate-300" />
                            </div>
                            <div className="absolute -top-1 -left-1 bg-[#1c1c1c] text-white text-xs font-bold px-3 py-1.5 rounded-lg w-fit shadow-md">28%</div>
                        </div>
                        <div className="flex gap-6 text-[13px] font-bold mt-10">
                            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#6b25f3]" /> Risques</div>
                            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-[#3ee0c0]" /> Conformité</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="md:col-span-1 bg-white rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)] flex flex-col items-center min-h-[380px]">
                <h3 className="font-bold text-[17px] text-slate-800 w-full text-left mb-4 tracking-tight">Risques par Gravité</h3>
                <div className="relative w-44 h-44 mt-6">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={dataGender} innerRadius={60} outerRadius={70} dataKey="value" stroke="none" startAngle={90} endAngle={-270}>
                                {dataGender.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex gap-6 mt-12 w-full justify-center text-[13px] font-bold text-slate-600">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#ff8b46]" /> Majeur</div>
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#6b25f3]" /> Critique</div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="md:col-span-2 bg-white rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-[17px] text-slate-800 tracking-tight">Nouvelles détections</h3>
                    <div className="flex items-center text-[13px] font-medium text-slate-700 font-bold">
                        <span className="mx-1">Today</span> <ChevronDown size={14} className="ml-1 cursor-pointer text-slate-400" />
                    </div>
                </div>
                <div className="h-44 mt-8">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={dataAdmitted} margin={{ top: 10, right: 0, left: -35, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ff8b46" stopOpacity={0.08} />
                                    <stop offset="95%" stopColor="#ff8b46" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" axisLine={{ stroke: '#f1f5f9' }} tickLine={false} tick={{ fill: '#a0aab8', fontSize: 11, fontWeight: 600 }} dy={10} />
                            <Area type="monotone" dataKey="uv" stroke="#ff8b46" strokeWidth={2.5} fillOpacity={1} fill="url(#colorUv)" dot={<CustomPointAdmitted />} activeDot={{ r: 0 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="md:col-span-1 bg-white rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)] overflow-hidden">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-[17px] text-slate-800 tracking-tight">Vulnérabilités Par Type</h3>
                    <ChevronDown size={16} className="text-slate-400 cursor-pointer" />
                </div>

                <div className="flex justify-between text-[11px] font-bold text-slate-400 border-b border-slate-100 pb-3 mb-6 tracking-wide">
                    <span className="flex items-center gap-2"><div className="w-5" /> DIVISION</span>
                    <span>PT.</span>
                </div>

                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="text-slate-400"><Shield size={16} /></div>
                            <span className="font-bold text-[13px] text-slate-600">Infrastructure</span>
                        </div>
                        <span className="font-extrabold text-[13px] text-slate-800">247</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="text-slate-400"><Activity size={16} /></div>
                            <span className="font-bold text-[13px] text-slate-600">Applicatif</span>
                        </div>
                        <span className="font-extrabold text-[13px] text-slate-800">164</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="text-slate-400"><FileCheck size={16} /></div>
                            <span className="font-bold text-[13px] text-slate-600">Réseau</span>
                        </div>
                        <span className="font-extrabold text-[13px] text-slate-800">86</span>
                    </div>
                </div>
            </div>

            <div className="md:col-span-1 rounded-[1.25rem] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.02)] overflow-hidden relative bg-gradient-to-br from-[#6b25f3] to-[#5118cd] text-white">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[40px] translate-x-10 -translate-y-10" />

                <div className="relative z-10">
                    <h3 className="text-3xl font-extrabold tracking-tight">3,240</h3>
                    <p className="text-[13px] font-medium text-white/80 mt-1.5 mb-8">Évaluations ce mois-ci</p>
                </div>

                <div className="h-[120px] absolute bottom-2 left-0 right-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={dataCardio}>
                            <XAxis dataKey="name" hide />
                            <Area type="monotone" dataKey="pv" stroke="rgba(255,255,255,0.8)" strokeWidth={1.5} fill="none" dot={<CustomPointCardio />} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                {/* Fake X-axis labels to match mockup style */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between text-[10px] font-semibold text-white/70">
                    <span>14</span>
                    <span>15</span>
                    <span>16</span>
                    <span>17</span>
                    <span className="text-white font-bold">18</span>
                    <span>19</span>
                </div>
            </div>

        </div>
    );
}
