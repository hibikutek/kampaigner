"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { LogOut } from "lucide-react";

interface DashboardHeaderProps {
    user: any;
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
    const router = useRouter();
    const supabase = createClient();

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push("/login");
        router.refresh();
    };

    return (
        <header className="border-b border-white/10 bg-background">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tighter bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        Kampaigner
                    </span>
                </Link>

                <div className="flex items-center gap-4">
                    <div className="hidden md:block text-sm text-white/60">
                        {user.email}
                    </div>
                    <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-red-400 hover:text-red-300 hover:bg-red-500/10">
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                    </Button>
                </div>
            </div>
        </header>
    );
}
