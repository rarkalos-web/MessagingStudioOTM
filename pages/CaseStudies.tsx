import React from 'react';
import MainHeader from '../components/Header';

const CaseStudiesPage: React.FC = () => {
    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
            <MainHeader />
            <main className="flex-1 flex flex-col items-center py-10 px-4 md:px-10 lg:px-40">
                <div className="layout-content-container flex flex-col max-w-[1024px] w-full">
                    <div className="mb-12">
                        <div className="rounded-2xl bg-surface-dark border border-border-dark p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
                            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
                            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
                            <div className="relative z-10 flex flex-col gap-6 items-center">
                                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary border border-primary/20">
                                    <span className="material-symbols-outlined text-sm">auto_awesome</span> Success Stories
                                </span>
                                <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em] max-w-3xl">
                                    Real Results with RCS
                                </h1>
                                <p className="text-text-secondary text-lg font-normal leading-relaxed max-w-2xl">
                                    Discover how leading brands like Netflix, United Airlines, and KORRES are using MessagingStudio to drive 30%+ higher engagement and real ROI through rich conversational experiences.
                                </p>
                                <div className="flex gap-3 pt-2">
                                    <button className="flex cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-primary/90 text-white text-base font-bold transition-all">
                                        Start Your Campaign
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex flex-col gap-10">
                        {/* Netflix Case Study */}
                        <div className="@container">
                            <div className="flex flex-col md:flex-row items-stretch overflow-hidden rounded-2xl bg-surface-dark shadow-2xl border border-transparent group hover:border-primary/50 transition-colors duration-300">
                                <div className="relative w-full md:w-5/12 bg-black/40 flex items-center justify-center p-8 overflow-hidden min-h-[320px]">
                                    <div className="absolute inset-0 bg-cover bg-center opacity-40 blur-sm scale-110 group-hover:scale-105 transition-transform duration-700" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA-J0ol9NyABhcfv-TtcSM-RDUv2V8jinwBhCSwg7iMZqsIU2xMbCaMo9vL98ag63sh6qBxbTY4F7reoJcnFux-B6kj8xATRuKcW1E7LPdG3-LUAHrJDGmORzc7pWWKI58zbDFcR7nzNhh0KLhLSuoYaJTvtjWHGrXa3N6CeFRGzEoNxzmTJy56XE_nhBqRnBKgXkZb_4nRWXy1Ce1fXf83_G2QR8Uim6cEc1WqRi1N7NWqs73VMVHuOzU1BgvEvzH9qbfJe0WJTNE')"}}></div>
                                    <div className="relative z-10 w-[180px] shadow-2xl rounded-[24px] border-[6px] border-surface-dark bg-[#111] overflow-hidden rotate-[-3deg] group-hover:rotate-0 transition-transform duration-500">
                                        <div className="aspect-[9/19] w-full bg-cover bg-top" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCthbTIkPtRWOBlczhCG6_Rw4HoKyHIFo9k--vmv6WM_qeVfJEOJfgGdZB_g5l6KQUnAewZroXhXwSn2yf6XYDJvnZp8sAMAivD311LLGD6USxIKr2yb0ote9JVF29H3yaeyUsDhoFW9PiLthmYAjVi-O_UXo2TZ3EOG4jbFKwM8_MBjSq91dSODUmF32umzGaxptRl76bcDIlnwCJ-fXOzZV1mzopkbKc63Wwamqep4S1v8SWpSTRVeAegri5KAD1mbtywy1jEob8')"}}></div>
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col justify-center p-8 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <p className="text-text-secondary text-xs font-bold tracking-widest uppercase">Entertainment</p>
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-white text-3xl font-bold tracking-tight">NETFLIX</h3>
                                        </div>
                                    </div>
                                    <div className="h-px w-12 bg-primary/50"></div>
                                    <p className="text-gray-300 text-lg leading-relaxed">
                                        Netflix increases viewer retention with interactive release reminders sent directly to users' phones. Rich cards allow users to watch trailers and set reminders with a single tap.
                                    </p>
                                    <div className="flex items-center justify-between mt-auto pt-4">
                                        <div className="flex flex-col">
                                            <span className="text-2xl font-bold text-white">25%</span>
                                            <span className="text-sm text-text-secondary">Higher Retention</span>
                                        </div>
                                        <button className="group/btn flex items-center gap-2 text-white font-semibold hover:text-primary transition-colors">
                                            Read Full Story
                                            <span className="material-symbols-outlined text-lg group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* United Case Study */}
                        <div className="@container">
                            <div className="flex flex-col md:flex-row-reverse items-stretch overflow-hidden rounded-2xl bg-surface-dark shadow-2xl border border-transparent group hover:border-primary/50 transition-colors duration-300">
                                <div className="relative w-full md:w-5/12 bg-black/40 flex items-center justify-center p-8 overflow-hidden min-h-[320px]">
                                    <div className="absolute inset-0 bg-cover bg-center opacity-40 blur-sm scale-110 group-hover:scale-105 transition-transform duration-700" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB0cclcNgBsuV_cIZWZPhRKN1u0IfO2pQi-mevACI9V3FYD9bJOwVsKQiKDGccN5rnX7F94WgQyUdFWHal8mGWjTmElR_N_syWE5ipORJAhakYymH2GWa-zkneKSa1NpOYh6x9hdMcPgICOeRNzvZNpWat2wjyIsS0z1SIoy5UTKtQwy9Xe66QVXpzgkpkw4VHFb3uHp01UsxO9JR3-X6y_Ss74ysLVaX2XnIzGLXAfzjsh6WSF-sBIm3thCLQZf4z4OpyT5M6-vmY')"}}></div>
                                    <div className="relative z-10 w-[180px] shadow-2xl rounded-[24px] border-[6px] border-surface-dark bg-[#111] overflow-hidden rotate-[3deg] group-hover:rotate-0 transition-transform duration-500">
                                        <div className="aspect-[9/19] w-full bg-cover bg-top" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB26Y9aoSjcAL11mxWijXpTyguAxXKwbbl81K99Ffcg--abWQPjOPUBb6qR4tqfWozgxRmaocjGjn16026W9fUbt-WLPUOgqUet_FV1xTOUI_k6KDst7wVisZrSikC1_XUfPNs7xPTcm6hLTW7eDQhkE3DpguB3nZTM9z_ZqtOevxhSGX3DqqvDjGsAqRbu7HMbpHqD00ZCXPzgabzSNeOAduqaMC7isCDOF-iDqSY1llHb1G5XmHvNsmWQnPCFFZkYp5mvrRNCM8A')"}}></div>
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col justify-center p-8 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <p className="text-text-secondary text-xs font-bold tracking-widest uppercase">Travel</p>
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-white text-3xl font-bold tracking-tight">United Airlines</h3>
                                        </div>
                                    </div>
                                    <div className="h-px w-12 bg-primary/50"></div>
                                    <p className="text-gray-300 text-lg leading-relaxed">
                                        United streamlines the travel experience with real-time, rich flight updates and boarding passes. Passengers can check baggage status and upgrade seats without leaving their messaging app.
                                    </p>
                                    <div className="flex items-center justify-between mt-auto pt-4">
                                        <div className="flex flex-col">
                                            <span className="text-2xl font-bold text-white">40%</span>
                                            <span className="text-sm text-text-secondary">Fewer Support Calls</span>
                                        </div>
                                        <button className="group/btn flex items-center gap-2 text-white font-semibold hover:text-primary transition-colors">
                                            Read Full Story
                                            <span className="material-symbols-outlined text-lg group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-24 mb-10 text-center">
                        <div className="rounded-2xl bg-primary p-12 md:p-16 relative overflow-hidden shadow-xl">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop')] bg-cover opacity-10 mix-blend-overlay"></div>
                            <div className="relative z-10 flex flex-col items-center gap-6">
                                <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight">Ready to write your success story?</h2>
                                <p className="text-white/80 text-lg max-w-xl">Join hundreds of brands using MessagingStudio to revolutionize their customer communication.</p>
                                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                                    <button className="h-12 px-8 rounded-lg bg-white text-primary font-bold hover:bg-gray-100 transition-colors shadow-lg">
                                        Get Started Free
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
            <footer className="border-t border-gray-200 bg-white py-12 px-10">
                <div className="flex justify-center">
                    <p className="text-slate-500 text-sm">© 2024 MessagingStudio. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default CaseStudiesPage;