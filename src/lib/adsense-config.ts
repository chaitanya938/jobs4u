export type AdPlacement =
    | "top"
    | "content"
    | "betweenJobs"
    | "sidebar"
    | "beforeRelated"
    | "bottom";

type AdDevice = "mobile" | "desktop";

type PlacementConfig = {
    enabled: boolean;
    slot: string;
    mobileSlot: string;
    desktopSlot: string;
};

const value = (input: string | undefined) => input?.trim() ?? "";

export const adsensePublisherId =
    value(process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID) || "ca-pub-1893241025861860";
export const adsenseEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";
export const adsenseAutoAdsEnabled = process.env.NEXT_PUBLIC_ADSENSE_AUTO_ADS === "true";

export const adPlacements: Record<AdPlacement, PlacementConfig> = {
    top: {
        enabled: process.env.NEXT_PUBLIC_ADSENSE_PLACEMENT_TOP_ENABLED !== "false",
        slot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP),
        mobileSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP_MOBILE),
        desktopSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP_DESKTOP),
    },
    content: {
        enabled: process.env.NEXT_PUBLIC_ADSENSE_PLACEMENT_CONTENT_ENABLED !== "false",
        slot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT),
        mobileSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_MOBILE),
        desktopSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT_DESKTOP),
    },
    betweenJobs: {
        enabled: process.env.NEXT_PUBLIC_ADSENSE_PLACEMENT_BETWEEN_JOBS_ENABLED !== "false",
        slot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BETWEEN_JOBS),
        mobileSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BETWEEN_JOBS_MOBILE),
        desktopSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BETWEEN_JOBS_DESKTOP),
    },
    sidebar: {
        enabled: process.env.NEXT_PUBLIC_ADSENSE_PLACEMENT_SIDEBAR_ENABLED !== "false",
        slot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR),
        mobileSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR_MOBILE),
        desktopSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR_DESKTOP),
    },
    beforeRelated: {
        enabled: process.env.NEXT_PUBLIC_ADSENSE_PLACEMENT_BEFORE_RELATED_ENABLED !== "false",
        slot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BEFORE_RELATED),
        mobileSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BEFORE_RELATED_MOBILE),
        desktopSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BEFORE_RELATED_DESKTOP),
    },
    bottom: {
        enabled: process.env.NEXT_PUBLIC_ADSENSE_PLACEMENT_BOTTOM_ENABLED !== "false",
        slot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM),
        mobileSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM_MOBILE),
        desktopSlot: value(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM_DESKTOP),
    },
};

const validPublisher = /^ca-pub-\d+$/.test(adsensePublisherId);

export function isAdPlacementConfigured(placement: AdPlacement, device?: AdDevice) {
    if (!adsenseEnabled || !validPublisher || !adPlacements[placement].enabled) {
        return false;
    }

    const config = adPlacements[placement];
    if (device) {
        return Boolean(config[`${device}Slot`] || config.slot);
    }

    return Boolean(config.slot || config.mobileSlot || config.desktopSlot);
}

export function getAdSlotId(placement: AdPlacement, device: AdDevice) {
    const config = adPlacements[placement];
    return config[`${device}Slot`] || config.slot;
}

export const shouldLoadAdsense =
    adsenseEnabled &&
    validPublisher &&
    (adsenseAutoAdsEnabled ||
        (Object.keys(adPlacements) as AdPlacement[]).some((placement) =>
            isAdPlacementConfigured(placement),
        ));
