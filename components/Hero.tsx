"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-16">
            {/* Background Gradients */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] bg-primary/20 blur-[100px] rounded-full mix-blend-screen animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] bg-accent/10 blur-[100px] rounded-full mix-blend-screen" />
            </div>

            <div className="container relative z-10 flex flex-col items-center px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent backdrop-blur-md">
                        The Future of Campaign Management
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mt-4 max-w-4xl text-5xl font-extrabold tracking-tight text-white md:text-7xl lg:text-8xl"
                >
                    Focus on the <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Story</span>, <br />
                    Not the Spreadsheets.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-6 max-w-2xl text-lg text-white/60 md:text-xl"
                >
                    Kampaigner is the modern toolkit for TTRPG Game Masters.
                    Track threads, manage sessions, and engage your players like never before.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-10 flex items-center gap-4"
                >
                    <Link href="/register">
                        <Button size="lg" className="group">
                            Start Your Campaign
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                    <Link href="#features">
                        <Button variant="outline" size="lg">Explore Features</Button>
                    </Link>
                </motion.div>
            </div>

            {/* Decorative UI Preview or Abstract shapes */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="mt-20 w-full max-w-5xl px-4"
            >
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-surface/50 shadow-2xl backdrop-blur-sm">
                    <div className="absolute inset-0 flex items-center justify-center text-white/20">
                        {/* Placeholder for App Screenshot */}
                        <span className="text-sm uppercase tracking-widest">Dashboard Preview Coming Soon</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
