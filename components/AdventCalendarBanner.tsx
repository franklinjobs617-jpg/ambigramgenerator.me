"use client";

import { Gift, X } from "lucide-react";
import { useSyncExternalStore } from "react";

const campaignUrl = "https://onedooraday.com/?utm_source=ambigramgenerator&utm_medium=referral&utm_campaign=advent_2026&utm_content=header_banner";
const dismissalKey = "one-door-a-day-advent-2026-dismissed";
let dismissedOnThisPage = false;

function subscribe(onDismissal: () => void) {
    window.addEventListener(dismissalKey, onDismissal);
    return () => window.removeEventListener(dismissalKey, onDismissal);
}

function isDismissed() {
    try {
        return dismissedOnThisPage || sessionStorage.getItem(dismissalKey) === "1";
    } catch {
        return dismissedOnThisPage;
    }
}

function dismissBanner() {
    dismissedOnThisPage = true;
    try {
        sessionStorage.setItem(dismissalKey, "1");
    } catch {
        // The button still works when the browser blocks storage.
    }
    window.dispatchEvent(new Event(dismissalKey));
}

export default function AdventCalendarBanner() {
    const dismissed = useSyncExternalStore(subscribe, isDismissed, () => false);

    if (dismissed) return null;

    return (
        <aside
            aria-label="Seasonal recommendation"
            className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-3 text-indigo-950 sm:mb-5 sm:px-4"
        >
            <a
                href={campaignUrl}
                className="flex min-h-11 min-w-0 items-center gap-2 rounded py-2 text-sm font-semibold underline decoration-indigo-300 underline-offset-2 hover:decoration-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
            >
                <Gift size={16} className="hidden shrink-0 sm:block" aria-hidden="true" />
                Make a 7-day Advent calendar with someone special
            </a>
            <button
                type="button"
                aria-label="Dismiss Advent calendar recommendation"
                onClick={dismissBanner}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-indigo-800 hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-700"
            >
                <X size={16} aria-hidden="true" />
            </button>
        </aside>
    );
}
