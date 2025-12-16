import React from 'react';
import MainHeader from '../components/Header';

const AboutPage: React.FC = () => {
    return (
        <div className="relative flex flex-col min-h-screen w-full font-display">
            <MainHeader />
            
            <div className="w-full">
                <div className="px-4 md:px-40 py-5 flex justify-center">
                    <div className="flex flex-col max-w-[960px] w-full">
                        <div className="w-full p-4">
                            <div className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-8 text-center relative overflow-hidden" style={{backgroundImage: 'linear-gradient(rgba(19, 16, 34, 0.7), rgba(19, 16, 34, 0.8)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8TNuWHiNxd9L9-PoWwSjAAYq7SzDxjy9KL6QhjmXJQEqjfHmBwa9N232S7WjCYEpIzJAsYfjfNtP-cSZa13PLabj-9J1D8mk3AKfMFnbrQa4a2XywRm0IvbygyJANBeB-7vANQTh8W5gllcBCJJhxIJs9i0Jk7ENfzYpz95z_qbHNJmeXILF_bn62NZVqNiZbGYDNha6MjSumOFNSGNeP6CuwxKstoqIJx3eW7JKUXBKgi3ZCIl1iv_J3MYA7v5Mkf9zpZDqdzYE")'}}>
                                <div className="flex flex-col gap-4 max-w-[720px] relative z-10">
                                    <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em]">
                                        We build the future of conversation.
                                    </h1>
                                    <p className="text-gray-200 text-lg md:text-xl font-normal leading-relaxed">
                                        MessagingStudio is on a mission to transform how brands and customers connect through the power of Rich Communication Services (RCS).
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-4 md:px-40 py-16 flex justify-center">
                    <div className="flex flex-col max-w-[960px] w-full gap-16">
                        <div className="flex flex-col gap-4 text-center">
                            <span className="text-primary font-bold text-sm tracking-widest uppercase">Our Story</span>
                            <h2 className="text-text-main dark:text-white text-3xl md:text-5xl font-bold leading-tight max-w-[800px] mx-auto">
                                The Journey to Redefine Brand-Customer Connections
                            </h2>
                            <p className="text-text-sub dark:text-gray-400 text-lg md:text-xl font-normal leading-relaxed max-w-[720px] mx-auto">
                                From a simple idea to a pioneering platform, MessagingStudio was born from a passion for more meaningful digital conversations. We're on a path to empower businesses with the full potential of RCS.
                            </p>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="md:w-1/2 flex flex-col gap-4">
                                <h3 className="text-text-main dark:text-white text-2xl md:text-3xl font-bold leading-tight">
                                    Identifying the Gap: A Need for Richer Communication
                                </h3>
                                <p className="text-text-sub dark:text-gray-400 text-base leading-relaxed">
                                    In an era dominated by instant messaging, traditional SMS felt increasingly limited. Brands struggled to engage customers with dynamic content, rich media, and interactive experiences. We saw this not as a limitation, but as an opportunity for innovation.
                                </p>
                            </div>
                            <div className="md:w-1/2 rounded-xl overflow-hidden shadow-xl min-h-[300px] bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8TNuWHiNxd9L9-PoWwSjAAYq7SzDxjy9KL6QhjmXJQEqjfHmBwa9N232S7WjCYEpIzJAsYfjfNtP-cSZa13PLabj-9J1D8mk3AKfMFnbrQa4a2XywRm0IvbygyJANBeB-7vANQTh8W5gllcBCJJhxIJs9i0Jk7ENfzYpz95z_qbHNJmeXILF_bn62NZVqNiZbGYDNha6MjSumOFNSGNeP6CuwxKstoqIJx3eW7JKUXBKgi3ZCIl1iv_J3MYA7v5Mkf9zpZDqdzYE")'}}></div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="md:w-1/2 rounded-xl overflow-hidden shadow-xl min-h-[300px] bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCC-ca67FyVVFeGiRAeEHcjrkJjL_IWgRnBpwpPQOR6XhL711UQe__euuS76a3iYbWss1WxTWmc91WWj0OOGU04SVckQyPg6ONB2B93GBmBZEsbv3oedr6srkgWPr08XWM24JJPRJ4yAhoYDd2a2SgcJ2_bXIlTwzLL0D8Gfh6phJGrggcN-IY0PiX30hy8RjLIYj0PisHFiwPDPFHrxze5bHAr_i5hYcRsxademUOZRHu9bU_2Bw0ndUdfnQB8QeR70JY3EePB5NQ")'}}></div>
                            <div className="md:w-1/2 flex flex-col gap-4">
                                <h3 className="text-text-main dark:text-white text-2xl md:text-3xl font-bold leading-tight">
                                    Our Mission: Democratizing RCS Technology
                                </h3>
                                <p className="text-text-sub dark:text-gray-400 text-base leading-relaxed">
                                    Our initial breakthrough came from simplifying the complex world of RCS. We understood that for businesses to truly embrace this technology, it needed to be accessible and intuitive.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full bg-[#f9f8fc] dark:bg-black">
                    <div className="px-4 md:px-40 py-16 flex justify-center">
                        <div className="flex flex-col max-w-[960px] w-full px-4">
                            <div className="mb-10 text-center">
                                <span className="text-primary font-bold text-sm tracking-widest uppercase">Our Principles</span>
                                <h2 className="text-text-main dark:text-white text-3xl md:text-4xl font-bold leading-tight mt-2">The Values That Drive Our Journey</h2>
                                <p className="text-text-sub dark:text-gray-400 mt-2 text-lg">Guiding every decision and interaction as we build the future of communication.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div className="flex flex-col gap-4 p-5 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">lightbulb</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-text-main dark:text-white mb-2">Innovation</h3>
                                        <p className="text-sm text-text-sub dark:text-gray-400">Pushing the boundaries of what's possible in chat interfaces.</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-4 p-5 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">verified_user</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-text-main dark:text-white mb-2">Trust</h3>
                                        <p className="text-sm text-text-sub dark:text-gray-400">Security and reliability are at the core of our platform.</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-4 p-5 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-text-main dark:text-white mb-2">Transparency</h3>
                                        <p className="text-sm text-text-sub dark:text-gray-400">No hidden fees, clear analytics, and honest communication.</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-4 p-5 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">group</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-text-main dark:text-white mb-2">Community</h3>
                                        <p className="text-sm text-text-sub dark:text-gray-400">Building for people, connecting brands to their audience.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-4 md:px-40 py-16 flex justify-center">
                     <div className="flex flex-col max-w-[960px] w-full px-4">
                        <div className="mb-10 text-center">
                            <span className="text-primary font-bold text-sm tracking-widest uppercase">Our People</span>
                            <h2 className="text-text-main dark:text-white text-3xl md:text-4xl font-bold leading-tight mt-2">Meet the Visionaries Behind MessagingStudio</h2>
                            <p className="text-text-sub dark:text-gray-400 mt-2 text-lg">The creative minds and dedicated experts who make our mission possible.</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="flex flex-col items-center text-center gap-3 group">
                                <div className="w-full aspect-square rounded-xl bg-gray-200 overflow-hidden mb-2">
                                    <img alt="Alex Morgan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkoEd_rhDxGQ-tYCzrmvLeUwbmmLqISxfuEHAqetPPDSEQ3Bm7nNW8AIoBoE0r6GY03OIzYbqS5zH-IGRLtpMsy-hKgMhA4vRaLDY2ODhoQipuTHTkyhZ6OK6R7bykl1JvpoEmXeje1KGBRfLKKKLZe-xz_0BQGUNXTPcx93JMoMrS6ZdfvemBDudbIJ_YWZphnpsZ2sx3sb7_GC5cIGssvlLgNX2TX25xE7iKDwIoMzK3XoVHNNscD2Gfwg-oIJbP8S3k6YE7Hr8"/>
                                </div>
                                <div>
                                    <h3 className="font-bold text-text-main dark:text-white">Alex Morgan</h3>
                                    <p className="text-xs text-primary font-medium uppercase tracking-wider">CEO & Founder</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center text-center gap-3 group">
                                <div className="w-full aspect-square rounded-xl bg-gray-200 overflow-hidden mb-2">
                                    <img alt="Sarah Chen" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd58rO8NEz0aAziub16_RiawNjqwEw526BxZBHOoR0fQlQK2jvvQ6uu4szfJsdlhkHcDUiWJbBsTdquJWTpjoUYGZ0kaQmLiYaix0Y1xZiAza0IE_eYTFGA7pO5xXwbAwJnezA_8bXVwKiTxqgF8lYizyle8Poh2A3x5lF5CXwVB13OcxrKLWSkCFlCzk-uMbbhyCMRa_0CXXBo0pMlP5i58ydYqdJVoaXjTCp7dM-l1j-WBWxJx-399j3z6wbLCYDNt8DBcSdyDg"/>
                                </div>
                                <div>
                                    <h3 className="font-bold text-text-main dark:text-white">Sarah Chen</h3>
                                    <p className="text-xs text-primary font-medium uppercase tracking-wider">CTO</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center text-center gap-3 group">
                                <div className="w-full aspect-square rounded-xl bg-gray-200 overflow-hidden mb-2">
                                    <img alt="David Ross" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACLm9x7mDoSTKLuK-XS19KR6Zvg6GiFCQ0B5n_ujfrnChAQMHPlmhnxoH4VZw0uD2PpKklonbvJggRfaHZG3WhKFUpT3ahw05BoW83-oBhlLPBCvaFwwsHVPTsz5bWt3OwnMTmMy16RQAsBUt3U3H1Il_UFHfTLyT9WKDimgLdFvn0k2g56EJwVER6pOMB08SUGLMp05-gna2l7WKan3AeBK3XNN8Jh8U5_U1ljlQGOYgKQV7tSIPEZAUaG4hAvvjzi_NHUp-Apek"/>
                                </div>
                                <div>
                                    <h3 className="font-bold text-text-main dark:text-white">David Ross</h3>
                                    <p className="text-xs text-primary font-medium uppercase tracking-wider">Head of Product</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center text-center gap-3 group">
                                <div className="w-full aspect-square rounded-xl bg-gray-200 overflow-hidden mb-2">
                                    <img alt="Emily White" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEokbDOntzh_l5Xy87gyVYIDR6PUzJ8-Klz_hWbDwjIRlXwytcIbWe2xRlK4YhAcmeaPlxAAX58bqzLOPdwsbdrC5kKrc4RyuTbyh4D4KLslRmJbT6R--gfaA6hYRReHmux3UCAld-P2CNHVgpMtMTsm79B06cgOSL1oGxALv_n7m7YjesDa4dvV342dQhR-gT-G5OJbl8PKVQ70Emk_xNBXIGbklLpJC0raNCoJs6GynhEgof4Dd0v_hf2FaLwE7olmvMCSQh1es"/>
                                </div>
                                <div>
                                    <h3 className="font-bold text-text-main dark:text-white">Emily White</h3>
                                    <p className="text-xs text-primary font-medium uppercase tracking-wider">Lead Designer</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full px-4 py-10 md:py-20 flex justify-center bg-white dark:bg-background-dark">
                    <div className="w-full max-w-[960px] bg-primary rounded-2xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/3 -translate-x-1/3"></div>
                        <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12 relative z-10 gap-8">
                            <div className="text-center md:text-left max-w-lg">
                                <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">Ready to upgrade your communication?</h2>
                                <p className="text-white/80">Join hundreds of brands revolutionizing their customer experience with MessagingStudio.</p>
                            </div>
                            <div className="flex-shrink-0">
                                <button className="bg-white text-primary hover:bg-gray-50 transition-colors px-8 py-3 rounded-lg font-bold text-sm md:text-base shadow-lg">
                                    Start for Free
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <footer className="w-full border-t border-[#e9e7f3] dark:border-gray-800 bg-background-light dark:bg-background-dark pt-12 pb-8">
                    <div className="max-w-[960px] mx-auto px-4 md:px-10 flex flex-col gap-10">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-sub dark:text-gray-500">
                            <p>© 2023 MessagingStudio. All rights reserved.</p>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-primary">Privacy Policy</a>
                                <a href="#" className="hover:text-primary">Terms of Service</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default AboutPage;