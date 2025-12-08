import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function DashboardPage() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return redirect("/login");
    }

    // Fetch campaigns
    const { data: campaigns } = await supabase
        .from("campaigns")
        .select("*")
        .eq("gm_id", user.id)
        .order("created_at", { ascending: false });

    return (
        <div className="min-h-screen bg-background">
            <DashboardHeader user={user} />

            <main className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-white">Your Campaigns</h1>
                    <Link href="/dashboard/campaigns/new">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            New Campaign
                        </Button>
                    </Link>
                </div>

                {campaigns && campaigns.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {campaigns.map((campaign) => (
                            <Link key={campaign.id} href={`/dashboard/campaigns/${campaign.id}`} className="block group">
                                <div className="h-full rounded-xl border border-white/10 bg-surface/50 p-6 transition-all hover:border-primary/50 hover:bg-surface hover:shadow-lg hover:shadow-primary/5">
                                    <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors">{campaign.title}</h3>
                                    <p className="mt-2 text-sm text-white/60 line-clamp-2">
                                        {campaign.description || "No description provided."}
                                    </p>
                                    <div className="mt-4 flex items-center gap-2">
                                        <span className="inline-flex items-center rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium text-white/70">
                                            {campaign.system || "System Agnostic"}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-surface/30 p-12 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
                            <Plus className="h-6 w-6 text-white/40" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-white">No campaigns yet</h3>
                        <p className="mt-2 text-sm text-white/60 max-w-sm">
                            Get started by creating your first campaign to track sessions, threads, and players.
                        </p>
                        <div className="mt-6">
                            <Link href="/dashboard/campaigns/new">
                                <Button variant="outline">Create Campaign</Button>
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
