import React from 'react';
import MainHeader from '../components/Header';

const ContactPage: React.FC = () => {
    return (
        <div className="relative flex min-h-screen w-full flex-col group/design-root bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
             <MainHeader />
            
            <div className="flex flex-col grow">
                <div className="@container">
                    <div className="p-4 md:px-10 lg:px-40 py-10">
                        <div className="flex min-h-[320px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-8 text-center" style={{backgroundImage: 'linear-gradient(rgba(19, 16, 34, 0.7) 0%, rgba(19, 16, 34, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_YAprGBp-8zOxDFdOUoI80d3xlp0ALihwRwvdOF6Fu-K9mfqpnk9d6aE5cXthPUP1cAVC34UjNcM_kWHtF4Yw4JybP3RT_PKO-xHprt3KaCiGyV60aCbWMD-KnJi7lz6fZxPlOqzcevlAbs7RiS01yUWHQXahkx3_ABfDsEg-wyi9JeJM7HPWn6Hqq66R3SNNScJ2EUm4gEdfEyXhY-4bYuM45UZZX7ERLA0h6mPiUE1tZ4j-VJ0SvioCCwnOTIco0emDJmfnjAY")'}}>
                            <div className="flex flex-col gap-3 max-w-[800px]">
                                <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight">
                                    Ready to launch your RCS campaign?
                                </h1>
                                <h2 className="text-gray-300 text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
                                    Our team is here to help you design, manage, and scale your messaging strategy. Get in touch with us today.
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-4 md:px-10 lg:px-40 pb-20 flex flex-col items-center">
                    <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                        <div className="flex flex-col gap-8">
                            <div className="flex flex-col gap-4">
                                <h3 className="text-2xl font-bold">Contact Information</h3>
                                <p className="text-text-secondary">Reach out to us through any of these channels for support, sales, or partnership inquiries.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-4 rounded-xl border border-border-dark bg-surface-dark p-5 hover:border-primary/50 transition-colors">
                                    <div className="text-primary">
                                        <span className="material-symbols-outlined text-3xl">mail</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white text-base font-bold">Email Us</h4>
                                        <p className="text-text-secondary text-sm mt-1">hello@messagingstudio.com</p>
                                        <p className="text-text-secondary text-sm">support@messagingstudio.com</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-4 rounded-xl border border-border-dark bg-surface-dark p-5 hover:border-primary/50 transition-colors">
                                    <div className="text-primary">
                                        <span className="material-symbols-outlined text-3xl">call</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white text-base font-bold">Call Sales</h4>
                                        <p className="text-text-secondary text-sm mt-1">+1 (555) 123-4567</p>
                                        <p className="text-text-secondary text-sm">Mon-Fri, 9am - 5pm PST</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4 rounded-xl border border-border-dark bg-surface-dark p-5 hover:border-primary/50 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className="text-primary shrink-0">
                                        <span className="material-symbols-outlined text-3xl">location_on</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white text-base font-bold">Visit HQ</h4>
                                        <p className="text-text-secondary text-sm mt-1">123 Tech Plaza, Suite 400<br/>San Francisco, CA 94107</p>
                                    </div>
                                </div>
                                <div className="w-full h-48 mt-2 rounded-lg bg-cover bg-center border border-border-dark opacity-80 hover:opacity-100 transition-opacity relative overflow-hidden" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuArhyaBU59bN8zfQmkdMALI6RqsVwA_rXKAIisgGohUNH7WkHgrWdvqNpzyQt54rhuG1l2VN0IKDqK-V4bp8xgsHLGXmeAfd_1Fp3eoGzQS46Q4rEvzx3EfSc_FDtRladGLuNW76UnLCGGNY7LZ_OwJuNMTNRUXUVEXVLIGkFOFVuzSjLkyS7yr65LcbCS6AqtXOnoDjC0EOaiucgEp8XS5tJT66aWBF0Bz9FglxofLUF6WVv595H8Cv13PIB307EVia_oPAVWoqkI")'}}>
                                    <div className="absolute inset-0 bg-[#3713ec]/20 mix-blend-multiply"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-primary text-white p-2 rounded-full shadow-lg">
                                            <span className="material-symbols-outlined text-xl">location_on</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-8">
                            <div className="flex flex-col gap-4">
                                <h3 className="text-2xl font-bold">Send us a message</h3>
                                <p className="text-text-secondary">Fill out the form below and our team will get back to you within 24 hours.</p>
                            </div>
                            <form className="flex flex-col gap-5 rounded-2xl border border-border-dark bg-surface-dark p-6 md:p-8 shadow-xl" onSubmit={(e) => e.preventDefault()}>
                                <div className="flex flex-col md:flex-row gap-5">
                                    <label className="flex flex-col flex-1 gap-2">
                                        <span className="text-white text-sm font-medium">Name</span>
                                        <input className="form-input w-full rounded-lg bg-black border-border-dark text-white placeholder-text-secondary/50 focus:border-primary focus:ring-1 focus:ring-primary h-12 px-4" placeholder="Your full name" type="text"/>
                                    </label>
                                    <label className="flex flex-col flex-1 gap-2">
                                        <span className="text-white text-sm font-medium">Work Email</span>
                                        <input className="form-input w-full rounded-lg bg-black border-border-dark text-white placeholder-text-secondary/50 focus:border-primary focus:ring-1 focus:ring-primary h-12 px-4" placeholder="name@company.com" type="email"/>
                                    </label>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-white text-sm font-medium">Topic</span>
                                    <div className="relative">
                                        <select className="form-select w-full rounded-lg bg-black border-border-dark text-white focus:border-primary focus:ring-1 focus:ring-primary h-12 px-4 pr-10 appearance-none">
                                            <option disabled defaultValue="" value="">Select a topic</option>
                                            <option value="sales">Sales Inquiry</option>
                                            <option value="support">Technical Support</option>
                                            <option value="partners">Partnership</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-white text-sm font-medium">Message</span>
                                    <textarea className="form-textarea w-full rounded-lg bg-black border-border-dark text-white placeholder-text-secondary/50 focus:border-primary focus:ring-1 focus:ring-primary min-h-[140px] p-4 resize-y" placeholder="Tell us about your project or inquiry..."></textarea>
                                </div>
                                <button className="mt-2 w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-primary/20 flex items-center justify-center gap-2" type="submit">
                                    <span>Send Message</span>
                                    <span className="material-symbols-outlined text-sm">send</span>
                                </button>
                                <p className="text-xs text-text-secondary text-center mt-2">
                                    By submitting this form, you agree to our <a className="underline hover:text-white" href="#">Privacy Policy</a>.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="w-full border-t border-border-dark bg-black py-8 px-10">
                    <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2 text-text-secondary">
                            <span className="text-sm">© 2024 MessagingStudio. All rights reserved.</span>
                        </div>
                        <div className="flex gap-6">
                            <a className="text-text-secondary hover:text-white text-sm" href="#">Privacy</a>
                            <a className="text-text-secondary hover:text-white text-sm" href="#">Terms</a>
                            <a className="text-text-secondary hover:text-white text-sm" href="#">Cookies</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;