/**
 * Package configurations according to PRD Chunk 1
 * 
 * CHUNK 1: Product Definition and Packages
 * - Premium Package: 2000 Tk for 14-month access, renewal 199 Tk/month after first year
 * - Affordable Package: 199 Tk for First login 2-month access, renewal required each month
 * - Thank You Access: 1 Vendor per item (category)
 * - Thank You VIP Access: All Vendors per item (category)
 */

export const HOTLINE_NUMBER = "+8809611900760";

export interface PackageConfig {
  id: string;
  name: string;
  displayName: string;
  price: number;
  priceDisplay: string;
  duration: {
    initial: string;
    initialMonths: number;
    renewalPrice?: number;
    renewalPriceDisplay?: string;
    renewalPeriod?: string;
  };
  access: {
    type: "basic" | "vip";
    description: string;
    vendorsPerCategory: "1" | "all";
  };
  features: string[];
  popular: boolean;
  gradient: string;
  badgeColor?: string;
}

export const PACKAGES: PackageConfig[] = [
  {
    id: "affordable",
    name: "Thank You Access",
    displayName: "Affordable Package",
    price: 199,
    priceDisplay: "৳199",
    duration: {
      initial: "2 months",
      initialMonths: 2,
      renewalPrice: 199,
      renewalPriceDisplay: "৳199",
      renewalPeriod: "each month",
    },
    access: {
      type: "basic",
      description: "Thank You Access",
      vendorsPerCategory: "1",
    },
    features: [
      "Access to 1 vendor per category",
      "5% to 50% discounts",
      "First login 2-month access",
      "Monthly renewal required",
      "Digital loyalty card",
      "Points earning system",
    ],
    popular: false,
    gradient: "from-blue-500 to-blue-600",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "premium",
    name: "Thank You VIP Access",
    displayName: "Premium Package",
    price: 2000,
    priceDisplay: "৳2,000",
    duration: {
      initial: "14 months",
      initialMonths: 14,
      renewalPrice: 199,
      renewalPriceDisplay: "৳199",
      renewalPeriod: "per month (after first year)",
    },
    access: {
      type: "vip",
      description: "Thank You VIP Access",
      vendorsPerCategory: "all",
    },
    features: [
      "Access to ALL vendors per category",
      "5% to 50% discounts",
      "14-month initial access",
      "199 Tk/month renewal after first year",
      "Digital loyalty card",
      "Points earning system",
      "Priority customer support",
      "Exclusive VIP offers",
    ],
    popular: true,
    gradient: "from-amber-500 to-orange-600",
    badgeColor: "bg-amber-100 text-amber-700",
  },
];

export const getPackageById = (id: string): PackageConfig | undefined => {
  return PACKAGES.find((pkg) => pkg.id === id);
};















