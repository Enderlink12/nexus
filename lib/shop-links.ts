export type ShopRegion = "CA" | "US";
export type StoreId = "amazon" | "newegg" | "canadacomputers" | "bestbuy";
export type PartSlot =
  | "cpu"
  | "gpu"
  | "ram"
  | "motherboard"
  | "storage"
  | "cooler"
  | "psu"
  | "pcCase";

export interface RetailerOption {
  id: StoreId;
  label: string;
  shortLabel: string;
  buildUrl: (encodedQuery: string) => string;
}

export const STORES_BY_REGION: Record<ShopRegion, RetailerOption[]> = {
  CA: [
    {
      id: "amazon",
      label: "Amazon.ca",
      shortLabel: "Amazon",
      buildUrl: (q) => `https://www.amazon.ca/s?k=${q}`,
    },
    {
      id: "newegg",
      label: "Newegg.ca",
      shortLabel: "Newegg",
      buildUrl: (q) => `https://www.newegg.ca/p/pl?d=${q}`,
    },
    {
      id: "canadacomputers",
      label: "Canada Computers",
      shortLabel: "CC",
      buildUrl: (q) => `https://www.canadacomputers.com/en/search?s=${q}`,
    },
    {
      id: "bestbuy",
      label: "Best Buy CA",
      shortLabel: "Best Buy",
      buildUrl: (q) => `https://www.bestbuy.ca/en-ca/search?search=${q}`,
    },
  ],
  US: [
    {
      id: "amazon",
      label: "Amazon.com",
      shortLabel: "Amazon",
      buildUrl: (q) => `https://www.amazon.com/s?k=${q}`,
    },
    {
      id: "newegg",
      label: "Newegg.com",
      shortLabel: "Newegg",
      buildUrl: (q) => `https://www.newegg.com/p/pl?d=${q}`,
    },
    {
      id: "bestbuy",
      label: "Best Buy",
      shortLabel: "Best Buy",
      buildUrl: (q) => `https://www.bestbuy.com/site/searchpage.jsp?st=${q}`,
    },
  ],
};

function cleanPartText(raw: string): string {
  return raw
    .replace(/[·()\/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildPartSearchQuery(slot: PartSlot, rawName: string): string {
  const cleaned = cleanPartText(rawName);

  switch (slot) {
    case "cpu":
    case "gpu":
      return cleaned;
    case "ram":
      return `${cleaned} desktop RAM`;
    case "motherboard":
      return `${cleaned} motherboard`;
    case "storage":
      if (rawName === "4TB HDD (Bulk Storage)") {
        return "4TB internal desktop HDD";
      }
      return cleaned;
    case "cooler":
      if (rawName === "Stock / Basic Air Cooler") {
        return "budget air CPU cooler";
      }
      if (/cpu/i.test(cleaned)) return cleaned;
      return cleaned.replace(/cooler/i, "CPU cooler");
    case "psu":
      return `${cleaned} power supply`;
    case "pcCase":
      return `${cleaned} PC case`;
  }
}

export function encodeSearchQuery(query: string): string {
  return encodeURIComponent(query).replace(/%20/g, "+");
}

export function getActiveStore(
  region: ShopRegion,
  storeId: StoreId
): RetailerOption {
  const options = STORES_BY_REGION[region];
  return options.find((store) => store.id === storeId) ?? options[0];
}

export function getPartShopUrl(
  slot: PartSlot,
  rawName: string,
  region: ShopRegion,
  storeId: StoreId
): string {
  const store = getActiveStore(region, storeId);
  const encoded = encodeSearchQuery(buildPartSearchQuery(slot, rawName));
  return store.buildUrl(encoded);
}

export function getPartShopLinks(
  slot: PartSlot,
  rawName: string,
  region: ShopRegion
) {
  const encoded = encodeSearchQuery(buildPartSearchQuery(slot, rawName));
  return STORES_BY_REGION[region].map((store) => ({
    id: store.id,
    label: store.label,
    shortLabel: store.shortLabel,
    url: store.buildUrl(encoded),
  }));
}