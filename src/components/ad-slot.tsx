"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
    adsenseEnabled,
    adsensePublisherId,
    getAdSlotId,
    isAdPlacementConfigured,
    type AdPlacement,
} from "@/lib/adsense-config";

declare global {
    interface Window {
        adsbygoogle?: Record<string, never>[];
    }
}

type AdSlotProps = {
    className?: string;
};

type AdUnitProps = {
    slotId: string;
};

function AdUnit({ slotId }: AdUnitProps) {
    const unitRef = useRef<HTMLModElement>(null);
    const pushedSlot = useRef("");

    useEffect(() => {
        if (!unitRef.current || pushedSlot.current === slotId) {
            return;
        }

        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedSlot.current = slotId;
    }, [slotId]);

    return (
        <ins
            ref={unitRef}
            className="adsbygoogle ad-slot__unit"
            data-ad-client={adsensePublisherId}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
            aria-label="Advertisement"
        />
    );
}

function AdSlot({ placement, className = "" }: AdSlotProps & { placement: AdPlacement }) {
    const [device, setDevice] = useState<"mobile" | "desktop" | null>(null);
    const pathname = usePathname();
    const hasMobileSlot = isAdPlacementConfigured(placement, "mobile");
    const hasDesktopSlot = isAdPlacementConfigured(placement, "desktop");

    useEffect(() => {
        const media = window.matchMedia("(min-width: 768px)");
        const updateDevice = () => setDevice(media.matches ? "desktop" : "mobile");

        updateDevice();
        media.addEventListener("change", updateDevice);
        return () => media.removeEventListener("change", updateDevice);
    }, []);

    if (!adsenseEnabled || (!hasMobileSlot && !hasDesktopSlot)) {
        return null;
    }

    const slotId = device ? getAdSlotId(placement, device) : "";

    return (
        <aside
            className={`ad-slot ad-slot--${placement} ${className}`.trim()}
            aria-label="Advertisement"
            data-mobile-slot={hasMobileSlot}
            data-desktop-slot={hasDesktopSlot}
        >
            {slotId ? <AdUnit key={`${slotId}-${pathname}`} slotId={slotId} /> : null}
        </aside>
    );
}

export function AdSlotTop(props: AdSlotProps) {
    return <AdSlot {...props} placement="top" />;
}

export function AdSlotInContent(props: AdSlotProps) {
    return <AdSlot {...props} placement="content" />;
}

export function AdSlotBetweenJobs(props: AdSlotProps) {
    return <AdSlot {...props} placement="betweenJobs" />;
}

export function AdSlotSidebar(props: AdSlotProps) {
    return <AdSlot {...props} placement="sidebar" />;
}

export function AdSlotBeforeRelated(props: AdSlotProps) {
    return <AdSlot {...props} placement="beforeRelated" />;
}

export function AdSlotBottom(props: AdSlotProps) {
    return <AdSlot {...props} placement="bottom" />;
}
