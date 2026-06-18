"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import LoginModal from "./LoginModal";
import GooeyNav from "./GooeyNav";
import { Menu, X, ShoppingBag, ChevronDown, ChevronUp } from "lucide-react";

export default function Navbar() {
    const { toggleCart, cartCount } = useCart();
    const { user } = useAuth();
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLearnExpanded, setIsLearnExpanded] = useState(false);
    const [isAboutExpanded, setIsAboutExpanded] = useState(false);

    const handleLogout = async () => {
        if (auth) {
            try {
                await signOut(auth);
                setIsMobileMenuOpen(false);
            } catch (error) {
                console.error("Error signing out:", error);
            }
        }
    };

    const navItems = [
        {
            label: "SHOP",
            href: "/shop"
        },
        {
            label: "LEARN",
            href: "/learn/brewing",
            subItems: [
                { label: "Brewing Guides", href: "/learn/brewing" },
                { label: "Coffee Blog", href: "/learn/blog" },
                { label: "FAQ", href: "/learn/faq" },
                { label: "Coffee Quiz", href: "/learn/quiz" }
            ]
        },
        {
            label: "MERCH",
            href: "/merchandise"
        },
        {
            label: "ABOUT",
            href: "/about/story",
            subItems: [
                { label: "Our Story", href: "/about/story" },
                { label: "Our Coffee", href: "/about/coffee" },
                { label: "Careers", href: "/about/careers" },
                { label: "Newsroom", href: "/about/newsroom" },
                { label: "Contact", href: "/about/contact" }
            ]
        },
        {
            label: "REWARDS",
            href: "/rewards"
        },
        ...(user ? [
            {
                label: (user.displayName || user.email?.split('@')[0] || "USER").toUpperCase().slice(0, 10),
                href: "/profile"
            },
            {
                label: "LOGOUT",
                onClick: handleLogout
            }
        ] : [
            {
                label: "LOGIN",
                onClick: () => {
                    setIsLoginOpen(true);
                    setIsMobileMenuOpen(false);
                }
            }
        ]),
        {
            label: `CART${cartCount > 0 ? ` (${cartCount})` : ''}`,
            onClick: () => {
                toggleCart();
                setIsMobileMenuOpen(false);
            }
        }
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full p-6 z-50 flex justify-between items-center mix-blend-difference text-brand-cream">
                {/* Logo */}
                <Link href="/" className="relative w-[60px] h-[60px] md:w-[80px] md:h-[80px] lg:w-[100px] lg:h-[100px] block hover:opacity-80 transition-opacity scale-125 transform origin-left">
                    <Image
                        src="/logo.png"
                        alt="AURA"
                        fill
                        className="object-contain"
                        priority
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:block font-sans font-bold tracking-widest text-sm relative z-40">
                    <GooeyNav items={navItems} />
                </div>

                {/* Mobile Navigation Header actions */}
                <div className="flex lg:hidden items-center gap-4 relative z-55">
                    <button
                        onClick={toggleCart}
                        className="relative p-2 hover:opacity-80 transition-opacity cursor-pointer flex items-center justify-center"
                        aria-label="Toggle Cart"
                        id="mobile-cart-btn"
                    >
                        <ShoppingBag size={22} className="text-brand-cream" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-dark text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center font-sans">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 hover:opacity-80 transition-opacity cursor-pointer flex items-center justify-center"
                        aria-label="Toggle Menu"
                        id="mobile-menu-toggle-btn"
                    >
                        {isMobileMenuOpen ? <X size={26} className="text-brand-cream" /> : <Menu size={26} className="text-brand-cream" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
                        className="fixed inset-0 w-full h-screen bg-brand-dark/98 z-40 flex flex-col justify-between p-8 pt-32 overflow-y-auto"
                    >
                        <div className="flex flex-col gap-6 font-sans font-bold tracking-widest text-lg text-brand-cream/80">
                            {/* SHOP */}
                            <Link
                                href="/shop"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="hover:text-brand-gold py-2 border-b border-brand-cream/5 text-left transition-colors"
                            >
                                SHOP
                            </Link>

                            {/* LEARN Collapsible */}
                            <div className="flex flex-col border-b border-brand-cream/5 py-2">
                                <button
                                    onClick={() => setIsLearnExpanded(!isLearnExpanded)}
                                    className="flex justify-between items-center w-full text-left font-bold tracking-widest hover:text-brand-gold cursor-pointer"
                                >
                                    <span>LEARN</span>
                                    {isLearnExpanded ? <ChevronUp size={20} className="text-brand-gold" /> : <ChevronDown size={20} className="text-brand-gold" />}
                                </button>
                                <AnimatePresence>
                                    {isLearnExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden flex flex-col gap-4 pl-4 pt-4 text-sm font-medium tracking-wide text-brand-cream/60"
                                        >
                                            <Link href="/learn/brewing" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Brewing Guides
                                            </Link>
                                            <Link href="/learn/blog" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Coffee Blog
                                            </Link>
                                            <Link href="/learn/faq" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                FAQ
                                            </Link>
                                            <Link href="/learn/quiz" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Coffee Quiz
                                            </Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* MERCH */}
                            <Link
                                href="/merchandise"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="hover:text-brand-gold py-2 border-b border-brand-cream/5 text-left transition-colors"
                            >
                                MERCH
                            </Link>

                            {/* ABOUT Collapsible */}
                            <div className="flex flex-col border-b border-brand-cream/5 py-2">
                                <button
                                    onClick={() => setIsAboutExpanded(!isAboutExpanded)}
                                    className="flex justify-between items-center w-full text-left font-bold tracking-widest hover:text-brand-gold cursor-pointer"
                                >
                                    <span>ABOUT</span>
                                    {isAboutExpanded ? <ChevronUp size={20} className="text-brand-gold" /> : <ChevronDown size={20} className="text-brand-gold" />}
                                </button>
                                <AnimatePresence>
                                    {isAboutExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden flex flex-col gap-4 pl-4 pt-4 text-sm font-medium tracking-wide text-brand-cream/60"
                                        >
                                            <Link href="/about/story" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Our Story
                                            </Link>
                                            <Link href="/about/coffee" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Our Coffee
                                            </Link>
                                            <Link href="/about/careers" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Careers
                                            </Link>
                                            <Link href="/about/newsroom" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Newsroom
                                            </Link>
                                            <Link href="/about/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold py-1">
                                                Contact
                                            </Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* REWARDS */}
                            <Link
                                href="/rewards"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="hover:text-brand-gold py-2 border-b border-brand-cream/5 text-left transition-colors"
                            >
                                REWARDS
                            </Link>
                        </div>

                        {/* Account Actions */}
                        <div className="flex flex-col gap-4 mt-8 pt-8 border-t border-brand-cream/10 font-sans">
                            {user ? (
                                <>
                                    <div className="text-xs tracking-widest text-brand-cream/40 uppercase mb-2">
                                        Account: {(user.displayName || user.email || "User").toUpperCase()}
                                    </div>
                                    <Link
                                        href="/profile"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="w-full py-3 bg-brand-cream/10 hover:bg-brand-cream/20 text-center font-bold tracking-widest text-sm text-brand-cream border border-brand-cream/10 transition-colors uppercase"
                                    >
                                        View Profile
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full py-3 bg-red-900/30 hover:bg-red-900/50 text-center font-bold tracking-widest text-sm text-red-200 border border-red-900/20 transition-colors cursor-pointer uppercase"
                                    >
                                        Log Out
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => {
                                        setIsLoginOpen(true);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="w-full py-3 bg-brand-gold text-brand-dark hover:bg-[#b5952f] text-center font-bold tracking-widest text-sm transition-colors cursor-pointer uppercase"
                                >
                                    LOG IN / JOIN AURA
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </>
    );
}
