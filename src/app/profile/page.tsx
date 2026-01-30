"use client";

import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { User, Mail, LogOut, Package } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function ProfilePage() {
    const { user, logout } = useAuth();

    if (!user) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <p className="text-muted-foreground">Please log in to view your profile.</p>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-10">
            <h1 className="text-3xl font-bold mb-8">My Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="md:col-span-1 flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center shadow-lg">
                    <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-background shadow-xl">
                        {user.image ? (
                            <Image
                                src={user.image}
                                alt={user.username}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center bg-muted">
                                <User size={48} className="text-muted-foreground" />
                            </div>
                        )}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">{user.firstName} {user.lastName}</h2>
                        <p className="text-muted-foreground">@{user.username}</p>
                    </div>

                    <button
                        onClick={logout}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-destructive font-semibold hover:bg-destructive hover:text-white transition-all"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>

                {/* Details */}
                <div className="md:col-span-2 flex flex-col gap-6">
                    <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <User size={20} className="text-primary" />
                            Personal Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground">Email</label>
                                <p className="font-medium flex items-center gap-2 mt-1">
                                    <Mail size={14} />
                                    {user.email}
                                </p>
                            </div>
                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground">Gender</label>
                                <p className="font-medium mt-1 capitalize">{user.gender}</p>
                            </div>
                            <div>
                                <label className="text-xs font-semibold uppercase text-muted-foreground">User ID</label>
                                <p className="font-medium mt-1">#{user.id}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-border bg-card p-8 shadow-sm opacity-50">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Package size={20} className="text-primary" />
                            Recent Orders
                        </h3>
                        <p className="text-muted-foreground italic">Order history is not available in this demo.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
