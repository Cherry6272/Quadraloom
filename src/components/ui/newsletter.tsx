"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Subscribing with email:", email);
        if (email.trim()) {
            setIsSubscribed(true);
            setEmail("");
        }
    };

    return (
        <div className="w-full py-10 lg:py-20 flex flex-col items-center justify-center">
            <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-lg border-2 border-zinc-900 dark:border-white shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white max-w-2xl w-full text-center">
                <p className="text-indigo-500 font-medium">Get updated</p>
                <h1 className="text-zinc-900 dark:text-white font-semibold text-3xl md:text-4xl mt-2">Subscribe to our newsletter & get the latest news</h1>
                {isSubscribed ? (
                    <div className="mt-8 py-6 text-center space-y-2 animate-fade-in-up">
                        <p className="text-emerald-500 font-bold text-xl">✓ Subscription Successful!</p>
                        <p className="text-zinc-600 dark:text-zinc-400">Thank you for joining our newsletter. You will receive our latest updates soon.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
                        <Input
                            type="email"
                            className="flex-1 border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 rounded-md px-4 py-2"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Button
                            type="submit"
                            className={cn(
                                "w-full sm:w-auto",
                                "h-12 font-handwritten text-lg relative",
                                "border-2 border-zinc-900 dark:border-white",
                                "transition-all duration-300",
                                "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                                "hover:shadow-[6px_6px_0px_0px]",
                                "hover:translate-x-[-2px] hover:translate-y-[-2px]",
                                "bg-amber-400 text-zinc-900",
                                "hover:bg-amber-300",
                                "active:bg-amber-400",
                                "dark:hover:bg-amber-300",
                                "dark:active:bg-amber-400"
                            )}
                        >
                            Subscribe now
                        </Button>
                    </form>
                )}
            </div>
        </div>
    );
}