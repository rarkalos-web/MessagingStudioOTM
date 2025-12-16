import React from 'react';
import MainHeader from '../components/Header';

const HomePage: React.FC = () => {
    return (
        <div className="min-h-screen">
            <MainHeader />
            <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 space-y-32">
                <section className="grid lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-5 pt-12 lg:pt-20 space-y-8 fade-in-up">
                        <h1 className="text-5xl sm:text-6xl font-bold leading-[1.1] tracking-tight text-gray-900 dark:text-white">
                            Build & Launch RCS Campaigns <br/>
                            <span className="text-gray-500 dark:text-gray-400">in seconds</span>
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md leading-relaxed">
                            Request early access to the world's first drag-&-drop bot builder designed to ship interactive RBM campaigns at scale.
                        </p>
                        <div className="bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-gray-800 p-2 rounded-2xl flex flex-col sm:flex-row gap-2 max-w-lg shadow-sm">
                            <input className="flex-1 bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white placeholder-gray-400 px-4 py-3 outline-none" placeholder="rb@out-there-media.com" type="email"/>
                            <button className="bg-[#0f172a] text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 transition flex items-center justify-center gap-2 shadow-md">
                                Join waitlist
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 italic">
                            *Invite codes are being shared on a daily basis.
                        </p>
                    </div>
                    <div className="lg:col-span-7 fade-in-up delay-200">
                        <div className="relative w-full h-full min-h-[600px] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-[2.5rem] p-8 sm:p-12 flex flex-col items-center text-center bg-white/50 dark:bg-white/5 backdrop-blur-sm">
                            <div className="space-y-4 mb-8">
                                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Manage all your RCS Campaigns</h2>
                                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-sm mx-auto">
                                    Get a comprehensive overview of your RCS campaigns in one place and optimize your messaging strategy with ease.
                                </p>
                            </div>
                            <div className="relative w-full shadow-2xl rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-dark">
                                <img alt="Dashboard view of RCS campaigns list including Porsche, Netflix, and United Airlines" className="w-full h-auto object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl4xaSbwypo4tXqwIkqKWvMUU-v4oHbqzrnESpX2395hrQ40S_t8DjKPQSWtZ5j_cWGwfngdOwCHLrxBU5wK3TI67LmayFbh7wEyBhmDKs6nyRKcc3Yiw6ybfmVK61raQV-H2sEHYWsFfhAyPhmNVTAyq97vPztmr2UF4n9T1qzBfzFDNtmNFeJfDYLbS1YL0z8og3E3xQV6bb1ke7Jy84Qs3G5U5y7XlEWK4TWwXe6oAVPIKOt9RFsMVEIEa3U9P2Ot1aL4Gj40E"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent dark:from-black/10 pointer-events-none"></div>
                            </div>
                            <div className="mt-auto pt-10">
                                <div className="inline-flex items-center bg-gray-100 dark:bg-surface-dark rounded-full p-1.5 shadow-inner">
                                    <span className="px-6 py-2 bg-[#0f172a] text-white text-sm font-medium rounded-full shadow-md">Manage</span>
                                    <a className="px-6 py-2 text-gray-500 dark:text-gray-400 text-sm font-medium hover:text-gray-900 dark:hover:text-white transition" href="#design">Design</a>
                                    <a className="px-6 py-2 text-gray-500 dark:text-gray-400 text-sm font-medium hover:text-gray-900 dark:hover:text-white transition" href="#launch">Launch</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="scroll-mt-24" id="design">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1 relative group fade-in-up">
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-[3rem] opacity-0 group-hover:opacity-100 transition duration-500 blur-2xl"></div>
                            <div className="relative border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-surface-dark transform group-hover:-translate-y-2 transition duration-500">
                                <img alt="Drag and drop interface for designing RCS experiences" className="w-full h-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYmDezsEmQJFTUDdHopzyj8oxMVS9H_OehQ5pAibTMV0fmzzSLXje75QCYHKO9JigW4btjW5yqG6WaMWksDiYxwGxm3Qo1mca5vOXtYn0J8igPrOdi2Qneo4DugvOlxUy48FScQOfVCvrsLLyBrnydiz9NDeZiw1uwRQMu15zGoo_jnoH_PDNa6cnm92GLyDXtJOOvtpIeOv3RhBMLWqFKko90p0k0I_Si-knEMwhaqJuYCB6Sbd3LFOn1PjMA8ZI8bH-EVr9sBug"/>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 space-y-6 fade-in-up delay-100">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-2">
                                <span className="material-symbols-outlined">palette</span>
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Design Custom RCS Experiences</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                                Build unique and interactive RCS experiences tailored to your brand. Create engaging customer interactions that remain top of mind with our intuitive visual builder.
                            </p>
                            <ul className="space-y-3 pt-2">
                                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                    <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
                                    <span>Drag-and-drop interface</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                    <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
                                    <span>Real-time preview</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                    <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
                                    <span>Brand asset library</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>
                <section className="scroll-mt-24" id="launch">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6 fade-in-up">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 mb-2">
                                <span className="material-symbols-outlined">rocket_launch</span>
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Launch RCS Campaigns In Seconds</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                                Quickly set up and deploy RCS campaigns. Reach your audience with high-quality messaging in no time and watch your engagement metrics soar.
                            </p>
                            <div className="flex flex-col gap-4 pt-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm font-bold">1</div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">Select Audience</h4>
                                        <p className="text-sm text-gray-500">Target precise segments instantly.</p>
                                    </div>
                                </div>
                                <div className="w-px h-8 bg-gray-200 dark:bg-gray-800 ml-4"></div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm font-bold">2</div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">Schedule or Send</h4>
                                        <p className="text-sm text-gray-500">Automate delivery times for maximum impact.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative flex justify-center group fade-in-up delay-100">
                            <div className="absolute -inset-10 bg-gradient-to-b from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-[3rem] opacity-0 group-hover:opacity-100 transition duration-500 blur-3xl"></div>
                            <div className="relative z-10 border-[8px] border-gray-900 dark:border-gray-800 rounded-[2.5rem] shadow-2xl overflow-hidden bg-black max-w-[320px]">
                                <img alt="Mobile preview of a launched RCS campaign" className="w-full h-auto block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_tzGEbgmsBRrZ5Fzl15y6YeABqtTYZhWyUZv-jH7Vi3zW1faZhACGjvB3DtZ2NZE1KUEQjJiJM0tKH_4shg6lneDPLUm1Sc2VKl3f0dHtsUVXhwP6pc6UAcLI7QTFPw-ggK4ftPHPJE8iyiTF_ed8_XBB4zZhtKRLuV2w_Sv-NtXP6GmruTF_zkd2w2Z7NFzzr9yg1nXkyHI0hOKAW2gkAb55FOOGMIfJFGCfWBTqOOfrHac6tRfi2BbrGwLbh9SyNqv998ELzTI"/>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="border-t border-gray-200 dark:border-gray-800 pt-16 mt-24">
                    <div className="bg-gray-50 dark:bg-surface-dark rounded-[3rem] p-12 text-center space-y-8 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white relative z-10">Ready to transform your customer messaging?</h2>
                        <div className="flex justify-center relative z-10">
                            <button className="bg-[#0f172a] text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-800 dark:hover:bg-gray-200 dark:hover:text-black transition shadow-xl">
                                Get Started Now
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-center py-12 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-2 mb-4 md:mb-0">
                            <span className="font-bold text-gray-900 dark:text-white">MessagingStudio</span>
                            <span>© 2024</span>
                        </div>
                        <div className="flex gap-8">
                            <a className="hover:text-gray-900 dark:hover:text-white transition" href="#">About Us</a>
                            <a className="hover:text-gray-900 dark:hover:text-white transition" href="#">Contact Us</a>
                            <a className="hover:text-gray-900 dark:hover:text-white transition" href="#">Privacy Policy</a>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default HomePage;