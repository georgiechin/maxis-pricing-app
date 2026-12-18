export type PricingMode = "upfront" | "upfront36" | "zero24" | "zero36" | "hotlink12" | "hotlink24";
export type RegionKey = "ECEM" | "HOTLINK";

type UpfrontRow = {
  devicePrice: number | string;
  dap?: number | string;
  totalUpfront?: number | string;
  dapLabel?: string;
};

type ZeroRow = {
  monthly: number | string;
  dapLabel?: string;
};

// Hotlink Postpaid row: flat-fee plan, 12M or 24M contract
export type HotlinkRow = {
  devicePrice: number | string;  // net device cost (after DAP rebate)
  dap: number | string;          // deposit returned monthly
  totalUpfront: number | string; // cash customer brings to store
  monthly: number | string;      // effective monthly plan fee
};

export type StoragePricing = {
  upfront?: Record<string, UpfrontRow>;    // Upfront 24M
  upfront36?: Record<string, UpfrontRow>; // Upfront 36M
  zero24?: Record<string, ZeroRow>;
  zero36?: Record<string, ZeroRow>;
  hotlink12?: Record<string, HotlinkRow>;  // HP65/HP75 on 12-month
  hotlink24?: Record<string, HotlinkRow>;  // HP65/HP75 on 24-month
};

export type RegionPricingMap = Partial<Record<RegionKey, StoragePricing>>;

export type CatalogStorage = {
  storage: string;
  rrp: number;
  notes?: string;
  promo?: string;
  regions: RegionPricingMap;
};

export type CatalogModel = {
  model: string;
  aliases: string[];
  eol?: boolean;
  storages: CatalogStorage[];
};

export type CatalogBrand = {
  brand: string;
  models: CatalogModel[];
};

// Pricing source — update this whenever a new GTM is applied
export const CATALOG_SOURCE = "GTM New Store Opening Spin-the-Wheel Rebate (Branded Channel — Aaron Connection Store, eff 1 Oct 2025, 2-week limited window per new store opening): New Maxis Postpaid sign-ups at approved Branded Channel new stores can spin for extra bill rebate — RM10x12M / RM20x12M / RM30x12M; higher spin value supersedes current in-store rebate; eligible plans MP79/MUP79 (ECEM), MP89/MUP89 and above; applicable for New, Pre-to-Post and Port-in (with or without device contract); for Port-in, spin result of RM30x12M (RM360) supersedes current Port-in offer RM10x24M (RM240), else Port-in offer stands; not stackable with other ongoing offers (e.g. Outbound Striker); max 10 lines per NRIC; rebate IDs: RM30x12=4190918, RM20x12=4390157, RM10x12=4190958; store FL must use dedicated QR for port-in with device (Get Phone Today) to key in NEW INTERIM MSISDN; offer strictly for new line sign-ups only at approved new store; no device catalog prices changed. + GTM 17 Dec 2026 Samsung PWP Offer (eff 17 Dec 2026 – 31 Jan 2027): Buy eligible Samsung Galaxy device (S26/S26+/S26 Ultra/S26 FE/Z Flip8/Z Fold8/Z Fold8 Ultra) on Zerolution or Normal Contract → receive voucher via Maxis App (Downloaded Deals) for 50% off outright purchase of Samsung Galaxy Z Fold8 5G 256GB (RRP RM7,299 → PWP price RM3,649); voucher valid till 28 Feb 2027; one voucher per eligible device purchase; not combinable with other promos; outright purchase only (not via Zerolution/Normal Contract); no device catalog prices changed. ECEM region only. + GTM 15 Dec 2026 Home Fibre Converge Deals (Eff. 15 Dec 2026): 300Mbps FREE 3M offer DISCONTINUED eff 15 Dec 2026; NEW Bonus Fibre Rebate for 24M introduced: 300Mbps RM10x24M / 500Mbps RM20x24M / 1Gbps RM30x24M for new Maxis Postpaid+Fibre converge sign-ups (not stackable with Converged Home Device Offer); Home Device Deals EXTENDED till further notice — 500Mbps: Samsung 55\" TV RM10/mth OR Samsung Tab S10 Lite RM1/mth (36M Zerolution); 1Gbps: Samsung 65\" TV RM10/mth OR Apple iPad 11\" 11th Gen RM1/mth (36M Zerolution); perpetual rebates unchanged (300Mbps RM40/mth, 500Mbps RM20/mth, 1Gbps RM90/mth); Roadshow Special FREE 3M for standalone fibre still active; YES 2026 lucky draw promo continues to 31 Jan 2027; no device catalog prices changed. + GTM 12 Dec 2026 MEP Outbound Offer Update: HP50 rebate RM15x24M (net RM35/mth) and HP75 rebate RM15x24M (net RM60/mth) EXTENDED to 28 Feb 2027 for ECEM port-in/new/P2P outbound (was 31 Jan 2027); HP75 device selection confirmed: Nubia A77 5G RM69, Vivo Y11 5G RM299, Honor 500 Smart 5G RM80, Oppo A6t 5G RM349, Redmi Note 17 5G RM279, Honor 600S 5G RM279, Oppo A6x 5G RM199 (all HP75 24M device prices); no device catalog prices changed. + GTM 9 Dec 2026 ECEM Hotlink Bonanza (MC/MEP_20261209): Hotlink Prepaid Mi35 pass RM35 (RRP RM55, 400GB FUP, uncapped speed, free data roaming MY/SG/TH/ID, free sooka) ECEM-exclusive eff 9 Dec 2026; Hotlink Postpaid 50 rebate RM15/mth x 24-mths (eff net RM35/mth) and Postpaid 75 rebate RM15/mth x 24-mths (eff net RM60/mth) for ECEM port-in/new-new/P2P outbound, 9 Dec 2026 – 31 Jan 2027; no device prices changed. + Hotlink Postpaid 75 Device Updates eff 19 Nov 2026 (pricing summary updated 11 Nov; applied 20 Nov by hand after Agent 3 failed to compile) + GTM 18 Nov 2026 Enhanced Credit Assessment: 90-day staggering rule REMOVED; device contract count limit REMOVED; ECC automated DAP check in mSell Ultra & Dealernet; port-in extra DAP waiver RM500 (Zerolution) / RM200 (K2) promo 18 Nov 2026 – 8 Jan 2027 (requires 3 mths OLO bill min RM60/mth excl tax, no overdue, capped 2 per NRIC); Fibre Converge Home Device RM500 special DAP waiver promo 18 Nov 2026 – 8 Jan 2027 (500Mbps/1Gbps Prime customers with >6 mths tenure, 36M Zerolution selected home device only); no device prices changed. + Nov 2026 Holiday Delivery Schedule (3 Nov 2026): 6 Nov Sultan of Perak's Birthday — Peninsular outstation cut-off 4 Nov 2:30pm, resume 9 Nov (Mon); 8-9 Nov Deepavali Nationwide — KV cut-off 6 Nov 2:30pm resume 10 Nov (Tue), Peninsular outstation 5 Nov 2:30pm resume 10 Nov (Tue), Kelantan/Terengganu 4 Nov 2:30pm resume 10 Nov, Langkawi/Sarawak/Sabah 3 Nov 2:30pm resume 10 Nov; EM Hubs (Sarawak/Sabah) cut-off 4 Nov 2:30pm resume 10 Nov. No pricing changes.) + GTM 29 Oct 2026 (Home Fibre Converge Deals extended to 31 Dec 2026: 300Mbps RM99/mth perpetual rebate RM40/mth + FREE 3M; 500Mbps RM139/mth perpetual rebate RM20/mth + Samsung Tab S10 Lite RM1/mth or Samsung 55\" TV RM10/mth on 36M Zerolution; 1Gbps RM159/mth perpetual rebate RM90/mth + iPad 11\" 11th Gen RM1/mth or Samsung 65\" TV RM10/mth on 36M Zerolution; RM0 DAP enhanced eff 15 Nov 2026; promo period extended from 31 Oct to 31 Dec 2026) + GTM 16 Oct 2026 'Introducing iPhone Duo' (updated deck: iPhone Duo 256GB-2TB added, pre-order 16 Oct, launch 23 Oct) + Pixel 10a fix 20 Oct 2026 (Agent 3 had written the RFS 16 Oct Pixel 10a row one plan column off; re-applied cell by cell from the compiled tables, Upfront 36M added) + GTM RFS 16 Oct 2026 (Samsung Galaxy A57 5G RRP RM2,899 added/repriced; Google Pixel 10a 5G RRP RM3,099 new Zerolution 36M pricing) + GTM RFS 8 Oct 2026 (updated deck 9 Oct: slide typo fixed, A6t MP79/89 RM299; MEP ECEM compiled device pricing re-checked cell-by-cell: Oppo A6t 5G RRP RM1,299 and Vivo Y11 5G RRP RM1,199 repriced - no longer FREE on MP79; iPhone 17 512GB Upfront 36M MP199 RM1,599; NEW Honor 600s 5G, Honor X9e Pro 5G, Vivo V80 Lite 5G, Vivo Y21 5G 6+256GB; Upfront 36M added for iPhone 17 Pro / Pro Max) + Hotlink HP75 Device Updates eff 8 Oct 2026 (Oppo A6t / Vivo Y11 repriced, Honor 600S 5G added) + RRP + Hotlink check 7 Oct 2026 (every ECEM RRP matched to the RFS 24 Sep compiled tables - 17 iPhone/iPad/Oppo A6/Galaxy A07 RRPs were RM120-RM1,300 too low; Hotlink HP75 rows matched to the Hotlink device pricing summary updated 23 Sep: Nubia Neo 5 / Galaxy A26 / Honor 600 Lite / Galaxy A07 corrected; Redmi Note 17, Nubia A77 and Honor 500 Smart 4+256GB added to Hotlink) + GTM 30 Sep 2026 (Port-in Rebate Extension: RM20x6 mths bill rebate for MP79+ port-in extended to 8 Jan 2027; HP75 outbound port-in RM20x6 mths; MEP outbound offer HP75/MP79+ RM20x6 mths port-in, RM10x12 mths HP75 new/P2P; no pricing change to devices) + GTM 24 Sep 2026 (MEP ECEM compiled device pricing: every Upfront 24M/36M and Zerolution 24M/36M price checked cell-by-cell against the Maxis PDF) + GTM 21 Sep 2026 (Home Device: NEW Sony 65\" BRAVIA 3 II 4K Google TV K-65XR30M2 SKU#100021900001 RRP RM6,599 eff 24 Sep 2026; NEW Sony 65\" BRAVIA 3 II + PS5 Bundle SKU#100021901001 RRP RM9,098 eff 24 Sep 2026; NEW LG 65\" 4K UHD Smart TV 65UA731 SKU#100022073001 RRP RM3,899 eff 24 Sep 2026; NEW LG 65\" QNED Mini LED 65QNED70 SKU#100022074001 RRP RM4,899 eff 24 Sep 2026; EOL Samsung 75\" Micro RGB + Nintendo Switch OLED SKU#100021107001 eff 21 Sep 2026; EOL Sony PS5 Pro Digital Console SKU#100020545001 eff 21 Sep 2026) + GTM 14 Aug 2026 (Samsung Galaxy Z Flip8 5G 256GB/512GB RRP RM5,399/RM6,199; Samsung Galaxy Z Fold8 5G 256GB/512GB/1TB RRP RM7,299/RM8,099/RM9,699; Samsung Galaxy Z Fold8 Ultra 5G 256GB/512GB/1TB RRP RM8,099/RM8,899/RM10,499 — all eff 14 Aug 2026 on Zerolution 24M/36M and 1L1D; freebies: Buds4 Pro with Flip8, Watch9 with Fold8, Samsung 55\" TV with Fold8 Ultra) + GTM 11 Aug 2026 (ECEM Q3: New MP79 ECEM-exclusive plan eff 13 Aug; MP69 2x data eff 20 Aug; MP99 flagship deals; Honor 500 Smart 4+256GB added; iPhone 15/16/17e/17/Air repriced for MP79/89; Samsung A07/Oppo A6t/Vivo Y11 FREE on MP79; Nubia Neo 5 RM249 on MP79 port-in; Samsung A27/Oppo A6/Vivo Y21/A37/Reno16F/Reno16/Honor 600/Vivo X300 FE upfront repriced; K2 port-in DAP waiver up to RM200) + GTM 27 Jul 2026 (K2 Port-in: +RM100 DAP waiver 28 Jul 2026 – 31 Jan 2027; RM20x12 bill rebate on HVP switch) + GTM 23 Jul 2026 (New: Huawei Pura 90s Pro 5G, Huawei Pura 90s Pro Max 5G; iPad Air 11\"/13\" & iPad Pro 11\"/13\" price updates) + GTM 16 July 2026 (Price Down: Realme 16T, Samsung A27, Vivo Y21) + GTM 2-9 July 2026 + Port-in Rebate 29 Jun 2026 + Home Device GTM 13 Jul 2026 + MEP Device Governance Policy updated 9 Jul 2026 (internal process only, no pricing impact)";
export const CATALOG_DATE = "2026-12-18";

// Latest updates — shown at top of app so staff stay informed without reading emails
// Keep most recent first. Update whenever a new GTM/email changes the catalog.
export type AppUpdate = {
  date: string;        // display date e.g. "23 Apr"
  type: "new" | "change" | "alert" | "upcoming";
  text: string;
  subtext?: string;    // optional detail line
};

export const LATEST_UPDATES: AppUpdate[] = [
  {
    date: "18 Dec",
    type: "alert",
    text: "🎰 New Store Opening: Spin the Wheel for Extra Rebate (Branded Channel — Aaron Connection Store) — Win up to RM30 x 12 mths bill rebate with new Maxis Postpaid sign-up",
    subtext: "Eligible plans: MP79/MUP79 (ECEM), MP89/MUP89 and above. Applicable for New, Pre-to-Post & Port-in (with/without device). Spin outcomes: RM10x12M / RM20x12M / RM30x12M — higher value supersedes current in-store offer. Port-in: if spin result is RM30x12M (RM360) it supersedes the current Port-in RM10x24M (RM240) offer; otherwise Port-in offer applies. 2-week limited period per new store opening. Not stackable with Outbound Striker or other ongoing rebates. Max 10 lines per NRIC. For Port-in with device (Get Phone Today), FL must use dedicated QR and key in NEW INTERIM MSISDN. Source: Aaron Connection Store Reopening Customer Special Promo email.",
  },
  {
    date: "17 Dec",
    type: "alert",
    text: "🎁 Samsung PWP Offer LIVE (eff 17 Dec 2026 – 31 Jan 2027): Buy Samsung Galaxy S26 / S26+ / S26 Ultra / S26 FE / Z Flip8 / Z Fold8 / Z Fold8 Ultra on Zerolution or Normal Contract → get 50% off Samsung Galaxy Z Fold8 5G 256GB (RRP RM7,299 → RM3,649) via Maxis App voucher",
    subtext: "Voucher delivered to Maxis App (Downloaded Deals) within 3 days of eligible purchase. Voucher valid till 28 Feb 2027. Outright purchase only — cannot use voucher with Zerolution/Normal Contract. Not combinable with trade-in or other promos. One voucher per eligible device purchase. ECEM Postpaid customers (incl. CI). No device catalog prices changed.",
  },
  {
    date: "15 Dec",
    type: "alert",
    text: "🏠 Home Fibre Converge Deals UPDATED (eff 15 Dec 2026): 300Mbps FREE 3M DISCONTINUED · NEW Bonus Fibre Rebate 24M: 300Mbps RM10x24M · 500Mbps RM20x24M · 1Gbps RM30x24M",
    subtext: "Bonus Fibre Rebate for new Maxis Postpaid+Fibre converge (MUP linked). NOT stackable with Converged Home Device Offer — if customer later takes Home Device, Bonus Rebate is dropped. Home Device Deals extended till further notice: 500Mbps → Samsung 55\" TV RM10/mth OR Tab S10 Lite RM1/mth (36M). 1Gbps → Samsung 65\" TV RM10/mth OR iPad 11\" 11th Gen RM1/mth (36M). Perpetual rebates unchanged. Roadshow Special FREE 3M (standalone) still active. YES 2026 lucky draw continues to 31 Jan 2027.",
  },
  {
    date: "12 Dec",
    type: "alert",
    text: "📢 ECEM Outbound Offer EXTENDED (eff 12 Dec 2026): HP50 & HP75 RM15/mth rebate x 24 mths extended to 28 Feb 2027 (was 31 Jan) · HP75 24M device lineup confirmed",
    subtext: "HP50 (net RM35/mth): New/P2P/Port-in outbound — 500GB, unlimited calls & SMS. HP75 (net RM60/mth): New/P2P/Port-in outbound — 600GB, unlimited calls & SMS, FREE data roaming SG/TH/ID. HP75 24M devices: Nubia A77 5G RM69 (RRP RM1,099) · Vivo Y11 5G RM299 (RRP RM1,199) · Honor 500 Smart 5G RM80 (RRP RM1,099) · Oppo A6t 5G RM349 (RRP RM1,299) · Redmi Note 17 5G RM279 (RRP RM1,199) · Honor 600S 5G RM279 (RRP RM1,299) · Oppo A6x 5G RM199 (RRP RM1,099). ECEM-exclusive outbound only. Bill rebate via MISC ADD VAS in mSell.",
  },
  {
    date: "9 Dec",
    type: "alert",
    text: "🎉 ECEM Hotlink Bonanza LIVE (eff 9 Dec 2026): Hotlink Prepaid Mi35 RM35/mth (RRP RM55) — 400GB, uncapped speed, free roaming SG/ID/TH, free sooka · Postpaid 50/75 get RM15/mth rebate x 24 mths (net RM35/RM60/mth)",
    subtext: "ECEM-exclusive (East Coast + Sabah + Sarawak). Prepaid Mi35 available via dealers/Maxis Centre or Hotlink App (RM20 auto-voucher). Postpaid 50/75 rebate valid 9 Dec 2026 – 31 Jan 2027 for port-in, new-new, P2P outbound — with or without device contract. Walk-in exceptional handling required. No device prices changed.",
  },
  {
    date: "20 Nov",
    type: "change",
    text: "Hotlink Postpaid 75 prices updated (eff 19 Nov): NEW Oppo A6x 5G and Lenovo Tab Poplar 4G; Redmi Note 17 5G, Honor 600S 5G, Honor 500 Smart 5G (4+256GB) and Realme C100 5G repriced.",
    subtext: "24 months on HP75: Oppo A6x RM199 + RM150 advance; Lenovo Tab Poplar RM59 + RM240; Redmi Note 17 RM279 + RM280; Honor 600S RM279 + RM100; Honor 500 Smart 4+256GB RM80 + RM120; Realme C100 RM299 + RM180 (RRP now RM1,299). Source: Hotlink Postpaid 75 Device Pricing Summary, updated 11 Nov 2026.",
  },
  {
    date: "18 Nov",
    type: "alert",
    text: "🆕 Enhanced Credit Assessment LIVE (eff 18 Nov 2026): 90-day staggering rule REMOVED · Device contract count limit REMOVED · Customers can now purchase multiple devices in one visit",
    subtext: "New/existing customers eligible for multiple device contracts based on automated ECC DAP check in mSell Ultra / Dealernet. Port-in extra DAP waiver: RM500 (Zerolution) or RM200 (K2) — promo 18 Nov 2026 – 8 Jan 2027, requires 3 mths OLO bill RM60+/mth, no overdue, max 2 per NRIC. Fibre Converge Home Device RM500 special DAP waiver (500Mbps/1Gbps Prime, >6 mths tenure, 36M Zerolution, selected devices). Pre-check result valid 14 days (no other device contract in between). Foreigners (Passport holders) NOT eligible for Zerolution — exception: Maxis employees.",
  },
  {
    date: "5 Nov",
    type: "change",
    text: "MP69 prices are no longer shown on the main screen: Maxis stopped listing MP69 device prices in Aug. Quote MP79 and up.",
    subtext: "Some MP69 figures were old deals (e.g. Vivo Y11 \"FREE on MP69\" was the old MP79 offer). Re-check any MP69 quote you sent. Quotes, prints and the customer screen no longer include promo notes: they are staff notes, check one is still running before you mention it. Realme C100 5G is marked EOL again.",
  },
  {
    date: "3 Nov",
    type: "alert",
    text: "🚚 Nov 2026 Holiday Delivery Cut-Off: 6 Nov Sultan of Perak's Birthday (Perak only) · 8-9 Nov Deepavali (Nationwide)",
    subtext: "6 Nov (Perak): Outstation cut-off 4 Nov 2:30pm, resume 9 Nov. Deepavali: KV cut-off 6 Nov 2:30pm resume 10 Nov (Tue); Outstation 5 Nov 2:30pm; Kelantan/Terengganu 4 Nov 2:30pm; Langkawi/Sarawak/Sabah 3 Nov 2:30pm — all resume 10 Nov. EM Hubs (Sarawak/Sabah): cut-off 4 Nov 2:30pm, resume 10 Nov. Orders after cut-off will be couriered on resume date evening.",
  },
  {
    date: "29 Oct",
    type: "alert",
    text: "🏠 Home Fibre Converge Deals EXTENDED to 31 Dec 2026 — 300Mbps RM99/mth · 500Mbps RM139/mth · 1Gbps RM159/mth (Maxis Postpaid customers)",
    subtext: "500Mbps: Samsung Tab S10 Lite RM1/mth OR Samsung 55\" TV RM10/mth (36M Zerolution). 1Gbps: iPad 11\" 11th Gen RM1/mth OR Samsung 65\" TV RM10/mth (36M Zerolution). RM0 DAP enhanced eff 15 Nov 2026 — up to 750k eligible customers. FREE 3 Months on 300Mbps extended to 31 Dec 2026. Roadshow Specials also extended to 31 Dec 2026.",
  },
  {
    date: "20 Oct",
    type: "new",
    text: "📱 NEW in the app: iPhone Duo (Apple foldable), pre-order now, launch 23 Oct · RRP from RM9,499",
    subtext: "256GB / 512GB / 1TB / 2TB · MP99 upfront RM8,159 + RM120 DAP · MP99 Zerolution 36M RM239/mth · not on MP79/89 · pre-order gift RM300 PWP e-voucher · 48M Zerolution (e.g. RM165/mth on MP139) is in the Maxis deck, not in the app",
  },
  {
    date: "20 Oct",
    type: "alert",
    text: "⚠️ Google Pixel 10a prices corrected: since 16 Oct the app showed them one plan off (e.g. \"FREE on MP199\")",
    subtext: "Correct upfront 24M: MP99/109 RM1,599 · MP139 RM1,099 · MP169 RM699 · MP199 RM199 (not free) · not on MP79/89 · Zerolution 24M MP99/109 RM95/mth · Upfront 36M now listed (MP99 RM1,199 + RM840 DAP). Re-check any Pixel 10a quote sent since 16 Oct.",
  },
  {
    date: "16 Oct",
    type: "new",
    text: "📱 NEW GTM (eff 16 Oct 2026): Samsung Galaxy A57 5G (RRP RM2,899) repriced — save up to RM1,600 on MP99 (36M); Google Pixel 10a 5G (RRP RM3,099) — save up to RM1,900 on MP99 (36M)",
    subtext: "A57 5G: MP99 36M device RM1,299 + RM700 DAP; own for RM75/mth on MP99 Zerolution 36M. Pixel 10a: MP99 36M device RM1,199 + RM840 DAP; own for RM60/mth on MP99 Zerolution 36M. ECEM only.",
  },
  {
    date: "8 Oct",
    type: "change",
    text: "Oppo A6t and Vivo Y11 no longer FREE on MP79: A6t RM299, Y11 RM249 upfront (MP99: RM129 / RM99)",
    subtext: "Ignore RM419 on the first 8 Oct deck: Maxis corrected the A6t MP79/89 price to RM299 on 9 Oct · RRP now A6t RM1,299 · Y11 RM1,199 · NEW: Honor 600s (RM1,299), Honor X9e Pro (RM2,399), Vivo V80 Lite (RM1,999), Vivo Y21 6+256GB (RM1,399) · Hotlink HP75 24M: A6t RM349, Y11 RM299, Honor 600S RM259 · iPhone 17 512GB 36M MP199 now RM1,599",
  },
  {
    date: "30 Sep",
    type: "alert",
    text: "🎁 Port-in Rebate EXTENDED to 8 Jan 2027: Switch to Maxis Postpaid (MP79+) and enjoy RM20 bill rebate x 6 months",
    subtext: "Also: HP75 outbound port-in RM20x6 mths · MEP outbound HP75/MP79+ new/P2P RM10x12 mths · K2 port-in DAP waiver still applies · Not stackable with other bill rebate offers · FREE sooka 6 mths for all Maxis Postpaid principal plans",
  },
  {
    date: "24 Sep",
    type: "new",
    text: "📱 NEW in the app: iPhone 18 Pro / Pro Max, Galaxy S26 FE, Redmi Note 17 / 17 Pro, Nubia A77, Honor Pad 20, iPhone 15, Pixel 11 512GB — and the MP79 plan now shows on every phone",
    subtext: "MP79 is the ECEM entry plan since 13 Aug: Samsung A07 / Oppo A6t / Vivo Y11 FREE upfront (RM200 DAP). Nubia A77 (RM29 + RM400 DAP) and Redmi Note 17 (RM199 + RM360 DAP) are sold on MP79 only. S26 FE best deal: MP99 36M, device RM1,199 + RM700 DAP. Upfront 36M now shown for iPhone 16, iPhone 17 512GB, iPhone Air, Vivo Y21 and V70.",
  },
  {
    date: "24 Sep",
    type: "alert",
    text: "💰 All prices re-checked against the official GTM (eff 24 Sep 2026) — iPhone 17 Pro / Pro Max now RM442 cheaper upfront; iPhone 16/17/17e and all iPads cost more",
    subtext: "iPhone 17 Pro/Pro Max: -RM442 upfront, -RM12/mth (36M). iPhone 16/17/17e: +RM153 to +RM273 upfront. iPads: +RM405 to +RM900 upfront. Flip8/Fold8 upfront now includes the DAP (+RM120 to +RM180). Pixel 11 range now priced. Reno16/16F, A27, A37 Zerolution lower per month. Honor 500 Smart upfront only on MP79-MP109 (RM0 + RM200 DAP).",
  },
  {
    date: "21 Sep",
    type: "new",
    text: "🏠 Home Device GTM (eff 24 Sep 2026): NEW Sony 65\" BRAVIA 3 II 4K Google TV (K-65XR30M2) RRP RM6,599 · NEW Sony 65\" BRAVIA 3 II + PS5 Bundle RRP RM9,098 · NEW LG 65\" 4K UHD Smart TV (65UA731) RRP RM3,899 · NEW LG 65\" QNED Mini LED (65QNED70) RRP RM4,899",
    subtext: "EOL (eff 21 Sep): Samsung 75\" Micro RGB + Nintendo Switch OLED (SKU#100021107001) · Sony PS5 Pro Digital Console 2-ctrl (SKU#100020545001). All new TVs available on 36M Home Zerolution & Family Plan.",
  },
  {
    date: "14 Aug",
    type: "new",
    text: "📱 NEW Launch (eff 14 Aug 2026): Samsung Galaxy Z Flip8 5G (256GB RM5,399 / 512GB RM6,199) · Z Fold8 5G (256GB RM7,299 / 512GB RM8,099 / 1TB RM9,699) · Z Fold8 Ultra 5G (256GB RM8,099 / 512GB RM8,899 / 1TB RM10,499)",
    subtext: "Zerolution 24M/36M & 1L1D available. Freebies: Galaxy Buds4 Pro (RRP RM999) with Flip8 · Galaxy Watch9 (RRP RM1,599) with Fold8 · Samsung 55\" TV (RRP RM2,899) with Fold8 Ultra. iQIYI 12-mth Premium sub (RM209.90) for Samsung Members. ECEM: Zerolution from MBP40; 1L1D from MBP100.",
  },
  {
    date: "11 Aug",
    type: "alert",
    text: "🆕 ECEM Q3 GTM (eff 13 Aug 2026): All-New Maxis Postpaid 79 — UNLIMITED 4G/5G, ECEM Exclusive, FREE mid-tier 5G devices",
    subtext: "Samsung A07 5G / Oppo A6t 5G / Vivo Y11 5G FREE on MP79 (24M). Nubia Neo 5 RM249. Honor 500 Smart 4+256GB FREE on MP79. Port-in DAP waiver now up to RM200 (K2). MP69 auto-upgraded to 600GB eff 20 Aug.",
  },
  {
    date: "11 Aug",
    type: "change",
    text: "🔄 iPhone 15 & 16 now on MP79 zerolution (36M from RM75/mth for iP15, RM88/mth for iP16)",
    subtext: "iPhone 17e/17/Air also available from MP79 zerolution. iP17e 256GB RM75/mth (36M) on MP79. iP17 256GB RM100/mth (36M) on MP79. iP Air 256GB RM100/mth (36M) on MP79.",
  },
  {
    date: "11 Aug",
    type: "change",
    text: "🔄 MP99 device deals strengthened: Samsung A27/Vivo Y21/Oppo A6 FREE (24M/36M). Realme 16T FREE on MP99 36M. A37/Reno16F/Reno16/Honor600/X300FE repriced upfront.",
    subtext: "Samsung S26 Ultra + FREE 55\" TV on MP99+. Galaxy Buds 4 Pro FREE with Flip/Fold8 on MP99. Best time to upgrade customers. Effective 13 Aug – 30 Sep 2026.",
  },
  {
    date: "11 Aug",
    type: "new",
    text: "📱 Honor 500 Smart 5G: 4+256GB variant now ranging (eff 13 Aug 2026) — RRP RM1,099, FREE on MP79/89/99/109/139/199",
    subtext: "DTP RM980. DAP RM200 (all plans, 24M upfront). Device price RM0 on MP79 and above. Zerolution also available.",
  },
  {
    date: "27 Jul",
    type: "alert",
    text: "💰 K2 Port-in: Additional RM100 DAP waiver (28 Jul 2026 – 31 Jan 2027) — total DAP waiver now up to RM240",
    subtext: "Requires 3 months OLO bills (min RM60/mth excl. tax, no overdue). FL collects only residual DAP after RM100 waiver. Also: RM20 bill rebate x12 mths when switching to Maxis High Value Plan. *In-store port-in offer until 30 Sep 2026.",
  },
  {
    date: "23 Jul",
    type: "new",
    text: "📱 New: Huawei Pura 90s Pro 5G (RRP RM3,699) · Huawei Pura 90s Pro Max 5G (RRP RM4,899) — eff 23 Jul 2026",
    subtext: "Pura 90s Pro: FREE on MP169/MP199 (36M upfront). Includes FREE Huawei MatePad SE 11\" LTE (worth RM999) with Pro Max while stocks last. Maxis Exclusive model.",
  },
  {
    date: "23 Jul",
    type: "change",
    text: "🔄 iPad Air (11\" & 13\" 256GB) + iPad Pro (11\" 256GB/512GB, 13\" 256GB/512GB) — price update eff 23 Jul 2026",
    subtext: "iPad Air 11\" RRP RM4,599 (was RM3,699 Maxis price) · iPad Pro 11\" 256GB RRP RM6,399 · iPad Pro 13\" 256GB RRP RM7,699. Check updated upfront & zerolution tiers.",
  },
  {
    date: "13 Jul",
    type: "alert",
    text: "🏠 Home Device: iPad 11\" (11th Gen) 128GB & 256GB + iPad Pro 11\" (6th Gen) 256GB — RRP & Zerolution price UP eff 23 Jul 2026",
    subtext: "Sharp 75\" 4K Google TV + Soundbar bundle EOL eff 24 Jul 2026 — submit orders ASAP, while-stocks-last",
  },
  {
    date: "16 Jul",
    type: "change",
    text: "🔄 Price Down: Realme 16T 5G · Samsung Galaxy A27 5G · Vivo Y21 5G (eff 16 Jul)",
    subtext: "Realme 16T RRP RM1,399 FREE on MP99 36M · A27 RRP RM1,499 FREE on MP99 36M · Vivo Y21 RRP RM1,599 FREE on MP99 24M & 36M",
  },
  {
    date: "29 Jun",
    type: "alert",
    text: "🎁 Port-in Rebate: RM20 x 12 mths on MP99 & above · RM20 x 6 mths on MP69 (in-store walk-in)",
    subtext: "MP99+ offer: 1 Jul – 30 Sep 2026 · MP69 offer extended to 30 Sep 2026 · Not stackable with other bill rebate offers · Outbound Striker: HP50 RM10x12, HP75/MP69 RM20x6, MP99+ RM20x12",
  },
  {
    date: "9 Jul",
    type: "new",
    text: "📱 New: Oppo Reno16F 5G · Oppo Reno16 5G (eff 9 Jul)",
    subtext: "Reno16F RRP RM2,299 · Reno16 RRP RM2,999 · FREE gifts valued at RM538 (Reno 16 Gift Box, 1-yr warranty, RM100 voucher, tempered glass)",
  },
  {
    date: "3 Jul",
    type: "new",
    text: "📱 New: Realme 16T 5G · Samsung Galaxy A27 5G (eff 3 Jul)",
    subtext: "Realme 16T RRP RM1,399 · Samsung A27 RRP RM1,499 · Save up to RM1,300 on A27 with MP99",
  },
  {
    date: "2 Jul",
    type: "change",
    text: "🔄 Samsung Galaxy A07 5G: Price update eff 2 Jul · RRP RM1,029",
    subtext: "MP69 upfront: RM99 device + RM120 DAP. FREE on MP89/99/109. Apple Watch S11 now available (eff 3 Jul).",
  },
  {
    date: "26 Jun",
    type: "new",
    text: "📱 HP75 + 4G Device Rebate: Samsung A07 LTE / Realme C85 4G / Nubia V80 Max 4G FREE on HP75 24M",
    subtext: "Campaign 26 Jun – 30 Sep 2026 · RM10/mth rebate x 24M · New sign-up only · Not stackable with MNP rebate",
  },
  {
    date: "25 Jun",
    type: "change",
    text: "🔄 All iPhone 17/17e/Air/Pro/ProMax: MP69 zerolution now available (36M from RM75/mth)",
    subtext: "MFP-299 price update on all iPhone. iPhone 15 & 16 also updated with MFP-299. New Family Plan MFP-399 added.",
  },
  {
    date: "19 Jun",
    type: "alert",
    text: "⚠️ Home Device: Samsung Galaxy Tab S10 Lite — stock constraint, temporarily disabled",
    subtext: "Stop selling until further notice (eff. 19 Jun). Tab S10 Lite reprice coming 2 Jul 2026. Samsung 65\" The Frame QLED EOL eff. 19 Jun.",
  },
  {
    date: "11 Jun",
    type: "new",
    text: "📱 New: Nubia Neo 5 5G · Xiaomi 17T 5G · Xiaomi 17T Pro 5G · Honor Magic V6 5G",
    subtext: "Neo 5 RRP RM1,299 · 17T RRP RM2,499 · 17T Pro RRP RM3,199 · Magic V6 RRP RM7,699 · launch 12 Jun",
  },
  {
    date: "11 Jun",
    type: "change",
    text: "🔄 iPhone 17/17e/17Pro/17ProMax now from MP89 (upfront) · Samsung S26 series from MP89 (zero)",
    subtext: "Google Pixel 10 series & iPhone 17 series MP89 zerolution added · Oppo A6t/Vivo Y11 price down · Vivo Y21 repriced · Honor Pad 10 repriced",
  },
  {
    date: "5 Jun",
    type: "alert",
    text: "⚠️ Realme C100 5G — stock ending (EOL)",
    subtext: "No more incoming stock. Still sellable to clear existing stock — sell first.",
  },
  {
    date: "4 Jun",
    type: "new",
    text: "📱 New: Oppo A6 5G · Honor Magic V6 5G (pre-order)",
    subtext: "A6 5G RRP RM1,599 · Magic V6 RRP RM7,699 · pre-order 4 Jun, launch 12 Jun",
  },
  {
    date: "4 Jun",
    type: "change",
    text: "🔄 iPhone 17 series now from MP89 · Honor 600 Lite & A26 zerolution · Hotlink repriced",
    subtext: "C85 & V80 free on HP75 24M · Neo 5 DAP fixed · HP75 A26 5G added",
  },
  {
    date: "21 May",
    type: "new",
    text: "📱 New: Honor 500 Smart 5G · Vivo X300 FE 5G · Vivo X300 Ultra 5G",
    subtext: "Honor 500 Smart RRP RM1,099 free on MP99 · X300 FE RRP RM3,299 · X300 Ultra RRP RM6,799",
  },
  {
    date: "21 May",
    type: "change",
    text: "🔄 Honor X9d: RRP RM1,699 · Reno 15/Pro: RRP DOWN · A6t 6+256GB · Vivo X300 repriced",
    subtext: "X9d save RM300 · Reno 15 save RM200 · Reno 15 Pro save RM300 · X300 5G DAP adjusted",
  },
  {
    date: "14 May",
    type: "new",
    text: "📱 New: Realme 16 Pro+ 5G (ECEM)",
    subtext: "RRP RM2,699 · Upfront, Zero24 & Zero36 pricing live",
  },
  {
    date: "14 May",
    type: "change",
    text: "🔄 Pixel 10a/10 Pro/10 Pro XL: Device prices slashed",
    subtext: "Upfront & Zerolution monthly all DOWN effective 14 May",
  },
  {
    date: "14 May",
    type: "change",
    text: "🔄 Samsung repriced: A07 5G, S25 FE, Tab S10 Lite, Tab S11, Tab S11 Ultra, Fold7, Flip7",
    subtext: "Mix of RRP & device price changes + Zerolution added to Tab S11 lineup",
  },
  {
    date: "14 May",
    type: "change",
    text: "🔄 Hotlink: A07 LTE repriced + 24M added · Honor Pad X8b repriced",
    subtext: "A07 LTE RRP RM899 · X8b RRP RM1,199 · check updated device fees",
  },
  {
    date: "7 May",
    type: "new",
    text: "📱 New on Hotlink: Nubia Neo 5 5G & Realme C100 5G",
    subtext: "HP75 only · Neo 5: RM659/RM479 · C100: RM399/RM200",
  },
  {
    date: "7 May",
    type: "new",
    text: "📱 New: Realme C100 5G added (Maxis Postpaid)",
    subtext: "RRP RM1,099 · Available on Upfront, Zero24 & Zero36",
  },
  {
    date: "7 May",
    type: "change",
    text: "🔄 Honor X9d 5G repriced · RRP now RM1,999",
    subtext: "New Upfront 24M & 36M pricing effective 7 May",
  },
  {
    date: "7 May",
    type: "change",
    text: "🔄 Oppo Find X9s 5G: Upfront 36M added · X9 Ultra 512GB repriced",
    subtext: "GTM 7 May 2026 — check updated upfront tiers",
  },
];

export const catalog: CatalogBrand[] = [
// ── Hotlink Postpaid devices (HP45 / HP65 / HP75) ─────────────────────────
{
brand: "Hotlink",
models: [
{
model: "Samsung Galaxy A07 5G",
aliases: ["samsung", "a07", "a075g", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 1149,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 419, dap: 0, totalUpfront: 419, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 0, dap: 200, totalUpfront: 200, monthly: 66.67 }
}
}
}
}]
},
{
model: "Samsung Galaxy A07 LTE",
aliases: ["samsung", "a07", "a07lte", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 1049,
regions: {
HOTLINK: {
hotlink12: {
HP65: { devicePrice: 199, dap: 0, totalUpfront: 199, monthly: 65 },
HP75: { devicePrice: 199, dap: 0, totalUpfront: 199, monthly: 75 }
},
hotlink24: {
HP65: { devicePrice: 0, dap: 180, totalUpfront: 180, monthly: 57.50 },
HP75: { devicePrice: 0, dap: 150, totalUpfront: 150, monthly: 68.75 }
}
}
}
}]
},
{
model: "Nubia A76 5G",
aliases: ["nubia", "a76", "hotlink"],
storages: [{
storage: "8+128GB",
rrp: 899,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 79, dap: 60, totalUpfront: 139, monthly: 70 }
},
hotlink24: {
HP75: { devicePrice: 0, dap: 120, totalUpfront: 120, monthly: 70 }
}
}
}
}]
},
{
model: "Honor 500 Smart 5G",
aliases: ["honor", "honor500", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 1099,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 459, dap: 0, totalUpfront: 459, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 129, dap: 180, totalUpfront: 309, monthly: 67.50 }
}
}
}
}, {
storage: "4+256GB",
rrp: 1099,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 459, dap: 0, totalUpfront: 459, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 80, dap: 120, totalUpfront: 200, monthly: 70 }
}
}
}
}]
},
{
model: "Honor Pad X8b LTE",
aliases: ["honor", "padx8b", "x8b", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 1199,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 829, dap: 0, totalUpfront: 829, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 499, dap: 60, totalUpfront: 559, monthly: 72.50 }
}
}
}
}]
},
{
model: "Samsung Galaxy A26 5G",
aliases: ["samsung", "a26", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 1399,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 599, dap: 0, totalUpfront: 599, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 299, dap: 120, totalUpfront: 419, monthly: 70 }
}
}
}
}]},
{
model: "Honor 600 Lite 5G",
aliases: ["honor", "honor600lite", "hotlink"],
storages: [{
storage: "12+256GB",
rrp: 1499,
promo: "DAP reduced eff 9 Apr 2026.",
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 859, dap: 0, totalUpfront: 859, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 499, dap: 120, totalUpfront: 619, monthly: 70 }
}
}
}
}]
},
{
model: "Realme C85 4G",
aliases: ["realme", "c85", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 749,
regions: {
HOTLINK: {
hotlink12: {
HP65: { devicePrice: 459, dap: 0, totalUpfront: 459, monthly: 65 },
HP75: { devicePrice: 329, dap: 0, totalUpfront: 329, monthly: 75 }
},
hotlink24: {
HP65: { devicePrice: 99, dap: 180, totalUpfront: 279, monthly: 57.50 },
HP75: { devicePrice: 0, dap: 150, totalUpfront: 150, monthly: 68.75 }
}
}
}
}]
},
{
model: "Nubia V80 Max 4G",
aliases: ["nubia", "v80max", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 799,
regions: {
HOTLINK: {
hotlink12: {
HP65: { devicePrice: 459, dap: 0, totalUpfront: 459, monthly: 65 },
HP75: { devicePrice: 329, dap: 0, totalUpfront: 329, monthly: 75 }
},
hotlink24: {
HP65: { devicePrice: 99, dap: 180, totalUpfront: 279, monthly: 57.50 },
HP75: { devicePrice: 0, dap: 150, totalUpfront: 150, monthly: 68.75 }
}
}
}
}]
},
{
model: "Vivo Y11d 4G",
aliases: ["vivo", "y11d", "hotlink"],
storages: [{
storage: "4+128GB",
rrp: 599,
regions: {
HOTLINK: {
hotlink12: {
HP65: { devicePrice: 199, dap: 0, totalUpfront: 199, monthly: 65 },
HP75: { devicePrice: 199, dap: 0, totalUpfront: 199, monthly: 75 }
}
}
}
}]
},
{
model: "Vivo Y11 5G",
aliases: ["vivo", "y11", "hotlink"],
storages: [{
storage: "4+256GB",
rrp: 1199,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 659, dap: 0, totalUpfront: 659, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 299, dap: 180, totalUpfront: 479, monthly: 67.50 }
}
}
}
}]
},
{
model: "Oppo A6t 5G",
aliases: ["oppo", "a6t", "hotlink"],
storages: [{
storage: "4+256GB",
rrp: 1299,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 689, dap: 0, totalUpfront: 689, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 349, dap: 160, totalUpfront: 509, monthly: 68.33 }
}
}
}
}]
},
{
model: "Realme C100 5G",
aliases: ["realme", "c100", "hotlink"],
eol: true,
storages: [{
storage: "4+256GB",
rrp: 1299,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 619, dap: 0, totalUpfront: 619, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 299, dap: 180, totalUpfront: 479, monthly: 67.5 }
}
}
}
}]
},
{
model: "Nubia Neo 5 5G",
aliases: ["nubia", "neo5", "hotlink"],
storages: [{
storage: "8+256GB",
rrp: 1299,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 659, dap: 0, totalUpfront: 659, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 299, dap: 120, totalUpfront: 419, monthly: 70 }
}
}
}
}]
},
{
model: "Nubia A77 5G",
aliases: ["nubia", "a77", "hotlink"],
storages: [{
storage: "6+128GB",
rrp: 1099,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 459, dap: 0, totalUpfront: 459, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 69, dap: 150, totalUpfront: 219, monthly: 68.75 }
}
}
}
}]
},
{
model: "Redmi Note 17 5G",
aliases: ["xiaomi", "redminote17", "hotlink"],
storages: [{
storage: "6+256GB",
rrp: 1199,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 639, dap: 0, totalUpfront: 639, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 279, dap: 280, totalUpfront: 559, monthly: 63.33 }
}
}
}
}]
},
{
model: "Honor 600S 5G",
aliases: ["honor", "600s", "hotlink"],
storages: [{
storage: "4+256GB",
rrp: 1299,
promo: "NEW on HP75 eff 8 Oct 2026. Extended 1-year warranty worth RM99 (automatic once activated).",
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 619, dap: 0, totalUpfront: 619, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 279, dap: 100, totalUpfront: 379, monthly: 70.83 }
}
}
}
}]
},
{
model: "Lenovo Tab Poplar 4G",
aliases: ["lenovo", "tab", "poplar", "tablet", "hotlink"],
storages: [{
storage: "4+128GB",
rrp: 849,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 409, dap: 0, totalUpfront: 409, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 59, dap: 240, totalUpfront: 299, monthly: 65 }
}
}
}
}]
},
{
model: "Oppo A6x 5G",
aliases: ["oppo", "a6x", "hotlink"],
storages: [{
storage: "4+128GB",
rrp: 1099,
regions: {
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 599, dap: 0, totalUpfront: 599, monthly: 75 }
},
hotlink24: {
                HP75: { devicePrice: 199, dap: 80, totalUpfront: 279, monthly: 68.75 }
              }
}
}
}]
}
]
},

{
brand: "Apple",
models: [
{
model: "iPhone 15",
aliases: ["iphone", "ip15"],
storages: [
{
  storage: "128GB",
  rrp: 2999,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: 2346, dap: 240, totalUpfront: 2586 },
        MP89: { devicePrice: 2298, dap: 360, totalUpfront: 2658 },
        MP99: { devicePrice: 2250, dap: 480, totalUpfront: 2730 },
        MP109: { devicePrice: 2202, dap: 480, totalUpfront: 2682 },
        MP139: { devicePrice: 2058, dap: 1200, totalUpfront: 3258 },
        MP169: { devicePrice: 1914, dap: 2400, totalUpfront: 4314 },
        MP199: { devicePrice: 1770, dap: 2400, totalUpfront: 4170 }
      },
      upfront36: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: 2157, dap: 360, totalUpfront: 2517 },
        MP89: { devicePrice: 2085, dap: 360, totalUpfront: 2445 },
        MP99: { devicePrice: 2013, dap: 480, totalUpfront: 2493 },
        MP109: { devicePrice: 1941, dap: 480, totalUpfront: 2421 },
        MP139: { devicePrice: 1224, dap: 1200, totalUpfront: 2424 },
        MP169: { devicePrice: 0, dap: 2400, totalUpfront: 2400 },
        MP199: { devicePrice: 0, dap: 2400, totalUpfront: 2400 }
      },
      zero24: {
        MP48: { monthly: 124, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 113, dapLabel: "Check ECC" },
        MP89: { monthly: 113, dapLabel: "Check ECC" },
        MP99: { monthly: 113, dapLabel: "Check ECC" },
        MP109: { monthly: 113, dapLabel: "Check ECC" },
        MP139: { monthly: 99, dapLabel: "Check ECC" },
        MP169: { monthly: 96, dapLabel: "Check ECC" },
        MP199: { monthly: 93, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 83, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 75, dapLabel: "Check ECC" },
        MP89: { monthly: 75, dapLabel: "Check ECC" },
        MP99: { monthly: 75, dapLabel: "Check ECC" },
        MP109: { monthly: 75, dapLabel: "Check ECC" },
        MP139: { monthly: 61, dapLabel: "Check ECC" },
        MP169: { monthly: 58, dapLabel: "Check ECC" },
        MP199: { monthly: 55, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "iPhone 16e",
aliases: ["iphone", "ip16e"],
storages: [
{
storage: "128GB",
        rrp: 2999,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: 1684, dap: 840, totalUpfront: 2524 },
MP79: { devicePrice: 1636, dap: 840, totalUpfront: 2476 },
              MP89: { devicePrice: 1636, dap: 840, totalUpfront: 2476 },
              MP99: { devicePrice: 1540, dap: 960, totalUpfront: 2500 },
              MP109: { devicePrice: 1492, dap: 960, totalUpfront: 2452 },
              MP139: { devicePrice: 1348, dap: 1080, totalUpfront: 2428 },
              MP169: { devicePrice: 1204, dap: 1200, totalUpfront: 2404 },
              MP199: { devicePrice: 1060, dap: 1340, totalUpfront: 2400 }
            },
            zero24: {
                            MP48: { monthly: 96, dapLabel: "NA" },
              MP69: { monthly: 85, dapLabel: "Check ECC" },
MP79: { monthly: 85, dapLabel: "Check ECC" },
              MP89: { monthly: 85, dapLabel: "Check ECC" },
              MP99: { monthly: 85, dapLabel: "Check ECC" },
              MP109: { monthly: 85, dapLabel: "Check ECC" },
              MP139: { monthly: 71, dapLabel: "Check ECC" },
              MP169: { monthly: 68, dapLabel: "Check ECC" },
              MP199: { monthly: 65, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 64, dapLabel: "NA" },
              MP69: { monthly: 56, dapLabel: "Check ECC" },
MP79: { monthly: 56, dapLabel: "Check ECC" },
              MP89: { monthly: 56, dapLabel: "Check ECC" },
              MP99: { monthly: 56, dapLabel: "Check ECC" },
              MP109: { monthly: 56, dapLabel: "Check ECC" },
              MP139: { monthly: 42, dapLabel: "Check ECC" },
              MP169: { monthly: 39, dapLabel: "Check ECC" },
              MP199: { monthly: 36, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "256GB",
rrp: 3499,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 2139, dap: 840, totalUpfront: 2979 },
MP79: { devicePrice: 2091, dap: 840, totalUpfront: 2931 },
MP89: { devicePrice: 2091, dap: 840, totalUpfront: 2931 },
MP99: { devicePrice: 1995, dap: 960, totalUpfront: 2955 },
MP109: { devicePrice: 1947, dap: 960, totalUpfront: 2907 },
MP139: { devicePrice: 1803, dap: 1080, totalUpfront: 2883 },
MP169: { devicePrice: 1659, dap: 1200, totalUpfront: 2859 },
MP199: { devicePrice: 1515, dap: 1340, totalUpfront: 2855 }
},
            zero24: {
              MP48: { monthly: 117, dapLabel: "NA" },
              MP69: { monthly: 104, dapLabel: "Check ECC" },
MP79: { monthly: 104, dapLabel: "Check ECC" },
              MP89: { monthly: 104, dapLabel: "Check ECC" },
              MP99: { monthly: 104, dapLabel: "Check ECC" },
              MP109: { monthly: 104, dapLabel: "Check ECC" },
              MP139: { monthly: 90, dapLabel: "Check ECC" },
              MP169: { monthly: 87, dapLabel: "Check ECC" },
              MP199: { monthly: 84, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 78, dapLabel: "NA" },
              MP69: { monthly: 69, dapLabel: "Check ECC" },
MP79: { monthly: 69, dapLabel: "Check ECC" },
              MP89: { monthly: 69, dapLabel: "Check ECC" },
              MP99: { monthly: 69, dapLabel: "Check ECC" },
              MP109: { monthly: 69, dapLabel: "Check ECC" },
              MP139: { monthly: 55, dapLabel: "Check ECC" },
              MP169: { monthly: 52, dapLabel: "Check ECC" },
              MP199: { monthly: 49, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "512GB",
rrp: 4499,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 3048, dap: 840, totalUpfront: 3888 },
MP79: { devicePrice: 3000, dap: 840, totalUpfront: 3840 },
MP89: { devicePrice: 3000, dap: 840, totalUpfront: 3840 },
MP99: { devicePrice: 2904, dap: 960, totalUpfront: 3864 },
MP109: { devicePrice: 2856, dap: 960, totalUpfront: 3816 },
MP139: { devicePrice: 2712, dap: 1080, totalUpfront: 3792 },
MP169: { devicePrice: 2568, dap: 1200, totalUpfront: 3768 },
MP199: { devicePrice: 2424, dap: 1340, totalUpfront: 3764 }
},
            zero24: {
              MP48: { monthly: 159, dapLabel: "NA" },
              MP69: { monthly: 142, dapLabel: "Check ECC" },
MP79: { monthly: 142, dapLabel: "Check ECC" },
              MP89: { monthly: 142, dapLabel: "Check ECC" },
              MP99: { monthly: 142, dapLabel: "Check ECC" },
              MP109: { monthly: 142, dapLabel: "Check ECC" },
              MP139: { monthly: 128, dapLabel: "Check ECC" },
              MP169: { monthly: 125, dapLabel: "Check ECC" },
              MP199: { monthly: 122, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 105, dapLabel: "NA" },
              MP69: { monthly: 94, dapLabel: "Check ECC" },
MP79: { monthly: 94, dapLabel: "Check ECC" },
              MP89: { monthly: 94, dapLabel: "Check ECC" },
              MP99: { monthly: 94, dapLabel: "Check ECC" },
              MP109: { monthly: 94, dapLabel: "Check ECC" },
              MP139: { monthly: 80, dapLabel: "Check ECC" },
              MP169: { monthly: 77, dapLabel: "Check ECC" },
              MP199: { monthly: 74, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "iPhone 16",
aliases: ["iphone", "ip16"],
storages: [
{
storage: "128GB",
rrp: 3799,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 2509, dap: 480, totalUpfront: 2989 },
MP79: { devicePrice: 3074, dap: 240, totalUpfront: 3314 },
MP89: { devicePrice: 3026, dap: 240, totalUpfront: 3266 },
MP99: { devicePrice: 2978, dap: 240, totalUpfront: 3218 },
MP109: { devicePrice: 2930, dap: 240, totalUpfront: 3170 },
MP139: { devicePrice: 2786, dap: 360, totalUpfront: 3146 },
MP169: { devicePrice: 2642, dap: 480, totalUpfront: 3122 },
MP199: { devicePrice: 2498, dap: 600, totalUpfront: 3098 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: 2885, dap: 420, totalUpfront: 3305 },
            MP89: { devicePrice: 2813, dap: 420, totalUpfront: 3233 },
            MP99: { devicePrice: 2741, dap: 420, totalUpfront: 3161 },
            MP109: { devicePrice: 2669, dap: 420, totalUpfront: 3089 },
            MP139: { devicePrice: 1952, dap: 1120, totalUpfront: 3072 },
            MP169: { devicePrice: 1385, dap: 1680, totalUpfront: 3065 },
            MP199: { devicePrice: 0, dap: 3050, totalUpfront: 3050 }
          },
            zero24: {
              MP48: { monthly: 158, dapLabel: "NA" },
              MP69: { monthly: 132, dapLabel: "Check ECC" },
MP79: { monthly: 143, dapLabel: "Check ECC" },
              MP89: { monthly: 143, dapLabel: "Check ECC" },
              MP99: { monthly: 143, dapLabel: "Check ECC" },
              MP109: { monthly: 143, dapLabel: "Check ECC" },
              MP139: { monthly: 130, dapLabel: "Check ECC" },
              MP169: { monthly: 127, dapLabel: "Check ECC" },
              MP199: { monthly: 124, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 105, dapLabel: "NA" },
              MP69: { monthly: 88, dapLabel: "Check ECC" },
MP79: { monthly: 100, dapLabel: "Check ECC" },
              MP89: { monthly: 100, dapLabel: "Check ECC" },
              MP99: { monthly: 95, dapLabel: "Check ECC" },
              MP109: { monthly: 95, dapLabel: "Check ECC" },
              MP139: { monthly: 82, dapLabel: "Check ECC" },
              MP169: { monthly: 79, dapLabel: "Check ECC" },
              MP199: { monthly: 76, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "iPhone 16 Plus",
aliases: ["iphone", "ip16plus"],
storages: [
{
storage: "128GB",
rrp: 4499,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 3142, dap: 600, totalUpfront: 3742 },
MP89: { devicePrice: 3094, dap: 600, totalUpfront: 3694 },
MP99: { devicePrice: 2998, dap: 720, totalUpfront: 3718 },
MP109: { devicePrice: 2950, dap: 720, totalUpfront: 3670 },
MP139: { devicePrice: 2806, dap: 840, totalUpfront: 3646 },
MP169: { devicePrice: 2662, dap: 960, totalUpfront: 3622 },
MP199: { devicePrice: 2518, dap: 1080, totalUpfront: 3598 }
},
zero24: {
MP48: { monthly: 161, dapLabel: "NA" },
MP69: { monthly: 144, dapLabel: "Check ECC" },
MP89: { monthly: 144, dapLabel: "Check ECC" },
MP99: { monthly: 144, dapLabel: "Check ECC" },
MP109: { monthly: 144, dapLabel: "Check ECC" },
MP139: { monthly: 130, dapLabel: "Check ECC" },
MP169: { monthly: 127, dapLabel: "Check ECC" },
MP199: { monthly: 124, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 106, dapLabel: "NA" },
MP69: { monthly: 95, dapLabel: "Check ECC" },
MP89: { monthly: 95, dapLabel: "Check ECC" },
MP99: { monthly: 95, dapLabel: "Check ECC" },
MP109: { monthly: 95, dapLabel: "Check ECC" },
MP139: { monthly: 81, dapLabel: "Check ECC" },
MP169: { monthly: 78, dapLabel: "Check ECC" },
MP199: { monthly: 75, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "iPhone 17e",
aliases: ["iphone", "ip17e"],
storages: [
{
storage: "256GB",
rrp: 3299,
            promo: "Free from MP169 (36M). Or RM1,941 on MP109 (36M). Save RM1,058.",
regions: {
ECEM: {
upfront36: {
MP79: { devicePrice: 2430, dap: 480, totalUpfront: 2910 },
MP89: { devicePrice: 2358, dap: 480, totalUpfront: 2838 },
MP99: { devicePrice: 2286, dap: 480, totalUpfront: 2766 },
MP109: { devicePrice: 2214, dap: 480, totalUpfront: 2694 },
MP139: { devicePrice: 1497, dap: 1180, totalUpfront: 2677 },
MP169: { devicePrice: 930, dap: 1740, totalUpfront: 2670 },
MP199: { devicePrice: 0, dap: 2640, totalUpfront: 2640 }
},
upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP79: { devicePrice: 2619, dap: 240, totalUpfront: 2859 },
              MP89: { devicePrice: 2571, dap: 240, totalUpfront: 2811 },
              MP99: { devicePrice: 2523, dap: 240, totalUpfront: 2763 },
              MP109: { devicePrice: 2475, dap: 240, totalUpfront: 2715 },
              MP139: { devicePrice: 2331, dap: 360, totalUpfront: 2691 },
              MP169: { devicePrice: 2187, dap: 480, totalUpfront: 2667 },
              MP199: { devicePrice: 2043, dap: 600, totalUpfront: 2643 }
            },
            zero24: {
              MP48: { monthly: 137, dapLabel: "NA" },
              MP69: { monthly: 82, dapLabel: "Check ECC" },
              MP79: { monthly: 124, dapLabel: "Check ECC" },
              MP89: { monthly: 124, dapLabel: "Check ECC" },
MP99: { monthly: 124, dapLabel: "Check ECC" },
MP109: { monthly: 124, dapLabel: "Check ECC" },
MP139: { monthly: 111, dapLabel: "Check ECC" },
MP169: { monthly: 108, dapLabel: "Check ECC" },
MP199: { monthly: 105, dapLabel: "Check ECC" }
},
            zero36: {
              MP48: { monthly: 91, dapLabel: "NA" },
              MP69: { monthly: 55, dapLabel: "Check ECC" },
              MP79: { monthly: 87, dapLabel: "Check ECC" },
              MP89: { monthly: 87, dapLabel: "Check ECC" },
              MP99: { monthly: 87, dapLabel: "Check ECC" },
              MP109: { monthly: 87, dapLabel: "Check ECC" },
              MP139: { monthly: 69, dapLabel: "Check ECC" },
              MP169: { monthly: 66, dapLabel: "Check ECC" },
              MP199: { monthly: 63, dapLabel: "Check ECC" }
            }
          }
        }
      },
      {
        storage: "512GB",
        rrp: 4299,
        regions: {
          ECEM: {
            upfront36: {
              MP79: { devicePrice: 3339, dap: 480, totalUpfront: 3819 },
MP89: { devicePrice: 3267, dap: 480, totalUpfront: 3747 },
MP99: { devicePrice: 3195, dap: 480, totalUpfront: 3675 },
              MP109: { devicePrice: 3123, dap: 480, totalUpfront: 3603 },
              MP139: { devicePrice: 2406, dap: 1180, totalUpfront: 3586 },
              MP169: { devicePrice: 1839, dap: 1740, totalUpfront: 3579 },
              MP199: { devicePrice: 0, dap: 3540, totalUpfront: 3540 }
            },
                        upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP79: { devicePrice: 3528, dap: 240, totalUpfront: 3768 },
              MP89: { devicePrice: 3480, dap: 240, totalUpfront: 3720 },
              MP99: { devicePrice: 3432, dap: 240, totalUpfront: 3672 },
              MP109: { devicePrice: 3384, dap: 240, totalUpfront: 3624 },
              MP139: { devicePrice: 3240, dap: 360, totalUpfront: 3600 },
              MP169: { devicePrice: 3096, dap: 480, totalUpfront: 3576 },
              MP199: { devicePrice: 2952, dap: 600, totalUpfront: 3552 }
            },
            zero24: {
              MP48: { monthly: 179, dapLabel: "NA" },
              MP69: { monthly: 124, dapLabel: "Check ECC" },
              MP79: { monthly: 162, dapLabel: "Check ECC" },
              MP89: { monthly: 162, dapLabel: "Check ECC" },
              MP99: { monthly: 162, dapLabel: "Check ECC" },
              MP109: { monthly: 162, dapLabel: "Check ECC" },
              MP139: { monthly: 148, dapLabel: "Check ECC" },
              MP169: { monthly: 145, dapLabel: "Check ECC" },
              MP199: { monthly: 142, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 119, dapLabel: "NA" },
              MP69: { monthly: 83, dapLabel: "Check ECC" },
              MP79: { monthly: 113, dapLabel: "Check ECC" },
              MP89: { monthly: 113, dapLabel: "Check ECC" },
              MP99: { monthly: 113, dapLabel: "Check ECC" },
              MP109: { monthly: 113, dapLabel: "Check ECC" },
              MP139: { monthly: 94, dapLabel: "Check ECC" },
              MP169: { monthly: 91, dapLabel: "Check ECC" },
              MP199: { monthly: 88, dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
  {
    model: "iPhone 17",
aliases: ["iphone", "ip17"],
storages: [
{
storage: "256GB",
rrp: 4299,
            promo: "Now FREE with MP199 (36M upfront).",
regions: {
ECEM: {
upfront36: {
MP79: { devicePrice: 3339, dap: 480, totalUpfront: 3819 },
MP89: { devicePrice: 3267, dap: 480, totalUpfront: 3747 },
MP99: { devicePrice: 3195, dap: 480, totalUpfront: 3675 },
MP109: { devicePrice: 3123, dap: 480, totalUpfront: 3603 },
MP139: { devicePrice: 2406, dap: 1180, totalUpfront: 3586 },
MP169: { devicePrice: 1839, dap: 1740, totalUpfront: 3579 },
MP199: { devicePrice: 0, dap: 3540, totalUpfront: 3540 }
},
upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP79: { devicePrice: 3528, dap: 240, totalUpfront: 3768 },
              MP89: { devicePrice: 3480, dap: 240, totalUpfront: 3720 },
              MP99: { devicePrice: 3432, dap: 240, totalUpfront: 3672 },
              MP109: { devicePrice: 3384, dap: 240, totalUpfront: 3624 },
              MP139: { devicePrice: 3240, dap: 360, totalUpfront: 3600 },
              MP169: { devicePrice: 3096, dap: 480, totalUpfront: 3576 },
              MP199: { devicePrice: 2952, dap: 600, totalUpfront: 3552 }
            },
            zero24: {
              MP48: { monthly: 179, dapLabel: "NA" },
              MP69: { monthly: 124, dapLabel: "Check ECC" },
              MP79: { monthly: 162, dapLabel: "Check ECC" },
              MP89: { monthly: 162, dapLabel: "Check ECC" },
              MP99: { monthly: 162, dapLabel: "Check ECC" },
              MP109: { monthly: 162, dapLabel: "Check ECC" },
              MP139: { monthly: 148, dapLabel: "Check ECC" },
              MP169: { monthly: 145, dapLabel: "Check ECC" },
              MP199: { monthly: 142, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 119, dapLabel: "NA" },
              MP69: { monthly: 83, dapLabel: "Check ECC" },
              MP79: { monthly: 113, dapLabel: "Check ECC" },
              MP89: { monthly: 113, dapLabel: "Check ECC" },
              MP99: { monthly: 113, dapLabel: "Check ECC" },
              MP109: { monthly: 113, dapLabel: "Check ECC" },
              MP139: { monthly: 94, dapLabel: "Check ECC" },
              MP169: { monthly: 91, dapLabel: "Check ECC" },
              MP199: { monthly: 88, dapLabel: "Check ECC" }
            }
          }
        }
      },
      {
        storage: "512GB",
        rrp: 5299,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP79: { devicePrice: 4437, dap: 240, totalUpfront: 4677 },
              MP89: { devicePrice: 4389, dap: 240, totalUpfront: 4629 },
              MP99: { devicePrice: 4341, dap: 240, totalUpfront: 4581 },
              MP109: { devicePrice: 4293, dap: 240, totalUpfront: 4533 },
              MP139: { devicePrice: 4149, dap: 360, totalUpfront: 4509 },
              MP169: { devicePrice: 4005, dap: 480, totalUpfront: 4485 },
              MP199: { devicePrice: 3861, dap: 600, totalUpfront: 4461 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: 4248, dap: 480, totalUpfront: 4728 },
            MP89: { devicePrice: 4176, dap: 480, totalUpfront: 4656 },
            MP99: { devicePrice: 4104, dap: 480, totalUpfront: 4584 },
            MP109: { devicePrice: 4032, dap: 480, totalUpfront: 4512 },
            MP139: { devicePrice: 3315, dap: 1180, totalUpfront: 4495 },
            MP169: { devicePrice: 2748, dap: 1740, totalUpfront: 4488 },
            MP199: { devicePrice: 1599, dap: 2880, totalUpfront: 4479 }
          },
            zero24: {
              MP48: { monthly: 220, dapLabel: "NA" },
              MP69: { monthly: 166, dapLabel: "Check ECC" },
              MP79: { monthly: 200, dapLabel: "Check ECC" },
              MP89: { monthly: 200, dapLabel: "Check ECC" },
              MP99: { monthly: 200, dapLabel: "Check ECC" },
              MP109: { monthly: 200, dapLabel: "Check ECC" },
              MP139: { monthly: 186, dapLabel: "Check ECC" },
              MP169: { monthly: 183, dapLabel: "Check ECC" },
              MP199: { monthly: 180, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 147, dapLabel: "NA" },
              MP69: { monthly: 110, dapLabel: "Check ECC" },
              MP79: { monthly: 140, dapLabel: "Check ECC" },
              MP89: { monthly: 140, dapLabel: "Check ECC" },
              MP99: { monthly: 140, dapLabel: "Check ECC" },
              MP109: { monthly: 140, dapLabel: "Check ECC" },
              MP139: { monthly: 119, dapLabel: "Check ECC" },
              MP169: { monthly: 116, dapLabel: "Check ECC" },
              MP199: { monthly: 113, dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
  {
    model: "iPhone Air",
aliases: ["iphone", "ipair"],
storages: [
{
storage: "256GB",
rrp: 5299,
regions: {
ECEM: {
          upfront: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: 3255, dap: 960, totalUpfront: 4215 },
            MP89: { devicePrice: 3207, dap: 960, totalUpfront: 4167 },
            MP99: { devicePrice: 3159, dap: 960, totalUpfront: 4119 },
            MP109: { devicePrice: 3111, dap: 960, totalUpfront: 4071 },
            MP139: { devicePrice: 2967, dap: 1080, totalUpfront: 4047 },
            MP169: { devicePrice: 2823, dap: 1200, totalUpfront: 4023 },
            MP199: { devicePrice: 2679, dap: 1320, totalUpfront: 3999 }
          },
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: 3066, dap: 1300, totalUpfront: 4366 },
            MP89: { devicePrice: 2994, dap: 1300, totalUpfront: 4294 },
            MP99: { devicePrice: 2922, dap: 1300, totalUpfront: 4222 },
            MP109: { devicePrice: 2850, dap: 1300, totalUpfront: 4150 },
            MP139: { devicePrice: 2293, dap: 1800, totalUpfront: 4093 },
            MP169: { devicePrice: 1483, dap: 2600, totalUpfront: 4083 },
            MP199: { devicePrice: 0, dap: 4000, totalUpfront: 4000 }
          },
          zero24: {
            MP48: { monthly: 170, dapLabel: "NA" },
            MP69: { monthly: 128, dapLabel: "Check ECC" },
            MP79: { monthly: 151, dapLabel: "Check ECC" },
            MP89: { monthly: 151, dapLabel: "Check ECC" },
            MP99: { monthly: 151, dapLabel: "Check ECC" },
            MP109: { monthly: 151, dapLabel: "Check ECC" },
            MP139: { monthly: 137, dapLabel: "Check ECC" },
            MP169: { monthly: 134, dapLabel: "Check ECC" },
            MP199: { monthly: 131, dapLabel: "Check ECC" }
          },
          zero36: {
            MP48: { monthly: 112, dapLabel: "NA" },
            MP69: { monthly: 84, dapLabel: "Check ECC" },
            MP79: { monthly: 100, dapLabel: "Check ECC" },
            MP89: { monthly: 100, dapLabel: "Check ECC" },
            MP99: { monthly: 100, dapLabel: "Check ECC" },
            MP109: { monthly: 100, dapLabel: "Check ECC" },
            MP139: { monthly: 86, dapLabel: "Check ECC" },
            MP169: { monthly: 83, dapLabel: "Check ECC" },
            MP199: { monthly: 80, dapLabel: "Check ECC" }
          }
        }
      }
    },
    {
      storage: "512GB",
      rrp: 6299,
      regions: {
        ECEM: {
          upfront: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: 4164, dap: 960, totalUpfront: 5124 },
MP89: { devicePrice: 4116, dap: 960, totalUpfront: 5076 },
MP99: { devicePrice: 4068, dap: 960, totalUpfront: 5028 },
MP109: { devicePrice: 4020, dap: 960, totalUpfront: 4980 },
MP139: { devicePrice: 3876, dap: 1080, totalUpfront: 4956 },
MP169: { devicePrice: 3732, dap: 1200, totalUpfront: 4932 },
MP199: { devicePrice: 3588, dap: 1320, totalUpfront: 4908 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: 3975, dap: 1300, totalUpfront: 5275 },
            MP89: { devicePrice: 3903, dap: 1300, totalUpfront: 5203 },
            MP99: { devicePrice: 3831, dap: 1300, totalUpfront: 5131 },
            MP109: { devicePrice: 3759, dap: 1300, totalUpfront: 5059 },
            MP139: { devicePrice: 3202, dap: 1800, totalUpfront: 5002 },
            MP169: { devicePrice: 2392, dap: 2600, totalUpfront: 4992 },
            MP199: { devicePrice: 1480, dap: 3480, totalUpfront: 4960 }
          },
zero24: {
MP48: { monthly: 211, dapLabel: "NA" },
MP69: { monthly: 169, dapLabel: "Check ECC" },
MP79: { monthly: 189, dapLabel: "Check ECC" },
MP89: { monthly: 189, dapLabel: "Check ECC" },
MP99: { monthly: 189, dapLabel: "Check ECC" },
MP109: { monthly: 189, dapLabel: "Check ECC" },
MP139: { monthly: 175, dapLabel: "Check ECC" },
MP169: { monthly: 172, dapLabel: "Check ECC" },
MP199: { monthly: 169, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 140, dapLabel: "NA" },
MP69: { monthly: 112, dapLabel: "Check ECC" },
MP79: { monthly: 125, dapLabel: "Check ECC" },
MP89: { monthly: 125, dapLabel: "Check ECC" },
MP99: { monthly: 125, dapLabel: "Check ECC" },
MP109: { monthly: 125, dapLabel: "Check ECC" },
MP139: { monthly: 111, dapLabel: "Check ECC" },
MP169: { monthly: 108, dapLabel: "Check ECC" },
MP199: { monthly: 105, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "1TB",
rrp: 8299,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 5073, dap: 960, totalUpfront: 6033 },
MP89: { devicePrice: 5025, dap: 960, totalUpfront: 5985 },
MP99: { devicePrice: 4977, dap: 960, totalUpfront: 5937 },
MP109: { devicePrice: 4929, dap: 960, totalUpfront: 5889 },
MP139: { devicePrice: 4785, dap: 1080, totalUpfront: 5865 },
MP169: { devicePrice: 4641, dap: 1200, totalUpfront: 5841 },
MP199: { devicePrice: 4497, dap: 1320, totalUpfront: 5817 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: 4884, dap: 1300, totalUpfront: 6184 },
            MP89: { devicePrice: 4812, dap: 1300, totalUpfront: 6112 },
            MP99: { devicePrice: 4740, dap: 1300, totalUpfront: 6040 },
            MP109: { devicePrice: 4668, dap: 1300, totalUpfront: 5968 },
            MP139: { devicePrice: 4111, dap: 1800, totalUpfront: 5911 },
            MP169: { devicePrice: 3301, dap: 2600, totalUpfront: 5901 },
            MP199: { devicePrice: 2389, dap: 3480, totalUpfront: 5869 }
          },
zero24: {
MP48: { monthly: 253, dapLabel: "NA" },
MP69: { monthly: 211, dapLabel: "Check ECC" },
MP79: { monthly: 227, dapLabel: "Check ECC" },
MP89: { monthly: 227, dapLabel: "Check ECC" },
MP99: { monthly: 227, dapLabel: "Check ECC" },
MP109: { monthly: 227, dapLabel: "Check ECC" },
MP139: { monthly: 213, dapLabel: "Check ECC" },
MP169: { monthly: 210, dapLabel: "Check ECC" },
MP199: { monthly: 207, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 168, dapLabel: "NA" },
MP69: { monthly: 140, dapLabel: "Check ECC" },
MP79: { monthly: 150, dapLabel: "Check ECC" },
MP89: { monthly: 150, dapLabel: "Check ECC" },
MP99: { monthly: 150, dapLabel: "Check ECC" },
MP109: { monthly: 150, dapLabel: "Check ECC" },
MP139: { monthly: 136, dapLabel: "Check ECC" },
MP169: { monthly: 133, dapLabel: "Check ECC" },
MP199: { monthly: 130, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "iPhone 17 Pro",
aliases: ["iphone", "ip17pro"],
storages: [
{
storage: "256GB",
rrp: 5499,
regions: {
ECEM: {
upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 4177, dap: 360, totalUpfront: 4537 },
              MP89: { devicePrice: 4129, dap: 360, totalUpfront: 4489 },
              MP99: { devicePrice: 4081, dap: 360, totalUpfront: 4441 },
              MP109: { devicePrice: 4033, dap: 360, totalUpfront: 4393 },
              MP139: { devicePrice: 3889, dap: 480, totalUpfront: 4369 },
              MP169: { devicePrice: 3745, dap: 600, totalUpfront: 4345 },
              MP199: { devicePrice: 3601, dap: 720, totalUpfront: 4321 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 3926, dap: 600, totalUpfront: 4526 },
            MP109: { devicePrice: 3854, dap: 600, totalUpfront: 4454 },
            MP139: { devicePrice: 3137, dap: 1300, totalUpfront: 4437 },
            MP169: { devicePrice: 2570, dap: 1860, totalUpfront: 4430 },
            MP199: { devicePrice: 1499, dap: 2880, totalUpfront: 4379 }
          },
zero24: {
MP48: { monthly: 211, dapLabel: "NA" },
MP69: { monthly: 187, dapLabel: "Check ECC" },
MP79: { monthly: 190, dapLabel: "Check ECC" },
MP89: { monthly: 190, dapLabel: "Check ECC" },
MP99: { monthly: 190, dapLabel: "Check ECC" },
MP109: { monthly: 190, dapLabel: "Check ECC" },
MP139: { monthly: 176, dapLabel: "Check ECC" },
MP169: { monthly: 173, dapLabel: "Check ECC" },
MP199: { monthly: 170, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 140, dapLabel: "NA" },
MP69: { monthly: 124, dapLabel: "Check ECC" },
MP79: { monthly: 126, dapLabel: "Check ECC" },
MP89: { monthly: 126, dapLabel: "Check ECC" },
MP99: { monthly: 126, dapLabel: "Check ECC" },
MP109: { monthly: 126, dapLabel: "Check ECC" },
MP139: { monthly: 112, dapLabel: "Check ECC" },
MP169: { monthly: 109, dapLabel: "Check ECC" },
MP199: { monthly: 106, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "512GB",
rrp: 6499,
regions: {
ECEM: {
upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 5086, dap: 360, totalUpfront: 5446 },
              MP89: { devicePrice: 5038, dap: 360, totalUpfront: 5398 },
              MP99: { devicePrice: 4990, dap: 360, totalUpfront: 5350 },
              MP109: { devicePrice: 4942, dap: 360, totalUpfront: 5302 },
              MP139: { devicePrice: 4798, dap: 480, totalUpfront: 5278 },
              MP169: { devicePrice: 4654, dap: 600, totalUpfront: 5254 },
              MP199: { devicePrice: 4510, dap: 720, totalUpfront: 5230 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 4835, dap: 600, totalUpfront: 5435 },
            MP109: { devicePrice: 4763, dap: 600, totalUpfront: 5363 },
            MP139: { devicePrice: 4046, dap: 1300, totalUpfront: 5346 },
            MP169: { devicePrice: 3479, dap: 1860, totalUpfront: 5339 },
            MP199: { devicePrice: 2399, dap: 2880, totalUpfront: 5279 }
          },
zero24: {
MP48: { monthly: 252, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 228, dapLabel: "Check ECC" },
MP89: { monthly: 228, dapLabel: "Check ECC" },
MP99: { monthly: 228, dapLabel: "Check ECC" },
MP109: { monthly: 228, dapLabel: "Check ECC" },
MP139: { monthly: 214, dapLabel: "Check ECC" },
MP169: { monthly: 211, dapLabel: "Check ECC" },
MP199: { monthly: 208, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 168, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 152, dapLabel: "Check ECC" },
MP89: { monthly: 152, dapLabel: "Check ECC" },
MP99: { monthly: 152, dapLabel: "Check ECC" },
MP109: { monthly: 152, dapLabel: "Check ECC" },
MP139: { monthly: 138, dapLabel: "Check ECC" },
MP169: { monthly: 135, dapLabel: "Check ECC" },
MP199: { monthly: 132, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "1TB",
rrp: 7499,
regions: {
ECEM: {
upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 5995, dap: 360, totalUpfront: 6355 },
              MP89: { devicePrice: 5947, dap: 360, totalUpfront: 6307 },
              MP99: { devicePrice: 5899, dap: 360, totalUpfront: 6259 },
              MP109: { devicePrice: 5851, dap: 360, totalUpfront: 6211 },
              MP139: { devicePrice: 5707, dap: 480, totalUpfront: 6187 },
              MP169: { devicePrice: 5563, dap: 600, totalUpfront: 6163 },
              MP199: { devicePrice: 5419, dap: 720, totalUpfront: 6139 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 5744, dap: 600, totalUpfront: 6344 },
            MP109: { devicePrice: 5672, dap: 600, totalUpfront: 6272 },
            MP139: { devicePrice: 4955, dap: 1300, totalUpfront: 6255 },
            MP169: { devicePrice: 4388, dap: 1860, totalUpfront: 6248 },
            MP199: { devicePrice: 3299, dap: 2880, totalUpfront: 6179 }
          },
zero24: {
MP48: { monthly: 294, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 266, dapLabel: "Check ECC" },
MP89: { monthly: 266, dapLabel: "Check ECC" },
MP99: { monthly: 266, dapLabel: "Check ECC" },
MP109: { monthly: 266, dapLabel: "Check ECC" },
MP139: { monthly: 252, dapLabel: "Check ECC" },
MP169: { monthly: 249, dapLabel: "Check ECC" },
MP199: { monthly: 246, dapLabel: "Check ECC" }
},
// POLICY UPDATE 18 Nov 2026: 90-day staggering rule REMOVED. Device contract count limit REMOVED.
// DAP dynamically assessed via Enhanced Credit Assessment (ECC) in mSell Ultra / Dealernet.
// Port-in extra DAP waiver promo: 18 Nov 2026 – 8 Jan 2027.
// Fibre Converge Home Device RM500 special DAP waiver: 18 Nov 2026 – 8 Jan 2027 (Prime customers, >6M tenure, 36M ZL).
zero36: {
MP48: { monthly: 196, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 177, dapLabel: "Check ECC" },
MP89: { monthly: 177, dapLabel: "Check ECC" },
MP99: { monthly: 177, dapLabel: "Check ECC" },
MP109: { monthly: 177, dapLabel: "Check ECC" },
MP139: { monthly: 163, dapLabel: "Check ECC" },
MP169: { monthly: 160, dapLabel: "Check ECC" },
MP199: { monthly: 157, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "iPhone 17 Pro Max",
aliases: ["iphone", "ip17promax"],
storages: [
{
storage: "256GB",
rrp: 5999,
regions: {
ECEM: {
upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 4632, dap: 360, totalUpfront: 4992 },
              MP89: { devicePrice: 4584, dap: 360, totalUpfront: 4944 },
              MP99: { devicePrice: 4536, dap: 360, totalUpfront: 4896 },
              MP109: { devicePrice: 4488, dap: 360, totalUpfront: 4848 },
              MP139: { devicePrice: 4344, dap: 480, totalUpfront: 4824 },
              MP169: { devicePrice: 4200, dap: 600, totalUpfront: 4800 },
              MP199: { devicePrice: 4056, dap: 720, totalUpfront: 4776 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 4381, dap: 600, totalUpfront: 4981 },
            MP109: { devicePrice: 4309, dap: 600, totalUpfront: 4909 },
            MP139: { devicePrice: 3592, dap: 1300, totalUpfront: 4892 },
            MP169: { devicePrice: 3025, dap: 1860, totalUpfront: 4885 },
            MP199: { devicePrice: 1899, dap: 2880, totalUpfront: 4779 }
          },
zero24: {
MP48: { monthly: 231, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 209, dapLabel: "Check ECC" },
MP89: { monthly: 209, dapLabel: "Check ECC" },
MP99: { monthly: 209, dapLabel: "Check ECC" },
MP109: { monthly: 209, dapLabel: "Check ECC" },
MP139: { monthly: 195, dapLabel: "Check ECC" },
MP169: { monthly: 192, dapLabel: "Check ECC" },
MP199: { monthly: 189, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 154, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 139, dapLabel: "Check ECC" },
MP89: { monthly: 139, dapLabel: "Check ECC" },
MP99: { monthly: 139, dapLabel: "Check ECC" },
MP109: { monthly: 139, dapLabel: "Check ECC" },
MP139: { monthly: 125, dapLabel: "Check ECC" },
MP169: { monthly: 122, dapLabel: "Check ECC" },
MP199: { monthly: 119, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "512GB",
rrp: 6999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 5541, dap: 360, totalUpfront: 5901 },
MP89: { devicePrice: 5493, dap: 360, totalUpfront: 5853 },
MP99: { devicePrice: 5445, dap: 360, totalUpfront: 5805 },
MP109: { devicePrice: 5397, dap: 360, totalUpfront: 5757 },
MP139: { devicePrice: 5253, dap: 480, totalUpfront: 5733 },
MP169: { devicePrice: 5109, dap: 600, totalUpfront: 5709 },
MP199: { devicePrice: 4965, dap: 720, totalUpfront: 5685 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 5290, dap: 600, totalUpfront: 5890 },
            MP109: { devicePrice: 5218, dap: 600, totalUpfront: 5818 },
            MP139: { devicePrice: 4501, dap: 1300, totalUpfront: 5801 },
            MP169: { devicePrice: 3934, dap: 1860, totalUpfront: 5794 },
            MP199: { devicePrice: 2799, dap: 2880, totalUpfront: 5679 }
          },
zero24: {
MP48: { monthly: 273, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 247, dapLabel: "Check ECC" },
MP89: { monthly: 247, dapLabel: "Check ECC" },
MP99: { monthly: 247, dapLabel: "Check ECC" },
MP109: { monthly: 247, dapLabel: "Check ECC" },
MP139: { monthly: 233, dapLabel: "Check ECC" },
MP169: { monthly: 230, dapLabel: "Check ECC" },
MP199: { monthly: 227, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 182, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 164, dapLabel: "Check ECC" },
MP89: { monthly: 164, dapLabel: "Check ECC" },
MP99: { monthly: 164, dapLabel: "Check ECC" },
MP109: { monthly: 164, dapLabel: "Check ECC" },
MP139: { monthly: 150, dapLabel: "Check ECC" },
MP169: { monthly: 147, dapLabel: "Check ECC" },
MP199: { monthly: 144, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "1TB",
rrp: 7999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 6450, dap: 360, totalUpfront: 6810 },
MP89: { devicePrice: 6402, dap: 360, totalUpfront: 6762 },
MP99: { devicePrice: 6354, dap: 360, totalUpfront: 6714 },
MP109: { devicePrice: 6306, dap: 360, totalUpfront: 6666 },
MP139: { devicePrice: 6162, dap: 480, totalUpfront: 6642 },
MP169: { devicePrice: 6018, dap: 600, totalUpfront: 6618 },
MP199: { devicePrice: 5874, dap: 720, totalUpfront: 6594 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 6199, dap: 600, totalUpfront: 6799 },
            MP109: { devicePrice: 6127, dap: 600, totalUpfront: 6727 },
            MP139: { devicePrice: 5410, dap: 1300, totalUpfront: 6710 },
            MP169: { devicePrice: 4843, dap: 1860, totalUpfront: 6703 },
            MP199: { devicePrice: 3699, dap: 2880, totalUpfront: 6579 }
          },
zero24: {
MP48: { monthly: 315, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 285, dapLabel: "Check ECC" },
MP89: { monthly: 285, dapLabel: "Check ECC" },
MP99: { monthly: 285, dapLabel: "Check ECC" },
MP109: { monthly: 285, dapLabel: "Check ECC" },
MP139: { monthly: 271, dapLabel: "Check ECC" },
MP169: { monthly: 268, dapLabel: "Check ECC" },
MP199: { monthly: 265, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 210, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 190, dapLabel: "Check ECC" },
MP89: { monthly: 190, dapLabel: "Check ECC" },
MP99: { monthly: 190, dapLabel: "Check ECC" },
MP109: { monthly: 190, dapLabel: "Check ECC" },
MP139: { monthly: 176, dapLabel: "Check ECC" },
MP169: { monthly: 173, dapLabel: "Check ECC" },
MP199: { monthly: 170, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "2TB",
rrp: 9999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 8268, dap: 360, totalUpfront: 8628 },
MP89: { devicePrice: 8220, dap: 360, totalUpfront: 8580 },
MP99: { devicePrice: 8172, dap: 360, totalUpfront: 8532 },
MP109: { devicePrice: 8124, dap: 360, totalUpfront: 8484 },
MP139: { devicePrice: 7980, dap: 480, totalUpfront: 8460 },
MP169: { devicePrice: 7836, dap: 600, totalUpfront: 8436 },
MP199: { devicePrice: 7692, dap: 720, totalUpfront: 8412 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 8017, dap: 600, totalUpfront: 8617 },
            MP109: { devicePrice: 7945, dap: 600, totalUpfront: 8545 },
            MP139: { devicePrice: 7228, dap: 1300, totalUpfront: 8528 },
            MP169: { devicePrice: 6661, dap: 1860, totalUpfront: 8521 },
            MP199: { devicePrice: 5599, dap: 2880, totalUpfront: 8479 }
          },
zero24: {
MP48: { monthly: 398, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 360, dapLabel: "Check ECC" },
MP89: { monthly: 360, dapLabel: "Check ECC" },
MP99: { monthly: 360, dapLabel: "Check ECC" },
MP109: { monthly: 360, dapLabel: "Check ECC" },
MP139: { monthly: 346, dapLabel: "Check ECC" },
MP169: { monthly: 343, dapLabel: "Check ECC" },
MP199: { monthly: 340, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 265, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 240, dapLabel: "Check ECC" },
MP89: { monthly: 240, dapLabel: "Check ECC" },
MP99: { monthly: 240, dapLabel: "Check ECC" },
MP109: { monthly: 240, dapLabel: "Check ECC" },
MP139: { monthly: 226, dapLabel: "Check ECC" },
MP169: { monthly: 223, dapLabel: "Check ECC" },
MP199: { monthly: 220, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "iPhone 18 Pro",
aliases: ["iphone", "ip18pro"],
storages: [
{
  storage: "256GB",
  rrp: 5499,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 4523, dap: 240, totalUpfront: 4763 },
        MP109: { devicePrice: 4475, dap: 240, totalUpfront: 4715 },
        MP139: { devicePrice: 4331, dap: 360, totalUpfront: 4691 },
        MP169: { devicePrice: 4187, dap: 480, totalUpfront: 4667 },
        MP199: { devicePrice: 4043, dap: 600, totalUpfront: 4643 }
      },
      zero24: {
        MP48: { monthly: 229, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 218, dapLabel: "Check ECC" },
        MP89: { monthly: 218, dapLabel: "Check ECC" },
        MP99: { monthly: 208, dapLabel: "Check ECC" },
        MP109: { monthly: 208, dapLabel: "Check ECC" },
        MP139: { monthly: 194, dapLabel: "Check ECC" },
        MP169: { monthly: 191, dapLabel: "Check ECC" },
        MP199: { monthly: 188, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 152, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 138, dapLabel: "Check ECC" },
        MP109: { monthly: 138, dapLabel: "Check ECC" },
        MP139: { monthly: 124, dapLabel: "Check ECC" },
        MP169: { monthly: 121, dapLabel: "Check ECC" },
        MP199: { monthly: 118, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "512GB",
  rrp: 6499,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 5432, dap: 240, totalUpfront: 5672 },
        MP109: { devicePrice: 5384, dap: 240, totalUpfront: 5624 },
        MP139: { devicePrice: 5240, dap: 360, totalUpfront: 5600 },
        MP169: { devicePrice: 5096, dap: 480, totalUpfront: 5576 },
        MP199: { devicePrice: 4952, dap: 600, totalUpfront: 5552 }
      },
      zero24: {
        MP48: { monthly: 270, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 258, dapLabel: "Check ECC" },
        MP89: { monthly: 258, dapLabel: "Check ECC" },
        MP99: { monthly: 246, dapLabel: "Check ECC" },
        MP109: { monthly: 246, dapLabel: "Check ECC" },
        MP139: { monthly: 232, dapLabel: "Check ECC" },
        MP169: { monthly: 229, dapLabel: "Check ECC" },
        MP199: { monthly: 226, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 180, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 164, dapLabel: "Check ECC" },
        MP109: { monthly: 164, dapLabel: "Check ECC" },
        MP139: { monthly: 150, dapLabel: "Check ECC" },
        MP169: { monthly: 147, dapLabel: "Check ECC" },
        MP199: { monthly: 144, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "1TB",
  rrp: 8499,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 7250, dap: 240, totalUpfront: 7490 },
        MP109: { devicePrice: 7202, dap: 240, totalUpfront: 7442 },
        MP139: { devicePrice: 7058, dap: 360, totalUpfront: 7418 },
        MP169: { devicePrice: 6914, dap: 480, totalUpfront: 7394 },
        MP199: { devicePrice: 6770, dap: 600, totalUpfront: 7370 }
      },
      zero24: {
        MP48: { monthly: 354, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 338, dapLabel: "Check ECC" },
        MP89: { monthly: 338, dapLabel: "Check ECC" },
        MP99: { monthly: 321, dapLabel: "Check ECC" },
        MP109: { monthly: 321, dapLabel: "Check ECC" },
        MP139: { monthly: 308, dapLabel: "Check ECC" },
        MP169: { monthly: 305, dapLabel: "Check ECC" },
        MP199: { monthly: 302, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 236, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 214, dapLabel: "Check ECC" },
        MP109: { monthly: 214, dapLabel: "Check ECC" },
        MP139: { monthly: 200, dapLabel: "Check ECC" },
        MP169: { monthly: 197, dapLabel: "Check ECC" },
        MP199: { monthly: 194, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "2TB",
  rrp: 11499,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 9978, dap: 240, totalUpfront: 10218 },
        MP109: { devicePrice: 9930, dap: 240, totalUpfront: 10170 },
        MP139: { devicePrice: 9786, dap: 360, totalUpfront: 10146 },
        MP169: { devicePrice: 9642, dap: 480, totalUpfront: 10122 },
        MP199: { devicePrice: 9498, dap: 600, totalUpfront: 10098 }
      },
      zero24: {
        MP48: { monthly: 479, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 457, dapLabel: "Check ECC" },
        MP89: { monthly: 457, dapLabel: "Check ECC" },
        MP99: { monthly: 435, dapLabel: "Check ECC" },
        MP109: { monthly: 435, dapLabel: "Check ECC" },
        MP139: { monthly: 421, dapLabel: "Check ECC" },
        MP169: { monthly: 418, dapLabel: "Check ECC" },
        MP199: { monthly: 415, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 319, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 290, dapLabel: "Check ECC" },
        MP109: { monthly: 290, dapLabel: "Check ECC" },
        MP139: { monthly: 276, dapLabel: "Check ECC" },
        MP169: { monthly: 273, dapLabel: "Check ECC" },
        MP199: { monthly: 270, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "iPhone 18 Pro Max",
aliases: ["iphone", "ip18promax"],
storages: [
{
  storage: "256GB",
  rrp: 5999,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 4978, dap: 240, totalUpfront: 5218 },
        MP109: { devicePrice: 4930, dap: 240, totalUpfront: 5170 },
        MP139: { devicePrice: 4786, dap: 360, totalUpfront: 5146 },
        MP169: { devicePrice: 4642, dap: 480, totalUpfront: 5122 },
        MP199: { devicePrice: 4498, dap: 600, totalUpfront: 5098 }
      },
      zero24: {
        MP48: { monthly: 249, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 238, dapLabel: "Check ECC" },
        MP89: { monthly: 238, dapLabel: "Check ECC" },
        MP99: { monthly: 227, dapLabel: "Check ECC" },
        MP109: { monthly: 227, dapLabel: "Check ECC" },
        MP139: { monthly: 213, dapLabel: "Check ECC" },
        MP169: { monthly: 210, dapLabel: "Check ECC" },
        MP199: { monthly: 207, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 166, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 151, dapLabel: "Check ECC" },
        MP109: { monthly: 151, dapLabel: "Check ECC" },
        MP139: { monthly: 137, dapLabel: "Check ECC" },
        MP169: { monthly: 134, dapLabel: "Check ECC" },
        MP199: { monthly: 131, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "512GB",
  rrp: 6999,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 5887, dap: 240, totalUpfront: 6127 },
        MP109: { devicePrice: 5839, dap: 240, totalUpfront: 6079 },
        MP139: { devicePrice: 5695, dap: 360, totalUpfront: 6055 },
        MP169: { devicePrice: 5551, dap: 480, totalUpfront: 6031 },
        MP199: { devicePrice: 5407, dap: 600, totalUpfront: 6007 }
      },
      zero24: {
        MP48: { monthly: 291, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 278, dapLabel: "Check ECC" },
        MP89: { monthly: 278, dapLabel: "Check ECC" },
        MP99: { monthly: 265, dapLabel: "Check ECC" },
        MP109: { monthly: 265, dapLabel: "Check ECC" },
        MP139: { monthly: 251, dapLabel: "Check ECC" },
        MP169: { monthly: 248, dapLabel: "Check ECC" },
        MP199: { monthly: 245, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 194, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 176, dapLabel: "Check ECC" },
        MP109: { monthly: 176, dapLabel: "Check ECC" },
        MP139: { monthly: 162, dapLabel: "Check ECC" },
        MP169: { monthly: 159, dapLabel: "Check ECC" },
        MP199: { monthly: 156, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "1TB",
  rrp: 8999,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 7705, dap: 240, totalUpfront: 7945 },
        MP109: { devicePrice: 7657, dap: 240, totalUpfront: 7897 },
        MP139: { devicePrice: 7513, dap: 360, totalUpfront: 7873 },
        MP169: { devicePrice: 7369, dap: 480, totalUpfront: 7849 },
        MP199: { devicePrice: 7225, dap: 600, totalUpfront: 7825 }
      },
      zero24: {
        MP48: { monthly: 374, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 357, dapLabel: "Check ECC" },
        MP89: { monthly: 357, dapLabel: "Check ECC" },
        MP99: { monthly: 340, dapLabel: "Check ECC" },
        MP109: { monthly: 340, dapLabel: "Check ECC" },
        MP139: { monthly: 326, dapLabel: "Check ECC" },
        MP169: { monthly: 323, dapLabel: "Check ECC" },
        MP199: { monthly: 320, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 249, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 227, dapLabel: "Check ECC" },
        MP109: { monthly: 227, dapLabel: "Check ECC" },
        MP139: { monthly: 213, dapLabel: "Check ECC" },
        MP169: { monthly: 210, dapLabel: "Check ECC" },
        MP199: { monthly: 207, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "2TB",
  rrp: 11999,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 10432, dap: 240, totalUpfront: 10672 },
        MP109: { devicePrice: 10384, dap: 240, totalUpfront: 10624 },
        MP139: { devicePrice: 10240, dap: 360, totalUpfront: 10600 },
        MP169: { devicePrice: 10096, dap: 480, totalUpfront: 10576 },
        MP199: { devicePrice: 9952, dap: 600, totalUpfront: 10552 }
      },
      zero24: {
        MP48: { monthly: 499, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 477, dapLabel: "Check ECC" },
        MP89: { monthly: 477, dapLabel: "Check ECC" },
        MP99: { monthly: 454, dapLabel: "Check ECC" },
        MP109: { monthly: 454, dapLabel: "Check ECC" },
        MP139: { monthly: 440, dapLabel: "Check ECC" },
        MP169: { monthly: 437, dapLabel: "Check ECC" },
        MP199: { monthly: 434, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 333, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 303, dapLabel: "Check ECC" },
        MP109: { monthly: 303, dapLabel: "Check ECC" },
        MP139: { monthly: 289, dapLabel: "Check ECC" },
        MP169: { monthly: 286, dapLabel: "Check ECC" },
        MP199: { monthly: 283, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "iPhone Duo",
aliases: ["iphone", "duo", "fold", "foldable"],
storages: [
{
  storage: "256GB",
  rrp: 9499,
  promo: "NEW: pre-order from 16 Oct 2026 (8pm), launch 23 Oct 2026. Pre-order customers get a RM300 PWP e-voucher (valid 17 Oct - 16 Nov). Also available on 48M Zerolution (e.g. RM165/mth on MP139) - see deck.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 8159, dap: 120, totalUpfront: 8279 },
        MP109: { devicePrice: 8111, dap: 120, totalUpfront: 8231 },
        MP139: { devicePrice: 7967, dap: 240, totalUpfront: 8207 },
        MP169: { devicePrice: 7823, dap: 360, totalUpfront: 8183 },
        MP199: { devicePrice: 7679, dap: 480, totalUpfront: 8159 }
      },
      zero24: {
        MP48: { monthly: 395, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 377, dapLabel: "Check ECC" },
        MP89: { monthly: 377, dapLabel: "Check ECC" },
        MP99: { monthly: 359, dapLabel: "Check ECC" },
        MP109: { monthly: 359, dapLabel: "Check ECC" },
        MP139: { monthly: 345, dapLabel: "Check ECC" },
        MP169: { monthly: 342, dapLabel: "Check ECC" },
        MP199: { monthly: 339, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 263, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 239, dapLabel: "Check ECC" },
        MP109: { monthly: 239, dapLabel: "Check ECC" },
        MP139: { monthly: 225, dapLabel: "Check ECC" },
        MP169: { monthly: 222, dapLabel: "Check ECC" },
        MP199: { monthly: 219, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "512GB",
  rrp: 10499,
  promo: "NEW: pre-order from 16 Oct 2026 (8pm), launch 23 Oct 2026. Pre-order customers get a RM300 PWP e-voucher (valid 17 Oct - 16 Nov). Also available on 48M Zerolution (e.g. RM165/mth on MP139) - see deck.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 9069, dap: 120, totalUpfront: 9189 },
        MP109: { devicePrice: 9021, dap: 120, totalUpfront: 9141 },
        MP139: { devicePrice: 8877, dap: 240, totalUpfront: 9117 },
        MP169: { devicePrice: 8733, dap: 360, totalUpfront: 9093 },
        MP199: { devicePrice: 8589, dap: 480, totalUpfront: 9069 }
      },
      zero24: {
        MP48: { monthly: 437, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 417, dapLabel: "Check ECC" },
        MP89: { monthly: 417, dapLabel: "Check ECC" },
        MP99: { monthly: 397, dapLabel: "Check ECC" },
        MP109: { monthly: 397, dapLabel: "Check ECC" },
        MP139: { monthly: 383, dapLabel: "Check ECC" },
        MP169: { monthly: 380, dapLabel: "Check ECC" },
        MP199: { monthly: 377, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 291, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 265, dapLabel: "Check ECC" },
        MP109: { monthly: 265, dapLabel: "Check ECC" },
        MP139: { monthly: 251, dapLabel: "Check ECC" },
        MP169: { monthly: 248, dapLabel: "Check ECC" },
        MP199: { monthly: 245, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "1TB",
  rrp: 12499,
  promo: "NEW: pre-order from 16 Oct 2026 (8pm), launch 23 Oct 2026. Pre-order customers get a RM300 PWP e-voucher (valid 17 Oct - 16 Nov). Also available on 48M Zerolution (e.g. RM165/mth on MP139) - see deck.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 10887, dap: 120, totalUpfront: 11007 },
        MP109: { devicePrice: 10839, dap: 120, totalUpfront: 10959 },
        MP139: { devicePrice: 10695, dap: 240, totalUpfront: 10935 },
        MP169: { devicePrice: 10551, dap: 360, totalUpfront: 10911 },
        MP199: { devicePrice: 10407, dap: 480, totalUpfront: 10887 }
      },
      zero24: {
        MP48: { monthly: 520, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 497, dapLabel: "Check ECC" },
        MP89: { monthly: 497, dapLabel: "Check ECC" },
        MP99: { monthly: 473, dapLabel: "Check ECC" },
        MP109: { monthly: 473, dapLabel: "Check ECC" },
        MP139: { monthly: 459, dapLabel: "Check ECC" },
        MP169: { monthly: 456, dapLabel: "Check ECC" },
        MP199: { monthly: 453, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 347, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 315, dapLabel: "Check ECC" },
        MP109: { monthly: 315, dapLabel: "Check ECC" },
        MP139: { monthly: 301, dapLabel: "Check ECC" },
        MP169: { monthly: 298, dapLabel: "Check ECC" },
        MP199: { monthly: 295, dapLabel: "Check ECC" }
      }
    }
  }
},
{
  storage: "2TB",
  rrp: 15499,
  promo: "NEW: pre-order from 16 Oct 2026 (8pm), launch 23 Oct 2026. Pre-order customers get a RM300 PWP e-voucher (valid 17 Oct - 16 Nov). Also available on 48M Zerolution (e.g. RM165/mth on MP139) - see deck.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 13614, dap: 120, totalUpfront: 13734 },
        MP109: { devicePrice: 13566, dap: 120, totalUpfront: 13686 },
        MP139: { devicePrice: 13422, dap: 240, totalUpfront: 13662 },
        MP169: { devicePrice: 13278, dap: 360, totalUpfront: 13638 },
        MP199: { devicePrice: 13134, dap: 480, totalUpfront: 13614 }
      },
      zero24: {
        MP48: { monthly: 645, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 616, dapLabel: "Check ECC" },
        MP89: { monthly: 616, dapLabel: "Check ECC" },
        MP99: { monthly: 587, dapLabel: "Check ECC" },
        MP109: { monthly: 587, dapLabel: "Check ECC" },
        MP139: { monthly: 573, dapLabel: "Check ECC" },
        MP169: { monthly: 570, dapLabel: "Check ECC" },
        MP199: { monthly: 567, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 430, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: "NA", dapLabel: "Check ECC" },
        MP89: { monthly: "NA", dapLabel: "Check ECC" },
        MP99: { monthly: 391, dapLabel: "Check ECC" },
        MP109: { monthly: 391, dapLabel: "Check ECC" },
        MP139: { monthly: 377, dapLabel: "Check ECC" },
        MP169: { monthly: 374, dapLabel: "Check ECC" },
        MP199: { monthly: 371, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: '11" iPad (11th Gen)',
    aliases: ["ipad", "ipad11"],
    storages: [
      {
        storage: "256GB",
        rrp: 3149,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 2310, dap: 360, totalUpfront: 2670 },
              MP139: { devicePrice: 2166, dap: 480, totalUpfront: 2646 },
              MP169: { devicePrice: 2022, dap: 600, totalUpfront: 2622 },
              MP199: { devicePrice: 1878, dap: 720, totalUpfront: 2598 }
            },
            zero24: {
              MP48: { monthly: 131, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 118, dapLabel: "Check ECC" },
              MP109: { monthly: 118, dapLabel: "Check ECC" },
              MP139: { monthly: 104, dapLabel: "Check ECC" },
              MP169: { monthly: 101, dapLabel: "Check ECC" },
              MP199: { monthly: 98, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 87, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 78, dapLabel: "Check ECC" },
MP109: { monthly: 78, dapLabel: "Check ECC" },
MP139: { monthly: 64, dapLabel: "Check ECC" },
MP169: { monthly: 61, dapLabel: "Check ECC" },
MP199: { monthly: 58, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: '11" iPad Air (6th Gen)',
    aliases: ["ipad", "ipadair11-6th"],
    storages: [
      {
        storage: "256GB",
        rrp: 4599,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 3615, dap: 240, totalUpfront: 3855 },
              MP139: { devicePrice: 3471, dap: 360, totalUpfront: 3831 },
              MP169: { devicePrice: 3327, dap: 480, totalUpfront: 3807 },
              MP199: { devicePrice: 3183, dap: 600, totalUpfront: 3783 }
            },
            zero24: {
              MP48: { monthly: 191, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 172, dapLabel: "Check ECC" },
              MP109: { monthly: 172, dapLabel: "Check ECC" },
              MP139: { monthly: 158, dapLabel: "Check ECC" },
              MP169: { monthly: 155, dapLabel: "Check ECC" },
              MP199: { monthly: 152, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 127, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 114, dapLabel: "Check ECC" },
MP109: { monthly: 114, dapLabel: "Check ECC" },
MP139: { monthly: 101, dapLabel: "Check ECC" },
MP169: { monthly: 98, dapLabel: "Check ECC" },
MP199: { monthly: 95, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: '13" iPad Air (3rd Gen)',
    aliases: ["ipad", "ipadair13-3rd"],
    storages: [
      {
        storage: "256GB",
        rrp: 5499,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 4425, dap: 240, totalUpfront: 4665 },
              MP139: { devicePrice: 4281, dap: 360, totalUpfront: 4641 },
              MP169: { devicePrice: 4137, dap: 480, totalUpfront: 4617 },
              MP199: { devicePrice: 3993, dap: 600, totalUpfront: 4593 }
            },
            zero24: {
              MP48: { monthly: 229, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 206, dapLabel: "Check ECC" },
              MP109: { monthly: 206, dapLabel: "Check ECC" },
              MP139: { monthly: 192, dapLabel: "Check ECC" },
              MP169: { monthly: 189, dapLabel: "Check ECC" },
              MP199: { monthly: 186, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 152, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 137, dapLabel: "Check ECC" },
MP109: { monthly: 137, dapLabel: "Check ECC" },
MP139: { monthly: 123, dapLabel: "Check ECC" },
MP169: { monthly: 120, dapLabel: "Check ECC" },
MP199: { monthly: 117, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: '11" iPad Pro (6th Gen)',
aliases: ["ipad", "ipadpro11-6th"],
storages: [
{
storage: "256GB",
rrp: 6399,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5235, dap: 360, totalUpfront: 5595 },
MP139: { devicePrice: 5091, dap: 480, totalUpfront: 5571 },
MP169: { devicePrice: 4947, dap: 600, totalUpfront: 5547 },
MP199: { devicePrice: 4803, dap: 720, totalUpfront: 5523 }
},
zero24: {
MP48: { monthly: 266, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 239, dapLabel: "Check ECC" },
MP109: { monthly: 239, dapLabel: "Check ECC" },
MP139: { monthly: 226, dapLabel: "Check ECC" },
MP169: { monthly: 223, dapLabel: "Check ECC" },
MP199: { monthly: 220, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 177, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 159, dapLabel: "Check ECC" },
MP109: { monthly: 159, dapLabel: "Check ECC" },
MP139: { monthly: 146, dapLabel: "Check ECC" },
MP169: { monthly: 143, dapLabel: "Check ECC" },
MP199: { monthly: 140, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "512GB",
rrp: 7299,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6045, dap: 360, totalUpfront: 6405 },
MP139: { devicePrice: 5901, dap: 480, totalUpfront: 6381 },
MP169: { devicePrice: 5757, dap: 600, totalUpfront: 6357 },
MP199: { devicePrice: 5613, dap: 720, totalUpfront: 6333 }
},
zero24: {
MP48: { monthly: 304, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 273, dapLabel: "Check ECC" },
MP109: { monthly: 273, dapLabel: "Check ECC" },
MP139: { monthly: 259, dapLabel: "Check ECC" },
MP169: { monthly: 256, dapLabel: "Check ECC" },
MP199: { monthly: 253, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 202, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 182, dapLabel: "Check ECC" },
MP109: { monthly: 182, dapLabel: "Check ECC" },
MP139: { monthly: 168, dapLabel: "Check ECC" },
MP169: { monthly: 165, dapLabel: "Check ECC" },
MP199: { monthly: 162, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: '13" iPad Pro (8th Gen)',
    aliases: ["ipad", "ipadpro13-8th"],
    storages: [
      {
        storage: "256GB",
        rrp: 7699,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 6405, dap: 360, totalUpfront: 6765 },
              MP139: { devicePrice: 6261, dap: 480, totalUpfront: 6741 },
              MP169: { devicePrice: 6117, dap: 600, totalUpfront: 6717 },
              MP199: { devicePrice: 5973, dap: 720, totalUpfront: 6693 }
            },
            zero24: {
              MP48: { monthly: 320, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 288, dapLabel: "Check ECC" },
              MP109: { monthly: 288, dapLabel: "Check ECC" },
              MP139: { monthly: 274, dapLabel: "Check ECC" },
              MP169: { monthly: 271, dapLabel: "Check ECC" },
              MP199: { monthly: 268, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 213, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 192, dapLabel: "Check ECC" },
MP109: { monthly: 192, dapLabel: "Check ECC" },
MP139: { monthly: 178, dapLabel: "Check ECC" },
MP169: { monthly: 175, dapLabel: "Check ECC" },
MP199: { monthly: 172, dapLabel: "Check ECC" }
}
}
}
},
{
                storage: "512GB",
        rrp: 8599,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 7215, dap: 360, totalUpfront: 7575 },
              MP139: { devicePrice: 7071, dap: 480, totalUpfront: 7551 },
              MP169: { devicePrice: 6927, dap: 600, totalUpfront: 7527 },
              MP199: { devicePrice: 6783, dap: 720, totalUpfront: 7503 }
            },
            zero24: {
              MP48: { monthly: 358, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 322, dapLabel: "Check ECC" },
              MP109: { monthly: 322, dapLabel: "Check ECC" },
              MP139: { monthly: 308, dapLabel: "Check ECC" },
              MP169: { monthly: 305, dapLabel: "Check ECC" },
              MP199: { monthly: 302, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 238, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 214, dapLabel: "Check ECC" },
MP109: { monthly: 214, dapLabel: "Check ECC" },
MP139: { monthly: 201, dapLabel: "Check ECC" },
MP169: { monthly: 198, dapLabel: "Check ECC" },
MP199: { monthly: 195, dapLabel: "Check ECC" }
}
}
}
}
]
}
]
},
{
brand: "Google",
models: [
{
model: "Google Pixel 9a 5G",
aliases: ["google", "pixel9a"],
storages: [
{
storage: "Default",
rrp: 3199,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 2299, dap: 520, totalUpfront: 2819 },
MP139: { devicePrice: 1999, dap: 820, totalUpfront: 2819 },
MP169: { devicePrice: 1699, dap: 1100, totalUpfront: 2799 },
MP199: { devicePrice: 1399, dap: 1400, totalUpfront: 2799 }
},
zero24: {
MP48: { monthly: 133, dapLabel: "NA" },
MP69: { monthly: 130, dapLabel: "Check ECC" },
MP89: { monthly: 130, dapLabel: "Check ECC" },
MP99: { monthly: 125, dapLabel: "Check ECC" },
MP109: { monthly: 125, dapLabel: "Check ECC" },
MP139: { monthly: 115, dapLabel: "Check ECC" },
MP169: { monthly: 105, dapLabel: "Check ECC" },
MP199: { monthly: 95, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 88, dapLabel: "NA" },
MP69: { monthly: 85, dapLabel: "Check ECC" },
MP89: { monthly: 85, dapLabel: "Check ECC" },
MP99: { monthly: 80, dapLabel: "Check ECC" },
MP109: { monthly: 80, dapLabel: "Check ECC" },
MP139: { monthly: 75, dapLabel: "Check ECC" },
MP169: { monthly: 70, dapLabel: "Check ECC" },
MP199: { monthly: 60, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Google Pixel 10 5G",
            aliases: ["google", "pixel10"],
            storages: [
              {
                storage: "256GB",
                rrp: 4499,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP109: { devicePrice: 3399, dap: 200, totalUpfront: 3599 },
                      MP139: { devicePrice: 3199, dap: 400, totalUpfront: 3599 },
                      MP169: { devicePrice: 2999, dap: 600, totalUpfront: 3599 },
                      MP199: { devicePrice: 2699, dap: 900, totalUpfront: 3599 }
                    },
                    zero24: {
                      MP48: { monthly: 187, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 175, dapLabel: "Check ECC" },
                      MP99: { monthly: 160, dapLabel: "Check ECC" },
                      MP109: { monthly: 160, dapLabel: "Check ECC" },
                      MP139: { monthly: 155, dapLabel: "Check ECC" },
                      MP169: { monthly: 145, dapLabel: "Check ECC" },
                      MP199: { monthly: 125, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 124, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 115, dapLabel: "Check ECC" },
                      MP99: { monthly: 105, dapLabel: "Check ECC" },
                      MP109: { monthly: 105, dapLabel: "Check ECC" },
                      MP139: { monthly: 100, dapLabel: "Check ECC" },
                      MP169: { monthly: 90, dapLabel: "Check ECC" },
                      MP199: { monthly: 70, dapLabel: "Check ECC" }
                    }
}
}
}
]
},
{
model: "Google Pixel 10a 5G",
            aliases: ["google", "pixel10a"],
            storages: [
              {
                storage: "256GB",
                rrp: 3099,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: 1599, dap: 480, totalUpfront: 2079 },
                      MP109: { devicePrice: 1599, dap: 480, totalUpfront: 2079 },
                      MP139: { devicePrice: 1099, dap: 960, totalUpfront: 2059 },
                      MP169: { devicePrice: 699, dap: 1360, totalUpfront: 2059 },
                      MP199: { devicePrice: 199, dap: 1840, totalUpfront: 2039 }
                    },
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 1199, dap: 840, totalUpfront: 2039 },
            MP109: { devicePrice: 1199, dap: 840, totalUpfront: 2039 },
            MP139: { devicePrice: 499, dap: 1540, totalUpfront: 2039 },
            MP169: { devicePrice: 0, dap: 2040, totalUpfront: 2040 },
            MP199: { devicePrice: 0, dap: 2040, totalUpfront: 2040 }
          },
                    zero24: {
                      MP48: { monthly: 129, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP79: { monthly: 115, dapLabel: "Check ECC" },
                      MP89: { monthly: 115, dapLabel: "Check ECC" },
                      MP99: { monthly: 95, dapLabel: "Check ECC" },
                      MP109: { monthly: 95, dapLabel: "Check ECC" },
                      MP139: { monthly: 80, dapLabel: "Check ECC" },
                      MP169: { monthly: 65, dapLabel: "Check ECC" },
                      MP199: { monthly: 50, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 86, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP79: { monthly: 80, dapLabel: "Check ECC" },
                      MP89: { monthly: 80, dapLabel: "Check ECC" },
                      MP99: { monthly: 60, dapLabel: "Check ECC" },
                      MP109: { monthly: 60, dapLabel: "Check ECC" },
                      MP139: { monthly: 50, dapLabel: "Check ECC" },
                      MP169: { monthly: 40, dapLabel: "Check ECC" },
                      MP199: { monthly: 25, dapLabel: "Check ECC" }
                    }
}
}
}
]
},
{
model: "Google Pixel 10 Pro 5G",
            aliases: ["google", "pixel10pro"],
            storages: [
              {
                storage: "256GB",
                rrp: 5499,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP109: { devicePrice: 3799, dap: 180, totalUpfront: 3979 },
                      MP139: { devicePrice: 3599, dap: 360, totalUpfront: 3959 },
                      MP169: { devicePrice: 3399, dap: 560, totalUpfront: 3959 },
                      MP199: { devicePrice: 3099, dap: 860, totalUpfront: 3959 }
                    },
                    zero24: {
                      MP48: { monthly: 229, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 200, dapLabel: "Check ECC" },
                      MP99: { monthly: 190, dapLabel: "Check ECC" },
                      MP109: { monthly: 190, dapLabel: "Check ECC" },
                      MP139: { monthly: 180, dapLabel: "Check ECC" },
                      MP169: { monthly: 165, dapLabel: "Check ECC" },
                      MP199: { monthly: 145, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 152, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 140, dapLabel: "Check ECC" },
                      MP99: { monthly: 130, dapLabel: "Check ECC" },
                      MP109: { monthly: 130, dapLabel: "Check ECC" },
                      MP139: { monthly: 120, dapLabel: "Check ECC" },
                      MP169: { monthly: 110, dapLabel: "Check ECC" },
                      MP199: { monthly: 90, dapLabel: "Check ECC" }
                    }
}
}
},
{
                storage: "512GB",
                rrp: 6099,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP109: { devicePrice: 4899, dap: 160, totalUpfront: 5059 },
                      MP139: { devicePrice: 4699, dap: 360, totalUpfront: 5059 },
                      MP169: { devicePrice: 4399, dap: 640, totalUpfront: 5039 },
                      MP199: { devicePrice: 4099, dap: 940, totalUpfront: 5039 }
                    },
                    zero24: {
                      MP48: { monthly: 254, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 240, dapLabel: "Check ECC" },
                      MP99: { monthly: 225, dapLabel: "Check ECC" },
                      MP109: { monthly: 225, dapLabel: "Check ECC" },
                      MP139: { monthly: 215, dapLabel: "Check ECC" },
                      MP169: { monthly: 200, dapLabel: "Check ECC" },
                      MP199: { monthly: 185, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 169, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 160, dapLabel: "Check ECC" },
                      MP99: { monthly: 150, dapLabel: "Check ECC" },
                      MP109: { monthly: 150, dapLabel: "Check ECC" },
                      MP139: { monthly: 140, dapLabel: "Check ECC" },
                      MP169: { monthly: 130, dapLabel: "Check ECC" },
                      MP199: { monthly: 115, dapLabel: "Check ECC" }
                    }
}
}
},
{
                storage: "1TB",
                rrp: 7299,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP109: { devicePrice: 5999, dap: 240, totalUpfront: 6239 },
                      MP139: { devicePrice: 5799, dap: 420, totalUpfront: 6219 },
                      MP169: { devicePrice: 5599, dap: 600, totalUpfront: 6199 },
                      MP199: { devicePrice: 5299, dap: 900, totalUpfront: 6199 }
                    },
                    zero24: {
                      MP48: { monthly: 304, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 270, dapLabel: "Check ECC" },
                      MP99: { monthly: 250, dapLabel: "Check ECC" },
                      MP109: { monthly: 250, dapLabel: "Check ECC" },
                      MP139: { monthly: 240, dapLabel: "Check ECC" },
                      MP169: { monthly: 220, dapLabel: "Check ECC" },
                      MP199: { monthly: 210, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 202, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 185, dapLabel: "Check ECC" },
                      MP99: { monthly: 165, dapLabel: "Check ECC" },
                      MP109: { monthly: 165, dapLabel: "Check ECC" },
                      MP139: { monthly: 155, dapLabel: "Check ECC" },
                      MP169: { monthly: 145, dapLabel: "Check ECC" },
                      MP199: { monthly: 130, dapLabel: "Check ECC" }
                    }
}
}
}
]
},
{
model: "Google Pixel 10 Pro XL 5G",
            aliases: ["google", "pixel10proxl"],
            storages: [
              {
                storage: "256GB",
                rrp: 5999,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP109: { devicePrice: 4199, dap: 120, totalUpfront: 4319 },
                      MP139: { devicePrice: 3999, dap: 300, totalUpfront: 4299 },
                      MP169: { devicePrice: 3699, dap: 600, totalUpfront: 4299 },
                      MP199: { devicePrice: 3399, dap: 900, totalUpfront: 4299 }
                    },
                    zero24: {
                      MP48: { monthly: 249, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 210, dapLabel: "Check ECC" },
                      MP99: { monthly: 200, dapLabel: "Check ECC" },
                      MP109: { monthly: 200, dapLabel: "Check ECC" },
                      MP139: { monthly: 190, dapLabel: "Check ECC" },
                      MP169: { monthly: 180, dapLabel: "Check ECC" },
                      MP199: { monthly: 160, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 166, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 150, dapLabel: "Check ECC" },
                      MP99: { monthly: 140, dapLabel: "Check ECC" },
                      MP109: { monthly: 140, dapLabel: "Check ECC" },
                      MP139: { monthly: 130, dapLabel: "Check ECC" },
                      MP169: { monthly: 120, dapLabel: "Check ECC" },
                      MP199: { monthly: 100, dapLabel: "Check ECC" }
                    }
}
}
},
{
                storage: "512GB",
                rrp: 6599,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP109: { devicePrice: 5399, dap: 120, totalUpfront: 5519 },
                      MP139: { devicePrice: 5199, dap: 320, totalUpfront: 5519 },
                      MP169: { devicePrice: 4899, dap: 600, totalUpfront: 5499 },
                      MP199: { devicePrice: 4599, dap: 900, totalUpfront: 5499 }
                    },
                    zero24: {
                      MP48: { monthly: 274, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 260, dapLabel: "Check ECC" },
                      MP99: { monthly: 245, dapLabel: "Check ECC" },
                      MP109: { monthly: 245, dapLabel: "Check ECC" },
                      MP139: { monthly: 230, dapLabel: "Check ECC" },
                      MP169: { monthly: 215, dapLabel: "Check ECC" },
                      MP199: { monthly: 200, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 183, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 175, dapLabel: "Check ECC" },
                      MP99: { monthly: 160, dapLabel: "Check ECC" },
                      MP109: { monthly: 160, dapLabel: "Check ECC" },
                      MP139: { monthly: 150, dapLabel: "Check ECC" },
                      MP169: { monthly: 140, dapLabel: "Check ECC" },
                      MP199: { monthly: 125, dapLabel: "Check ECC" }
                    }
}
}
},
{
                storage: "1TB",
                rrp: 7799,
                regions: {
                  ECEM: {
                    upfront: {
                      MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                      MP109: { devicePrice: 6399, dap: 120, totalUpfront: 6519 },
                      MP139: { devicePrice: 6199, dap: 320, totalUpfront: 6519 },
                      MP169: { devicePrice: 5899, dap: 620, totalUpfront: 6519 },
                      MP199: { devicePrice: 5599, dap: 920, totalUpfront: 6519 }
                    },
                    zero24: {
                      MP48: { monthly: 324, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 300, dapLabel: "Check ECC" },
                      MP99: { monthly: 270, dapLabel: "Check ECC" },
                      MP109: { monthly: 270, dapLabel: "Check ECC" },
                      MP139: { monthly: 260, dapLabel: "Check ECC" },
                      MP169: { monthly: 250, dapLabel: "Check ECC" },
                      MP199: { monthly: 230, dapLabel: "Check ECC" }
                    },
                    zero36: {
                      MP48: { monthly: 216, dapLabel: "NA" },
                      MP69: { monthly: "NA", dapLabel: "Check ECC" },
                      MP89: { monthly: 200, dapLabel: "Check ECC" },
                      MP99: { monthly: 180, dapLabel: "Check ECC" },
                      MP109: { monthly: 180, dapLabel: "Check ECC" },
                      MP139: { monthly: 170, dapLabel: "Check ECC" },
                      MP169: { monthly: 160, dapLabel: "Check ECC" },
                      MP199: { monthly: 145, dapLabel: "Check ECC" }
                    }
}
}
}
]
},
{
model: "Google Pixel 10 Pro Fold 5G",
aliases: ["google", "pixel10profold"],
storages: [
{
storage: "512GB",
rrp: 8599,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6899, dap: 120, totalUpfront: 7019 },
MP139: { devicePrice: 6699, dap: 320, totalUpfront: 7019 },
MP169: { devicePrice: 6399, dap: 600, totalUpfront: 6999 },
MP199: { devicePrice: 6099, dap: 900, totalUpfront: 6999 }
},
zero24: {
MP48: { monthly: 358, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 315, dapLabel: "Check ECC" },
MP109: { monthly: 315, dapLabel: "Check ECC" },
MP139: { monthly: 300, dapLabel: "Check ECC" },
MP169: { monthly: 290, dapLabel: "Check ECC" },
MP199: { monthly: 280, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 238, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 215, dapLabel: "Check ECC" },
MP109: { monthly: 215, dapLabel: "Check ECC" },
MP139: { monthly: 205, dapLabel: "Check ECC" },
MP169: { monthly: 195, dapLabel: "Check ECC" },
MP199: { monthly: 185, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Google Pixel 11 5G",
aliases: ["google", "pixel11"],
storages: [
{
storage: "256GB",
rrp: 3999,
promo: "Effective Aug 2026. Available from MP79. Monthly Zerolution pricing per PDF p.32.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3099, dap: 120, totalUpfront: 3219 },
MP139: { devicePrice: 2899, dap: 320, totalUpfront: 3219 },
MP169: { devicePrice: 2599, dap: 600, totalUpfront: 3199 },
MP199: { devicePrice: 2299, dap: 900, totalUpfront: 3199 }
},
zero24: {
MP48: { monthly: 166, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 160, dapLabel: "Check ECC" },
MP89: { monthly: 160, dapLabel: "Check ECC" },
MP99: { monthly: 145, dapLabel: "Check ECC" },
MP109: { monthly: 145, dapLabel: "Check ECC" },
MP139: { monthly: 135, dapLabel: "Check ECC" },
MP169: { monthly: 125, dapLabel: "Check ECC" },
MP199: { monthly: 105, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 111, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 108, dapLabel: "Check ECC" },
MP89: { monthly: 108, dapLabel: "Check ECC" },
MP99: { monthly: 98, dapLabel: "Check ECC" },
MP109: { monthly: 98, dapLabel: "Check ECC" },
MP139: { monthly: 88, dapLabel: "Check ECC" },
MP169: { monthly: 78, dapLabel: "Check ECC" },
MP199: { monthly: 58, dapLabel: "Check ECC" }
}
}
}
},
{
  storage: "512GB",
  rrp: 4599,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP109: { devicePrice: 3599, dap: 160, totalUpfront: 3759 },
        MP139: { devicePrice: 3399, dap: 360, totalUpfront: 3759 },
        MP169: { devicePrice: 3099, dap: 640, totalUpfront: 3739 },
        MP199: { devicePrice: 2799, dap: 940, totalUpfront: 3739 }
      },
      zero24: {
        MP48: { monthly: 191, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 188, dapLabel: "Check ECC" },
        MP89: { monthly: 188, dapLabel: "Check ECC" },
        MP99: { monthly: 170, dapLabel: "Check ECC" },
        MP109: { monthly: 170, dapLabel: "Check ECC" },
        MP139: { monthly: 160, dapLabel: "Check ECC" },
        MP169: { monthly: 150, dapLabel: "Check ECC" },
        MP199: { monthly: 130, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 127, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 125, dapLabel: "Check ECC" },
        MP89: { monthly: 125, dapLabel: "Check ECC" },
        MP99: { monthly: 110, dapLabel: "Check ECC" },
        MP109: { monthly: 110, dapLabel: "Check ECC" },
        MP139: { monthly: 100, dapLabel: "Check ECC" },
        MP169: { monthly: 90, dapLabel: "Check ECC" },
        MP199: { monthly: 75, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "Google Pixel 11 Pro 5G",
aliases: ["google", "pixel11pro"],
storages: [
{
storage: "256GB",
rrp: 4999,
promo: "Effective Aug 2026. Monthly Zerolution pricing per PDF p.32.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 4099, dap: 120, totalUpfront: 4219 },
MP139: { devicePrice: 3899, dap: 320, totalUpfront: 4219 },
MP169: { devicePrice: 3599, dap: 600, totalUpfront: 4199 },
MP199: { devicePrice: 3299, dap: 900, totalUpfront: 4199 }
},
zero24: {
MP48: { monthly: 208, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 205, dapLabel: "Check ECC" },
MP89: { monthly: 205, dapLabel: "Check ECC" },
MP99: { monthly: 190, dapLabel: "Check ECC" },
MP109: { monthly: 190, dapLabel: "Check ECC" },
MP139: { monthly: 180, dapLabel: "Check ECC" },
MP169: { monthly: 165, dapLabel: "Check ECC" },
MP199: { monthly: 145, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 138, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 135, dapLabel: "Check ECC" },
MP89: { monthly: 135, dapLabel: "Check ECC" },
MP99: { monthly: 125, dapLabel: "Check ECC" },
MP109: { monthly: 125, dapLabel: "Check ECC" },
MP139: { monthly: 115, dapLabel: "Check ECC" },
MP169: { monthly: 105, dapLabel: "Check ECC" },
MP199: { monthly: 90, dapLabel: "Check ECC" }
}
}
}
},
{
  storage: "512GB",
  rrp: 5599,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP109: { devicePrice: 4599, dap: 120, totalUpfront: 4719 },
        MP139: { devicePrice: 4399, dap: 320, totalUpfront: 4719 },
        MP169: { devicePrice: 4099, dap: 600, totalUpfront: 4699 },
        MP199: { devicePrice: 3799, dap: 900, totalUpfront: 4699 }
      },
      zero24: {
        MP48: { monthly: 233, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 230, dapLabel: "Check ECC" },
        MP89: { monthly: 230, dapLabel: "Check ECC" },
        MP99: { monthly: 215, dapLabel: "Check ECC" },
        MP109: { monthly: 215, dapLabel: "Check ECC" },
        MP139: { monthly: 205, dapLabel: "Check ECC" },
        MP169: { monthly: 190, dapLabel: "Check ECC" },
        MP199: { monthly: 175, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 155, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 150, dapLabel: "Check ECC" },
        MP89: { monthly: 150, dapLabel: "Check ECC" },
        MP99: { monthly: 140, dapLabel: "Check ECC" },
        MP109: { monthly: 140, dapLabel: "Check ECC" },
        MP139: { monthly: 130, dapLabel: "Check ECC" },
        MP169: { monthly: 120, dapLabel: "Check ECC" },
        MP199: { monthly: 105, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "Google Pixel 11 Pro XL 5G",
aliases: ["google", "pixel11proxl"],
storages: [
{
storage: "256GB",
rrp: 5999,
promo: "Effective Aug 2026. Monthly Zerolution pricing per PDF p.32.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 4599, dap: 120, totalUpfront: 4719 },
MP139: { devicePrice: 4399, dap: 320, totalUpfront: 4719 },
MP169: { devicePrice: 4099, dap: 600, totalUpfront: 4699 },
MP199: { devicePrice: 3799, dap: 900, totalUpfront: 4699 }
},
zero24: {
MP48: { monthly: 249, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 240, dapLabel: "Check ECC" },
MP89: { monthly: 240, dapLabel: "Check ECC" },
MP99: { monthly: 220, dapLabel: "Check ECC" },
MP109: { monthly: 220, dapLabel: "Check ECC" },
MP139: { monthly: 210, dapLabel: "Check ECC" },
MP169: { monthly: 195, dapLabel: "Check ECC" },
MP199: { monthly: 175, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 166, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 160, dapLabel: "Check ECC" },
MP89: { monthly: 160, dapLabel: "Check ECC" },
MP99: { monthly: 150, dapLabel: "Check ECC" },
MP109: { monthly: 150, dapLabel: "Check ECC" },
MP139: { monthly: 140, dapLabel: "Check ECC" },
MP169: { monthly: 125, dapLabel: "Check ECC" },
MP199: { monthly: 110, dapLabel: "Check ECC" }
}
}
}
},
{
  storage: "512GB",
  rrp: 6599,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP109: { devicePrice: 5099, dap: 120, totalUpfront: 5219 },
        MP139: { devicePrice: 4899, dap: 320, totalUpfront: 5219 },
        MP169: { devicePrice: 4599, dap: 600, totalUpfront: 5199 },
        MP199: { devicePrice: 4299, dap: 900, totalUpfront: 5199 }
      },
      zero24: {
        MP48: { monthly: 274, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 265, dapLabel: "Check ECC" },
        MP89: { monthly: 265, dapLabel: "Check ECC" },
        MP99: { monthly: 245, dapLabel: "Check ECC" },
        MP109: { monthly: 245, dapLabel: "Check ECC" },
        MP139: { monthly: 230, dapLabel: "Check ECC" },
        MP169: { monthly: 215, dapLabel: "Check ECC" },
        MP199: { monthly: 200, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 183, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 180, dapLabel: "Check ECC" },
        MP89: { monthly: 180, dapLabel: "Check ECC" },
        MP99: { monthly: 160, dapLabel: "Check ECC" },
        MP109: { monthly: 160, dapLabel: "Check ECC" },
        MP139: { monthly: 150, dapLabel: "Check ECC" },
        MP169: { monthly: 140, dapLabel: "Check ECC" },
        MP199: { monthly: 125, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "Google Pixel 11 Pro Fold 5G",
aliases: ["google", "pixel11profold"],
storages: [
{
storage: "512GB",
rrp: 8599,
promo: "Effective Aug 2026. Monthly Zerolution pricing per PDF p.32.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6899, dap: 120, totalUpfront: 7019 },
MP139: { devicePrice: 6699, dap: 320, totalUpfront: 7019 },
MP169: { devicePrice: 6399, dap: 600, totalUpfront: 6999 },
MP199: { devicePrice: 6099, dap: 900, totalUpfront: 6999 }
},
zero24: {
MP48: { monthly: 358, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 335, dapLabel: "Check ECC" },
MP89: { monthly: 335, dapLabel: "Check ECC" },
MP99: { monthly: 315, dapLabel: "Check ECC" },
MP109: { monthly: 315, dapLabel: "Check ECC" },
MP139: { monthly: 305, dapLabel: "Check ECC" },
MP169: { monthly: 290, dapLabel: "Check ECC" },
MP199: { monthly: 275, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 238, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 235, dapLabel: "Check ECC" },
MP89: { monthly: 235, dapLabel: "Check ECC" },
MP99: { monthly: 215, dapLabel: "Check ECC" },
MP109: { monthly: 215, dapLabel: "Check ECC" },
MP139: { monthly: 205, dapLabel: "Check ECC" },
MP169: { monthly: 195, dapLabel: "Check ECC" },
MP199: { monthly: 180, dapLabel: "Check ECC" }
}
}
}
}
]
}
]
},
{
brand: "Honor",
models: [
{
model: "Honor 400 Lite 5G",
aliases: ["honor", "honor400lite"],
storages: [
{
storage: "Default",
rrp: 1299,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 269, dap: 240, totalUpfront: 509 },
MP89: { devicePrice: 269, dap: 240, totalUpfront: 509 },
MP99: { devicePrice: 0, dap: 500, totalUpfront: 500 },
MP109: { devicePrice: 0, dap: 500, totalUpfront: 500 },
MP139: { devicePrice: 0, dap: 500, totalUpfront: 500 },
MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
},
zero24: {
MP48: { monthly: 54, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: "NA", dapLabel: "Check ECC" },
MP109: { monthly: "NA", dapLabel: "Check ECC" },
MP139: { monthly: "NA", dapLabel: "Check ECC" },
MP169: { monthly: "NA", dapLabel: "Check ECC" },
MP199: { monthly: "NA", dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: "NA", dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: "NA", dapLabel: "Check ECC" },
MP109: { monthly: "NA", dapLabel: "Check ECC" },
MP139: { monthly: "NA", dapLabel: "Check ECC" },
MP169: { monthly: "NA", dapLabel: "Check ECC" },
MP199: { monthly: "NA", dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Honor 500 Smart 5G",
 aliases: ["honor", "honor500"],
 storages: [
 {
 storage: "4+256GB",
 rrp: 1099,
 promo: "New variant effective 13 Aug 2026. FREE on MP79/89 with DAP RM200. Free on MP99 and above. ECEM Outbound Exclusive (HP75 24M): devicePrice RM80, DAP RM269, totalUpfront RM349 (eff. 9 Dec 2026, extended to 28 Feb 2027, Port-in / New / P2P).",
 regions: {
 ECEM: {
 upfront: {
 MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 0, dap: 200, totalUpfront: 200 },
 MP89: { devicePrice: 0, dap: 200, totalUpfront: 200 },
 MP99: { devicePrice: 0, dap: 200, totalUpfront: 200 },
 MP109: { devicePrice: 0, dap: 200, totalUpfront: 200 },
 MP139: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
 MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
 MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
 },
 zero24: {
 MP48: { monthly: 45, dapLabel: "NA" },
 MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 40, dapLabel: "Check ECC" },
 MP89: { monthly: 40, dapLabel: "Check ECC" },
 MP99: { monthly: 35, dapLabel: "Check ECC" },
 MP109: { monthly: 35, dapLabel: "Check ECC" },
 MP139: { monthly: 25, dapLabel: "Check ECC" },
 MP169: { monthly: 15, dapLabel: "Check ECC" },
 MP199: { monthly: 0, dapLabel: "Check ECC" }
 },
 zero36: {
 MP48: { monthly: 30, dapLabel: "NA" },
 MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 25, dapLabel: "Check ECC" },
 MP89: { monthly: 25, dapLabel: "Check ECC" },
 MP99: { monthly: 20, dapLabel: "Check ECC" },
 MP109: { monthly: 20, dapLabel: "Check ECC" },
 MP139: { monthly: 15, dapLabel: "Check ECC" },
 MP169: { monthly: 10, dapLabel: "Check ECC" },
 MP199: { monthly: 0, dapLabel: "Check ECC" }
 }
 }
 }
 },
 {
 storage: "8+256GB",
 rrp: 1099,
 promo: "Effective 13 Aug 2026: FREE on MP79 and above (DAP RM200). Port-in Special: RM20 bill rebate x 6 months (valid 1 Jul 2026 – 8 Jan 2027, MP79 & above, port-in only, not stackable with other bill rebate offers).",
 regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP99: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP109: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP139: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP169: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP199: { devicePrice: 0, dap: 200, totalUpfront: 200 }
},
zero24: {
MP48: { monthly: 45, dapLabel: "NA" },
MP69: { monthly: 40, dapLabel: "Check ECC" },
MP89: { monthly: 40, dapLabel: "Check ECC" },
MP99: { monthly: 35, dapLabel: "Check ECC" },
MP109: { monthly: 35, dapLabel: "Check ECC" },
MP139: { monthly: 25, dapLabel: "Check ECC" },
MP169: { monthly: 15, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 30, dapLabel: "NA" },
MP69: { monthly: 25, dapLabel: "Check ECC" },
MP89: { monthly: 25, dapLabel: "Check ECC" },
MP99: { monthly: 20, dapLabel: "Check ECC" },
MP109: { monthly: 20, dapLabel: "Check ECC" },
MP139: { monthly: 15, dapLabel: "Check ECC" },
MP169: { monthly: 10, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Honor 600 Lite 5G",
aliases: ["honor", "honor600lite"],
storages: [
{
storage: "256GB",
rrp: 1499,
      promo: "Price down — RM299 with MP89. Free on MP139. HP75 4G Device Rebate: RM10/month x 24 months rebate (26 Jun – 30 Sep 2026, new sign-up only, not stackable with other rebates).",
regions: {
ECEM: {
            upfront: {
              MP69: { devicePrice: 599, dap: 60, totalUpfront: 659 },
MP79: { devicePrice: 499, dap: 120, totalUpfront: 619 },
              MP89: { devicePrice: 499, dap: 120, totalUpfront: 619 },
              MP99: { devicePrice: 299, dap: 320, totalUpfront: 619 },
              MP109: { devicePrice: 299, dap: 320, totalUpfront: 619 },
              MP139: { devicePrice: 0, dap: 600, totalUpfront: 600 },
              MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
            },
            zero24: {
              MP48: { monthly: 62, dapLabel: "NA" },
              MP69: { monthly: 55, dapLabel: "Check ECC" },
MP79: { monthly: 55, dapLabel: "Check ECC" },
              MP89: { monthly: 55, dapLabel: "Check ECC" },
              MP99: { monthly: 50, dapLabel: "Check ECC" },
              MP109: { monthly: 50, dapLabel: "Check ECC" },
              MP139: { monthly: 40, dapLabel: "Check ECC" },
              MP169: { monthly: 30, dapLabel: "Check ECC" },
              MP199: { monthly: 10, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 41, dapLabel: "NA" },
              MP69: { monthly: 35, dapLabel: "Check ECC" },
MP79: { monthly: 35, dapLabel: "Check ECC" },
              MP89: { monthly: 35, dapLabel: "Check ECC" },
              MP99: { monthly: 30, dapLabel: "Check ECC" },
              MP109: { monthly: 30, dapLabel: "Check ECC" },
              MP139: { monthly: 25, dapLabel: "Check ECC" },
              MP169: { monthly: 20, dapLabel: "Check ECC" },
              MP199: { monthly: 0, dapLabel: "Check ECC" }
            }
},
HOTLINK: {
hotlink12: {
HP75: { devicePrice: 859, dap: 0, totalUpfront: 859, monthly: 75 }
},
hotlink24: {
HP75: { devicePrice: 499, dap: 120, totalUpfront: 619, monthly: 70 }
}
}
}
}
]
},
{
model: "Honor 400 5G",
aliases: ["honor", "honor400"],
storages: [
{
storage: "512GB",
rrp: 1799,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 799, dap: 480, totalUpfront: 1279 },
MP109: { devicePrice: 799, dap: 480, totalUpfront: 1279 },
MP139: { devicePrice: 299, dap: 960, totalUpfront: 1259 },
MP169: { devicePrice: 0, dap: 1250, totalUpfront: 1250 },
MP199: { devicePrice: 0, dap: 1250, totalUpfront: 1250 }
},
zero24: {
MP48: { monthly: "NA", dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 70, dapLabel: "Check ECC" },
MP109: { monthly: 70, dapLabel: "Check ECC" },
MP139: { monthly: 60, dapLabel: "Check ECC" },
MP169: { monthly: 45, dapLabel: "Check ECC" },
MP199: { monthly: 30, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 49, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 45, dapLabel: "Check ECC" },
MP109: { monthly: 45, dapLabel: "Check ECC" },
MP139: { monthly: 35, dapLabel: "Check ECC" },
MP169: { monthly: 30, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Honor 400 Pro 5G",
aliases: ["honor", "honor400pro"],
storages: [
{
storage: "512GB",
rrp: 2399,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1199, dap: 420, totalUpfront: 1619 },
MP109: { devicePrice: 1199, dap: 420, totalUpfront: 1619 },
MP139: { devicePrice: 699, dap: 900, totalUpfront: 1599 },
MP169: { devicePrice: 199, dap: 1400, totalUpfront: 1599 },
MP199: { devicePrice: 0, dap: 1600, totalUpfront: 1600 }
},
zero24: {
MP48: { monthly: 99, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 90, dapLabel: "Check ECC" },
MP109: { monthly: 90, dapLabel: "Check ECC" },
MP139: { monthly: 80, dapLabel: "Check ECC" },
MP169: { monthly: 70, dapLabel: "Check ECC" },
MP199: { monthly: 50, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 66, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 60, dapLabel: "Check ECC" },
MP109: { monthly: 60, dapLabel: "Check ECC" },
MP139: { monthly: 55, dapLabel: "Check ECC" },
MP169: { monthly: 45, dapLabel: "Check ECC" },
MP199: { monthly: 30, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Honor 600 Pro 5G",
    aliases: ["honor", "honor600pro"],
    storages: [
      {
        storage: "Default",
        rrp: 3299,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 1899, dap: 240, totalUpfront: 2139 },
              MP139: { devicePrice: 1599, dap: 540, totalUpfront: 2139 },
              MP169: { devicePrice: 1299, dap: 840, totalUpfront: 2139 },
              MP199: { devicePrice: 899, dap: 1240, totalUpfront: 2139 }
            },
            upfront36: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: 1499, dap: 640, totalUpfront: 2139 },
              MP109: { devicePrice: 1499, dap: 640, totalUpfront: 2139 },
              MP139: { devicePrice: 699, dap: 1440, totalUpfront: 2139 },
              MP169: { devicePrice: 99, dap: 2040, totalUpfront: 2139 },
              MP199: { devicePrice: 0, dap: 2100, totalUpfront: 2100 }
            },
            zero24: {
              MP48: { monthly: 137, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 110, dapLabel: "Check ECC" },
              MP109: { monthly: 110, dapLabel: "Check ECC" },
              MP139: { monthly: 100, dapLabel: "Check ECC" },
              MP169: { monthly: 85, dapLabel: "Check ECC" },
              MP199: { monthly: 65, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 91, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 75, dapLabel: "Check ECC" },
              MP109: { monthly: 75, dapLabel: "Check ECC" },
              MP139: { monthly: 65, dapLabel: "Check ECC" },
              MP169: { monthly: 55, dapLabel: "Check ECC" },
              MP199: { monthly: 40, dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
  {
    model: "Honor Magic V6 5G",
aliases: ["honor", "magicv6"],
storages: [
{
storage: "16+512GB",
rrp: 7699,
      promo: "Launch 12 Jun 2026. NEW — Zerolution 24M available. Port-in Rebate RM20x6mths applicable (14 Apr – 8 Jan 2027, excl. MP79). K2 Port-in: Additional RM100 DAP waiver (28 Jul 2026 – 31 Jan 2027, Maxis Postpaid only). Port-in Specials up to RM240 rebate (RM20 bill rebate x 12 mths on High Value Plan, in-store port-in until 8 Jan 2027).",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5999, dap: 0, totalUpfront: 5999 },
MP139: { devicePrice: 5799, dap: 180, totalUpfront: 5979 },
MP169: { devicePrice: 5599, dap: 360, totalUpfront: 5959 },
MP199: { devicePrice: 5299, dap: 660, totalUpfront: 5959 }
},
zero24: {
MP48: { monthly: 320, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 290, dapLabel: "Check ECC" },
MP109: { monthly: 290, dapLabel: "Check ECC" },
MP139: { monthly: 280, dapLabel: "Check ECC" },
MP169: { monthly: 265, dapLabel: "Check ECC" },
MP199: { monthly: 245, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 213, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 200, dapLabel: "Check ECC" },
MP109: { monthly: 200, dapLabel: "Check ECC" },
MP139: { monthly: 190, dapLabel: "Check ECC" },
MP169: { monthly: 175, dapLabel: "Check ECC" },
MP199: { monthly: 155, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Honor Magic7 Pro 5G",
    aliases: ["honor", "magic7pro"],
    storages: [
      {
        storage: "Default",
        rrp: 5199,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 2899, dap: 640, totalUpfront: 3539 },
              MP139: { devicePrice: 2699, dap: 840, totalUpfront: 3539 },
              MP169: { devicePrice: 2499, dap: 1040, totalUpfront: 3539 },
              MP199: { devicePrice: 2199, dap: 1340, totalUpfront: 3539 }
            },
            zero24: {
              MP48: { monthly: 216, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: "NA", dapLabel: "Check ECC" },
              MP109: { monthly: "NA", dapLabel: "Check ECC" },
              MP139: { monthly: "NA", dapLabel: "Check ECC" },
              MP169: { monthly: "NA", dapLabel: "Check ECC" },
              MP199: { monthly: "NA", dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: "NA", dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: "NA", dapLabel: "Check ECC" },
              MP109: { monthly: "NA", dapLabel: "Check ECC" },
              MP139: { monthly: "NA", dapLabel: "Check ECC" },
              MP169: { monthly: "NA", dapLabel: "Check ECC" },
              MP199: { monthly: "NA", dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
  {
    model: "Honor Magic V5 5G",
aliases: ["honor", "magicv5"],
storages: [
{
storage: "Default",
rrp: 5999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 4899, dap: 160, totalUpfront: 5059 },
MP139: { devicePrice: 4699, dap: 360, totalUpfront: 5059 },
MP169: { devicePrice: 4499, dap: 540, totalUpfront: 5039 },
MP199: { devicePrice: 4199, dap: 840, totalUpfront: 5039 }
},
zero24: {
MP48: { monthly: 249, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 240, dapLabel: "Check ECC" },
MP109: { monthly: 240, dapLabel: "Check ECC" },
MP139: { monthly: 225, dapLabel: "Check ECC" },
MP169: { monthly: 210, dapLabel: "Check ECC" },
MP199: { monthly: 195, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 166, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 160, dapLabel: "Check ECC" },
MP109: { monthly: 160, dapLabel: "Check ECC" },
MP139: { monthly: 150, dapLabel: "Check ECC" },
MP169: { monthly: 140, dapLabel: "Check ECC" },
MP199: { monthly: 120, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Honor Magic8 Pro 5G",
aliases: ["honor", "magic8pro"],
storages: [
{
storage: "Default",
rrp: 5199,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3399, dap: 160, totalUpfront: 3559 },
MP139: { devicePrice: 3199, dap: 360, totalUpfront: 3559 },
MP169: { devicePrice: 2899, dap: 660, totalUpfront: 3559 },
MP199: { devicePrice: 2599, dap: 960, totalUpfront: 3559 }
},
zero24: {
MP48: { monthly: 216, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 160, dapLabel: "Check ECC" },
MP109: { monthly: 160, dapLabel: "Check ECC" },
MP139: { monthly: 150, dapLabel: "Check ECC" },
MP169: { monthly: 140, dapLabel: "Check ECC" },
MP199: { monthly: 125, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 144, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 110, dapLabel: "Check ECC" },
MP109: { monthly: 110, dapLabel: "Check ECC" },
MP139: { monthly: 100, dapLabel: "Check ECC" },
MP169: { monthly: 90, dapLabel: "Check ECC" },
MP199: { monthly: 75, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
    model: "Honor X9d 5G",
    aliases: ["honor", "x9d"],
    storages: [
      {
        storage: "512GB",
        rrp: 1999,
        promo: "Repriced eff 11 Jun 2026.",
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: 899, dap: 240, totalUpfront: 1139 },
              MP109: { devicePrice: 899, dap: 240, totalUpfront: 1139 },
              MP139: { devicePrice: 399, dap: 740, totalUpfront: 1139 },
              MP169: { devicePrice: 0, dap: 1140, totalUpfront: 1140 },
              MP199: { devicePrice: 0, dap: 1140, totalUpfront: 1140 }
            },
            upfront36: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: 499, dap: 640, totalUpfront: 1139 },
              MP109: { devicePrice: 499, dap: 640, totalUpfront: 1139 },
              MP139: { devicePrice: 0, dap: 1140, totalUpfront: 1140 },
              MP169: { devicePrice: 0, dap: 1140, totalUpfront: 1140 },
              MP199: { devicePrice: 0, dap: 1140, totalUpfront: 1140 }
            },
            zero24: {
              MP48: { monthly: 83, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "NA" },
              MP99: { monthly: 75, dapLabel: "Check ECC" },
              MP109: { monthly: 75, dapLabel: "Check ECC" },
              MP139: { monthly: 65, dapLabel: "Check ECC" },
              MP169: { monthly: 50, dapLabel: "Check ECC" },
              MP199: { monthly: 30, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 55, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "NA" },
              MP99: { monthly: 50, dapLabel: "Check ECC" },
              MP109: { monthly: 50, dapLabel: "Check ECC" },
              MP139: { monthly: 45, dapLabel: "Check ECC" },
              MP169: { monthly: 35, dapLabel: "Check ECC" },
              MP199: { monthly: 20, dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
{
model: "Honor X9e Pro 5G",
aliases: ["honor", "x9epro"],
storages: [
{
  storage: "8+512GB",
  rrp: 2399,
  promo: "NEW eff 8 Oct 2026. Royal Purple / Black. Gifts worth RM927: 1-year extended warranty, 730-day front & back crack warranty, 730-day liquid damage protection.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 899, dap: 360, totalUpfront: 1259 },
        MP109: { devicePrice: 899, dap: 360, totalUpfront: 1259 },
        MP139: { devicePrice: 499, dap: 720, totalUpfront: 1219 },
        MP169: { devicePrice: 0, dap: 1200, totalUpfront: 1200 },
        MP199: { devicePrice: 0, dap: 1200, totalUpfront: 1200 }
      },
      upfront36: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 499, dap: 720, totalUpfront: 1219 },
        MP109: { devicePrice: 499, dap: 720, totalUpfront: 1219 },
        MP139: { devicePrice: 0, dap: 1200, totalUpfront: 1200 },
        MP169: { devicePrice: 0, dap: 1200, totalUpfront: 1200 },
        MP199: { devicePrice: 0, dap: 1200, totalUpfront: 1200 }
      },
      zero24: {
        MP48: { monthly: 99, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 90, dapLabel: "Check ECC" },
        MP89: { monthly: 90, dapLabel: "Check ECC" },
        MP99: { monthly: 80, dapLabel: "Check ECC" },
        MP109: { monthly: 80, dapLabel: "Check ECC" },
        MP139: { monthly: 70, dapLabel: "Check ECC" },
        MP169: { monthly: 55, dapLabel: "Check ECC" },
        MP199: { monthly: 40, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 66, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 60, dapLabel: "Check ECC" },
        MP89: { monthly: 60, dapLabel: "Check ECC" },
        MP99: { monthly: 55, dapLabel: "Check ECC" },
        MP109: { monthly: 55, dapLabel: "Check ECC" },
        MP139: { monthly: 45, dapLabel: "Check ECC" },
        MP169: { monthly: 35, dapLabel: "Check ECC" },
        MP199: { monthly: 25, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "Honor 600 5G",
    aliases: ["honor", "honor600"],
    storages: [
      {
        storage: "Default",
        rrp: 2599,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP109: { devicePrice: 1099, dap: 300, totalUpfront: 1399 },
              MP139: { devicePrice: 799, dap: 600, totalUpfront: 1399 },
              MP169: { devicePrice: 199, dap: 1200, totalUpfront: 1399 },
              MP199: { devicePrice: 0, dap: 1400, totalUpfront: 1400 }
            },
            upfront36: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: 699, dap: 700, totalUpfront: 1399 },
              MP109: { devicePrice: 699, dap: 700, totalUpfront: 1399 },
              MP139: { devicePrice: 0, dap: 1400, totalUpfront: 1400 },
              MP169: { devicePrice: 0, dap: 1400, totalUpfront: 1400 },
              MP199: { devicePrice: 0, dap: 1400, totalUpfront: 1400 }
            },
            zero24: {
              MP48: { monthly: 108, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 90, dapLabel: "Check ECC" },
              MP109: { monthly: 90, dapLabel: "Check ECC" },
              MP139: { monthly: 80, dapLabel: "Check ECC" },
              MP169: { monthly: 70, dapLabel: "Check ECC" },
              MP199: { monthly: 50, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 72, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 60, dapLabel: "Check ECC" },
              MP109: { monthly: 60, dapLabel: "Check ECC" },
              MP139: { monthly: 55, dapLabel: "Check ECC" },
              MP169: { monthly: 45, dapLabel: "Check ECC" },
              MP199: { monthly: 30, dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
{
model: "Honor 600s 5G",
aliases: ["honor", "600s"],
storages: [
{
  storage: "4+256GB",
  rrp: 1299,
  promo: "NEW eff 8 Oct 2026. Dessert Gold / Velvet Black. Comes with Extended Warranty worth RM99 (Honor activates it on collection).",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: 199, dap: 180, totalUpfront: 379 },
        MP89: { devicePrice: 199, dap: 180, totalUpfront: 379 },
        MP99: { devicePrice: 59, dap: 300, totalUpfront: 359 },
        MP109: { devicePrice: 59, dap: 300, totalUpfront: 359 },
        MP139: { devicePrice: 0, dap: 360, totalUpfront: 360 },
        MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
      },
      upfront36: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 0, dap: 360, totalUpfront: 360 },
        MP109: { devicePrice: 0, dap: 360, totalUpfront: 360 },
        MP139: { devicePrice: 0, dap: 360, totalUpfront: 360 },
        MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
      },
      zero24: {
        MP48: { monthly: 54, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 50, dapLabel: "Check ECC" },
        MP89: { monthly: 50, dapLabel: "Check ECC" },
        MP99: { monthly: 40, dapLabel: "Check ECC" },
        MP109: { monthly: 40, dapLabel: "Check ECC" },
        MP139: { monthly: 30, dapLabel: "Check ECC" },
        MP169: { monthly: 20, dapLabel: "Check ECC" },
        MP199: { monthly: 0, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 36, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 30, dapLabel: "Check ECC" },
        MP89: { monthly: 30, dapLabel: "Check ECC" },
        MP99: { monthly: 25, dapLabel: "Check ECC" },
        MP109: { monthly: 25, dapLabel: "Check ECC" },
        MP139: { monthly: 20, dapLabel: "Check ECC" },
        MP169: { monthly: 10, dapLabel: "Check ECC" },
        MP199: { monthly: 0, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
  
  
  {
model: "Honor Pad 10 5G",
aliases: ["honor", "pad10"],
storages: [
{
        storage: "Default",
        rrp: 2199,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: 699, dap: 540, totalUpfront: 1239 },
              MP109: { devicePrice: 699, dap: 540, totalUpfront: 1239 },
              MP139: { devicePrice: 399, dap: 840, totalUpfront: 1239 },
              MP169: { devicePrice: 0, dap: 1200, totalUpfront: 1200 },
              MP199: { devicePrice: 0, dap: 1200, totalUpfront: 1200 }
            },
            zero24: {
              MP48: { monthly: 92, dapLabel: "NA" },
              MP69: { monthly: 70, dapLabel: "Check ECC" },
              MP89: { monthly: 70, dapLabel: "Check ECC" },
              MP99: { monthly: 65, dapLabel: "Check ECC" },
              MP109: { monthly: 65, dapLabel: "Check ECC" },
              MP139: { monthly: 60, dapLabel: "Check ECC" },
              MP169: { monthly: 50, dapLabel: "Check ECC" },
              MP199: { monthly: 30, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 61, dapLabel: "NA" },
              MP69: { monthly: 45, dapLabel: "Check ECC" },
              MP89: { monthly: 45, dapLabel: "Check ECC" },
              MP99: { monthly: 40, dapLabel: "Check ECC" },
              MP109: { monthly: 40, dapLabel: "Check ECC" },
              MP139: { monthly: 35, dapLabel: "Check ECC" },
              MP169: { monthly: 30, dapLabel: "Check ECC" },
              MP199: { monthly: 15, dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
{
model: "Honor Pad 20 5G",
aliases: ["honor", "pad20"],
storages: [
{
  storage: "8+256GB",
  rrp: 2299,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 1299, dap: 240, totalUpfront: 1539 },
        MP109: { devicePrice: 1299, dap: 240, totalUpfront: 1539 },
        MP139: { devicePrice: 899, dap: 640, totalUpfront: 1539 },
        MP169: { devicePrice: 499, dap: 1040, totalUpfront: 1539 },
        MP199: { devicePrice: 0, dap: 1540, totalUpfront: 1540 }
      },
      zero24: {
        MP48: { monthly: 95, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 90, dapLabel: "Check ECC" },
        MP89: { monthly: 90, dapLabel: "Check ECC" },
        MP99: { monthly: 85, dapLabel: "Check ECC" },
        MP109: { monthly: 85, dapLabel: "Check ECC" },
        MP139: { monthly: 80, dapLabel: "Check ECC" },
        MP169: { monthly: 70, dapLabel: "Check ECC" },
        MP199: { monthly: 50, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 63, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 60, dapLabel: "Check ECC" },
        MP89: { monthly: 60, dapLabel: "Check ECC" },
        MP99: { monthly: 55, dapLabel: "Check ECC" },
        MP109: { monthly: 55, dapLabel: "Check ECC" },
        MP139: { monthly: 50, dapLabel: "Check ECC" },
        MP169: { monthly: 45, dapLabel: "Check ECC" },
        MP199: { monthly: 30, dapLabel: "Check ECC" }
      }
    }
  }
}
]
}
  ]
},

{
brand: "Huawei",
models: [
{
model: "Huawei Pura 80 Pro",
aliases: ["huawei", "pura80pro"],
storages: [
{
storage: "Default",
rrp: 4599,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 2899, dap: 240, totalUpfront: 3139 },
MP139: { devicePrice: 2699, dap: 440, totalUpfront: 3139 },
MP169: { devicePrice: 2499, dap: 600, totalUpfront: 3099 },
MP199: { devicePrice: 2199, dap: 900, totalUpfront: 3099 }
},
zero24: {
MP48: { monthly: 191, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: "NA", dapLabel: "Check ECC" },
MP109: { monthly: 145, dapLabel: "Check ECC" },
MP139: { monthly: 145, dapLabel: "Check ECC" },
MP169: { monthly: 120, dapLabel: "Check ECC" },
MP199: { monthly: 100, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 127, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: "NA", dapLabel: "Check ECC" },
MP109: { monthly: 100, dapLabel: "Check ECC" },
MP139: { monthly: 90, dapLabel: "Check ECC" },
MP169: { monthly: 80, dapLabel: "Check ECC" },
MP199: { monthly: 60, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
  model: "Huawei Pura 90s Pro 5G",
  aliases: ["huawei", "pura90spro", "pura90s", "maxis exclusive"],
  storages: [
    {
      storage: "256GB",
      rrp: 3699,
      promo: "Gift: FREE Huawei MatePad SE 11\" LTE worth RM999 (while stocks last, Bundle ID). Maxis Exclusive Model.",
      regions: {
        ECEM: {
          upfront: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP109: { devicePrice: 1899, dap: 180, totalUpfront: 2079 },
            MP139: { devicePrice: 1399, dap: 680, totalUpfront: 2079 },
            MP169: { devicePrice: 999, dap: 1080, totalUpfront: 2079 },
            MP199: { devicePrice: 199, dap: 1880, totalUpfront: 2079 }
          },
          upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 1199, dap: 880, totalUpfront: 2079 },
            MP109: { devicePrice: 1199, dap: 880, totalUpfront: 2079 },
            MP139: { devicePrice: 699, dap: 1360, totalUpfront: 2059 },
            MP169: { devicePrice: 0, dap: 2060, totalUpfront: 2060 },
            MP199: { devicePrice: 0, dap: 2060, totalUpfront: 2060 }
          },
          zero24: {
            MP48: { monthly: 154, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
            MP89: { monthly: "NA", dapLabel: "Check ECC" },
            MP99: { monthly: 110, dapLabel: "Check ECC" },
            MP109: { monthly: 110, dapLabel: "Check ECC" },
            MP139: { monthly: 85, dapLabel: "Check ECC" },
            MP169: { monthly: 75, dapLabel: "Check ECC" },
            MP199: { monthly: 55, dapLabel: "Check ECC" }
          },
          zero36: {
            MP48: { monthly: 102, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
            MP89: { monthly: "NA", dapLabel: "Check ECC" },
            MP99: { monthly: 75, dapLabel: "Check ECC" },
            MP109: { monthly: 75, dapLabel: "Check ECC" },
            MP139: { monthly: 55, dapLabel: "Check ECC" },
            MP169: { monthly: 45, dapLabel: "Check ECC" },
            MP199: { monthly: 30, dapLabel: "Check ECC" }
          }
        }
      }
    }
  ]
},
{
  model: "Huawei Pura 90s Pro Max 5G",
  aliases: ["huawei", "pura90spromax", "pura90s", "maxis exclusive"],
  storages: [
    {
      storage: "512GB",
      rrp: 4899,
      regions: {
        ECEM: {
          upfront: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP109: { devicePrice: 3199, dap: 160, totalUpfront: 3359 },
            MP139: { devicePrice: 2999, dap: 360, totalUpfront: 3359 },
            MP169: { devicePrice: 2699, dap: 660, totalUpfront: 3359 },
            MP199: { devicePrice: 2399, dap: 960, totalUpfront: 3359 }
          },
          zero24: {
            MP48: { monthly: 204, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
            MP89: { monthly: "NA", dapLabel: "Check ECC" },
            MP99: { monthly: 160, dapLabel: "Check ECC" },
            MP109: { monthly: 160, dapLabel: "Check ECC" },
            MP139: { monthly: 150, dapLabel: "Check ECC" },
            MP169: { monthly: 135, dapLabel: "Check ECC" },
            MP199: { monthly: 115, dapLabel: "Check ECC" }
          },
          zero36: {
            MP48: { monthly: 136, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
            MP89: { monthly: "NA", dapLabel: "Check ECC" },
            MP99: { monthly: 110, dapLabel: "Check ECC" },
            MP109: { monthly: 110, dapLabel: "Check ECC" },
            MP139: { monthly: 100, dapLabel: "Check ECC" },
            MP169: { monthly: 90, dapLabel: "Check ECC" },
            MP199: { monthly: 70, dapLabel: "Check ECC" }
          }
        }
      }
    }
  ]
},
{
model: "Huawei Mate 80 Pro",
aliases: ["huawei", "mate80pro"],
storages: [
{
storage: "Default",
rrp: 3999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 2699, dap: 120, totalUpfront: 2819 },
MP139: { devicePrice: 2499, dap: 320, totalUpfront: 2819 },
MP169: { devicePrice: 2199, dap: 620, totalUpfront: 2819 },
MP199: { devicePrice: 1999, dap: 820, totalUpfront: 2819 }
},
zero24: {
MP48: { monthly: 166, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 130, dapLabel: "Check ECC" },
MP109: { monthly: 130, dapLabel: "Check ECC" },
MP139: { monthly: 120, dapLabel: "Check ECC" },
MP169: { monthly: 110, dapLabel: "Check ECC" },
MP199: { monthly: 90, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 111, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 90, dapLabel: "Check ECC" },
MP109: { monthly: 90, dapLabel: "Check ECC" },
MP139: { monthly: 80, dapLabel: "Check ECC" },
MP169: { monthly: 70, dapLabel: "Check ECC" },
MP199: { monthly: 55, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Huawei Mate X7",
aliases: ["huawei", "matex7"],
storages: [
{
storage: "Default",
rrp: 8688,
promo: "Gift: Freebuds 7i worth RM329 (while stocks last). Use Bundle B ID.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6399, dap: 200, totalUpfront: 6599 },
MP139: { devicePrice: 6199, dap: 400, totalUpfront: 6599 },
MP169: { devicePrice: 5999, dap: 600, totalUpfront: 6599 },
MP199: { devicePrice: 5699, dap: 900, totalUpfront: 6599 }
},
zero24: {
MP48: { monthly: 362, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 305, dapLabel: "Check ECC" },
MP109: { monthly: 305, dapLabel: "Check ECC" },
MP139: { monthly: 295, dapLabel: "Check ECC" },
MP169: { monthly: 280, dapLabel: "Check ECC" },
MP199: { monthly: 260, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 241, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 210, dapLabel: "Check ECC" },
MP109: { monthly: 210, dapLabel: "Check ECC" },
MP139: { monthly: 200, dapLabel: "Check ECC" },
MP169: { monthly: 190, dapLabel: "Check ECC" },
MP199: { monthly: 170, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Huawei Mate XT",
aliases: ["huawei", "matext"],
storages: [
{
storage: "Default",
rrp: 14999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 11499, dap: 180, totalUpfront: 11679 },
MP139: { devicePrice: 11299, dap: 360, totalUpfront: 11659 },
MP169: { devicePrice: 10999, dap: 660, totalUpfront: 11659 },
MP199: { devicePrice: 10699, dap: 960, totalUpfront: 11659 }
},
zero24: {
MP48: { monthly: 624, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 569, dapLabel: "Check ECC" },
MP109: { monthly: 569, dapLabel: "Check ECC" },
MP139: { monthly: 559, dapLabel: "Check ECC" },
MP169: { monthly: 549, dapLabel: "Check ECC" },
MP199: { monthly: 529, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 416, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 409, dapLabel: "Check ECC" },
MP109: { monthly: 409, dapLabel: "Check ECC" },
MP139: { monthly: 399, dapLabel: "Check ECC" },
MP169: { monthly: 389, dapLabel: "Check ECC" },
MP199: { monthly: 369, dapLabel: "Check ECC" }
}
}
}
}
]
}
]
},
{
brand: "Nubia",
models: [
{
model: "Nubia Neo 3 GT 5G",
aliases: ["nubia", "neo3gt"],
storages: [
{
storage: "Default",
rrp: 1199,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 299, dap: 100, totalUpfront: 399 },
MP89: { devicePrice: 299, dap: 100, totalUpfront: 399 },
MP99: { devicePrice: 0, dap: 360, totalUpfront: 360 },
MP109: { devicePrice: 0, dap: 360, totalUpfront: 360 },
MP139: { devicePrice: 0, dap: 360, totalUpfront: 360 },
MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
},
zero24: {
MP48: { monthly: 49, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: "NA", dapLabel: "NA" },
MP109: { monthly: "NA", dapLabel: "NA" },
MP139: { monthly: "NA", dapLabel: "NA" },
MP169: { monthly: "NA", dapLabel: "NA" },
MP199: { monthly: "NA", dapLabel: "NA" }
},
zero36: {
MP48: { monthly: "NA", dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: "NA", dapLabel: "NA" },
MP109: { monthly: "NA", dapLabel: "NA" },
MP139: { monthly: "NA", dapLabel: "NA" },
MP169: { monthly: "NA", dapLabel: "NA" },
MP199: { monthly: "NA", dapLabel: "NA" }
}
}
}
}
]
},
{
model: "Nubia A77 5G",
aliases: ["nubia", "a77"],
storages: [
{
  storage: "6+128GB",
  rrp: 1099,
  promo: "Upfront on MP79 only.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: 29, dap: 400, totalUpfront: 429 },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP109: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP139: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
      }
    }
  }
}
]
}
]
},
{
brand: "Oppo",
models: [
{
model: "Oppo A6t 5G",
aliases: ["oppo", "a6t"],
storages: [{
storage: "6+256GB",
rrp: 1099,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 0, dap: 180, totalUpfront: 180 },
MP89: { devicePrice: 0, dap: 180, totalUpfront: 180 },
MP99: { devicePrice: 0, dap: 180, totalUpfront: 180 },
MP109: { devicePrice: 0, dap: 180, totalUpfront: 180 },
MP139: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
},
zero24: {
MP48: { monthly: 45, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: "NA", dapLabel: "NA" },
MP109: { monthly: "NA", dapLabel: "NA" },
MP139: { monthly: "NA", dapLabel: "NA" },
MP169: { monthly: "NA", dapLabel: "NA" },
MP199: { monthly: "NA", dapLabel: "NA" }
}
}
}
},
      {
        storage: "4+256GB",
        rrp: 1299,
        regions: {
          ECEM: {
            upfront: {
              MP69: { devicePrice: 99, dap: 120, totalUpfront: 219 },
MP79: { devicePrice: 299, dap: 160, totalUpfront: 459 },
              MP89: { devicePrice: 299, dap: 160, totalUpfront: 459 },
              MP99: { devicePrice: 129, dap: 300, totalUpfront: 429 },
              MP109: { devicePrice: 129, dap: 300, totalUpfront: 429 },
              MP139: { devicePrice: 0, dap: 420, totalUpfront: 420 },
              MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
            },
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 0, dap: 420, totalUpfront: 420 },
            MP109: { devicePrice: 0, dap: 420, totalUpfront: 420 },
            MP139: { devicePrice: 0, dap: 420, totalUpfront: 420 },
            MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
          },
            zero24: {
              MP48: { monthly: 54, dapLabel: "NA" },
              MP69: { monthly: 40, dapLabel: "Check ECC" },
MP79: { monthly: 45, dapLabel: "Check ECC" },
              MP89: { monthly: 45, dapLabel: "Check ECC" },
              MP99: { monthly: 40, dapLabel: "Check ECC" },
              MP109: { monthly: 40, dapLabel: "Check ECC" },
              MP139: { monthly: 30, dapLabel: "Check ECC" },
              MP169: { monthly: 20, dapLabel: "Check ECC" },
              MP199: { monthly: 5, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 36, dapLabel: "NA" },
              MP69: { monthly: 25, dapLabel: "Check ECC" },
MP79: { monthly: 30, dapLabel: "Check ECC" },
              MP89: { monthly: 30, dapLabel: "Check ECC" },
              MP99: { monthly: 25, dapLabel: "Check ECC" },
              MP109: { monthly: 25, dapLabel: "Check ECC" },
              MP139: { monthly: 20, dapLabel: "Check ECC" },
              MP169: { monthly: 10, dapLabel: "Check ECC" },
              MP199: { monthly: 0, dapLabel: "Check ECC" }
            }
          }
        }
      }]
},
{
model: "Oppo A6 5G",
aliases: ["oppo", "a6"],
storages: [{
storage: "8+512GB",
rrp: 1799,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 599, dap: 200, totalUpfront: 799 },
MP89: { devicePrice: 599, dap: 200, totalUpfront: 799 },
MP99: { devicePrice: 299, dap: 480, totalUpfront: 779 },
MP109: { devicePrice: 299, dap: 480, totalUpfront: 779 },
MP139: { devicePrice: 0, dap: 780, totalUpfront: 780 },
MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
},
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 0, dap: 780, totalUpfront: 780 },
MP109: { devicePrice: 0, dap: 780, totalUpfront: 780 },
MP139: { devicePrice: 0, dap: 780, totalUpfront: 780 },
MP169: { devicePrice: 0, dap: 780, totalUpfront: 780 },
MP199: { devicePrice: 0, dap: 780, totalUpfront: 780 }
},
zero24: {
MP48: { monthly: 74, dapLabel: "NA" },
MP69: { monthly: 60, dapLabel: "Check ECC" },
MP79: { monthly: 60, dapLabel: "Check ECC" },
MP89: { monthly: 60, dapLabel: "Check ECC" },
MP99: { monthly: 55, dapLabel: "Check ECC" },
MP109: { monthly: 55, dapLabel: "Check ECC" },
MP139: { monthly: 45, dapLabel: "Check ECC" },
MP169: { monthly: 35, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 49, dapLabel: "NA" },
MP69: { monthly: 40, dapLabel: "Check ECC" },
MP79: { monthly: 40, dapLabel: "Check ECC" },
MP89: { monthly: 40, dapLabel: "Check ECC" },
MP99: { monthly: 35, dapLabel: "Check ECC" },
MP109: { monthly: 35, dapLabel: "Check ECC" },
MP139: { monthly: 30, dapLabel: "Check ECC" },
MP169: { monthly: 20, dapLabel: "Check ECC" },
MP199: { monthly: 10, dapLabel: "Check ECC" }
}
}
}
}]
},
{
model: "Oppo Reno 15F 5G",
        aliases: ["oppo", "reno15f"],
        storages: [
          {
            storage: "Default",
            rrp: 1599,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 499, dap: 240, totalUpfront: 739 },
                  MP109: { devicePrice: 499, dap: 240, totalUpfront: 739 },
                  MP139: { devicePrice: 0, dap: 720, totalUpfront: 720 },
                  MP169: { devicePrice: 0, dap: 720, totalUpfront: 720 },
                  MP199: { devicePrice: 0, dap: 720, totalUpfront: 720 }
                },
                upfront36: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 0, dap: 720, totalUpfront: 720 },
                  MP109: { devicePrice: 0, dap: 720, totalUpfront: 720 },
                  MP139: { devicePrice: 0, dap: 720, totalUpfront: 720 },
                  MP169: { devicePrice: 0, dap: 720, totalUpfront: 720 },
                  MP199: { devicePrice: 0, dap: 720, totalUpfront: 720 }
                },
zero24: {
MP48: { monthly: 66, dapLabel: "NA" },
MP69: { monthly: 60, dapLabel: "Check ECC" },
MP89: { monthly: 60, dapLabel: "Check ECC" },
MP99: { monthly: 55, dapLabel: "Check ECC" },
MP109: { monthly: 55, dapLabel: "Check ECC" },
MP139: { monthly: 45, dapLabel: "Check ECC" },
MP169: { monthly: 35, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 44, dapLabel: "NA" },
MP69: { monthly: 40, dapLabel: "Check ECC" },
MP89: { monthly: 40, dapLabel: "Check ECC" },
MP99: { monthly: 35, dapLabel: "Check ECC" },
MP109: { monthly: 35, dapLabel: "Check ECC" },
MP139: { monthly: 30, dapLabel: "Check ECC" },
MP169: { monthly: 20, dapLabel: "Check ECC" },
MP199: { monthly: 10, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Oppo Reno 15 5G",
        aliases: ["oppo", "reno15"],
        storages: [
          {
            storage: "Default",
            rrp: 2599,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 1099, dap: 320, totalUpfront: 1419 },
                  MP109: { devicePrice: 1099, dap: 320, totalUpfront: 1419 },
                  MP139: { devicePrice: 599, dap: 820, totalUpfront: 1419 },
                  MP169: { devicePrice: 199, dap: 1220, totalUpfront: 1419 },
                  MP199: { devicePrice: 0, dap: 1400, totalUpfront: 1400 }
                },
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 699, dap: 720, totalUpfront: 1419 },
MP109: { devicePrice: 699, dap: 720, totalUpfront: 1419 },
MP139: { devicePrice: 0, dap: 1400, totalUpfront: 1400 },
MP169: { devicePrice: 0, dap: 1400, totalUpfront: 1400 },
MP199: { devicePrice: 0, dap: 1400, totalUpfront: 1400 }
            },
            zero24: {
              MP48: { monthly: 108, dapLabel: "NA" },
              MP69: { monthly: 85, dapLabel: "Check ECC" },
              MP89: { monthly: 85, dapLabel: "Check ECC" },
              MP99: { monthly: 75, dapLabel: "Check ECC" },
              MP109: { monthly: 75, dapLabel: "Check ECC" },
              MP139: { monthly: 65, dapLabel: "Check ECC" },
              MP169: { monthly: 55, dapLabel: "Check ECC" },
              MP199: { monthly: 40, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 72, dapLabel: "NA" },
              MP69: { monthly: 55, dapLabel: "Check ECC" },
              MP89: { monthly: 55, dapLabel: "Check ECC" },
              MP99: { monthly: 50, dapLabel: "Check ECC" },
              MP109: { monthly: 50, dapLabel: "Check ECC" },
              MP139: { monthly: 45, dapLabel: "Check ECC" },
              MP169: { monthly: 35, dapLabel: "Check ECC" },
              MP199: { monthly: 25, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Oppo Reno 15 Pro 5G",
        aliases: ["oppo", "reno15pro"],
        storages: [
          {
            storage: "Default",
            rrp: 3299,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 1599, dap: 300, totalUpfront: 1899 },
                  MP109: { devicePrice: 1599, dap: 300, totalUpfront: 1899 },
                  MP139: { devicePrice: 1099, dap: 800, totalUpfront: 1899 },
                  MP169: { devicePrice: 699, dap: 1200, totalUpfront: 1899 },
                  MP199: { devicePrice: 199, dap: 1700, totalUpfront: 1899 }
                },
            upfront36: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP99: { devicePrice: 1199, dap: 700, totalUpfront: 1899 },
              MP109: { devicePrice: 1199, dap: 700, totalUpfront: 1899 },
              MP139: { devicePrice: 499, dap: 1400, totalUpfront: 1899 },
              MP169: { devicePrice: 0, dap: 1900, totalUpfront: 1900 },
              MP199: { devicePrice: 0, dap: 1900, totalUpfront: 1900 }
            },
            zero24: {
              MP48: { monthly: 137, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 90, dapLabel: "Check ECC" },
              MP109: { monthly: 90, dapLabel: "Check ECC" },
              MP139: { monthly: 80, dapLabel: "Check ECC" },
              MP169: { monthly: 70, dapLabel: "Check ECC" },
              MP199: { monthly: 55, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 91, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
              MP89: { monthly: "NA", dapLabel: "Check ECC" },
              MP99: { monthly: 60, dapLabel: "Check ECC" },
              MP109: { monthly: 60, dapLabel: "Check ECC" },
              MP139: { monthly: 55, dapLabel: "Check ECC" },
              MP169: { monthly: 45, dapLabel: "Check ECC" },
              MP199: { monthly: 35, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
  model: "Oppo Reno16F 5G",
  aliases: ["oppo", "reno16f"],
  storages: [
    {
      storage: "Default",
      rrp: 2299,
      promo: "FREE gifts worth RM538 (Reno 16 Gift Box + 1-Yr Extended Warranty + RM100 Accessory Voucher + Tempered Glass Voucher). Redeem in MyOppo App 9 Jul - 31 Aug 2026.",
      regions: {
        ECEM: {
          upfront: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 1099, dap: 320, totalUpfront: 1419 },
            MP109: { devicePrice: 1099, dap: 320, totalUpfront: 1419 },
            MP139: { devicePrice: 599, dap: 820, totalUpfront: 1419 },
            MP169: { devicePrice: 0, dap: 1400, totalUpfront: 1400 },
            MP199: { devicePrice: 0, dap: 1400, totalUpfront: 1400 }
          },
          upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 699, dap: 720, totalUpfront: 1419 },
            MP109: { devicePrice: 699, dap: 720, totalUpfront: 1419 },
            MP139: { devicePrice: 0, dap: 1400, totalUpfront: 1400 },
            MP169: { devicePrice: 0, dap: 1400, totalUpfront: 1400 },
            MP199: { devicePrice: 0, dap: 1400, totalUpfront: 1400 }
          },
          zero24: {
            MP48: { monthly: 95, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 85, dapLabel: "Check ECC" },
            MP89: { monthly: 85, dapLabel: "Check ECC" },
            MP99: { monthly: 75, dapLabel: "Check ECC" },
            MP109: { monthly: 75, dapLabel: "Check ECC" },
            MP139: { monthly: 65, dapLabel: "Check ECC" },
            MP169: { monthly: 50, dapLabel: "Check ECC" },
            MP199: { monthly: 30, dapLabel: "Check ECC" }
          },
          zero36: {
            MP48: { monthly: 63, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 60, dapLabel: "Check ECC" },
            MP89: { monthly: 60, dapLabel: "Check ECC" },
            MP99: { monthly: 50, dapLabel: "Check ECC" },
            MP109: { monthly: 50, dapLabel: "Check ECC" },
            MP139: { monthly: 40, dapLabel: "Check ECC" },
            MP169: { monthly: 30, dapLabel: "Check ECC" },
            MP199: { monthly: 20, dapLabel: "Check ECC" }
          }
        }
      }
    }
  ]
},

{
  model: "Oppo Reno16 5G",
  aliases: ["oppo", "reno16"],
  storages: [
    {
      storage: "Default",
      rrp: 2999,
      promo: "FREE gifts worth RM538 (Reno 16 Gift Box + 1-Yr Extended Warranty + RM100 Accessory Voucher + Tempered Glass Voucher). Redeem in MyOppo App 9 Jul - 31 Aug 2026.",
      regions: {
        ECEM: {
          upfront: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 1599, dap: 300, totalUpfront: 1899 },
            MP109: { devicePrice: 1599, dap: 300, totalUpfront: 1899 },
            MP139: { devicePrice: 1099, dap: 800, totalUpfront: 1899 },
            MP169: { devicePrice: 699, dap: 1200, totalUpfront: 1899 },
            MP199: { devicePrice: 0, dap: 1900, totalUpfront: 1900 }
          },
          upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 1199, dap: 700, totalUpfront: 1899 },
            MP109: { devicePrice: 1199, dap: 700, totalUpfront: 1899 },
            MP139: { devicePrice: 299, dap: 1600, totalUpfront: 1899 },
            MP169: { devicePrice: 0, dap: 1900, totalUpfront: 1900 },
            MP199: { devicePrice: 0, dap: 1900, totalUpfront: 1900 }
          },
          zero24: {
            MP48: { monthly: 124, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 110, dapLabel: "Check ECC" },
            MP89: { monthly: 110, dapLabel: "Check ECC" },
            MP99: { monthly: 100, dapLabel: "Check ECC" },
            MP109: { monthly: 100, dapLabel: "Check ECC" },
            MP139: { monthly: 90, dapLabel: "Check ECC" },
            MP169: { monthly: 75, dapLabel: "Check ECC" },
            MP199: { monthly: 55, dapLabel: "Check ECC" }
          },
          zero36: {
            MP48: { monthly: 83, dapLabel: "NA" },
            MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 75, dapLabel: "Check ECC" },
            MP89: { monthly: 75, dapLabel: "Check ECC" },
            MP99: { monthly: 65, dapLabel: "Check ECC" },
            MP109: { monthly: 65, dapLabel: "Check ECC" },
            MP139: { monthly: 55, dapLabel: "Check ECC" },
            MP169: { monthly: 45, dapLabel: "Check ECC" },
            MP199: { monthly: 30, dapLabel: "Check ECC" }
          }
        }
      }
    }
  ]
},
{
model: "Oppo Find N6 5G",
  aliases: ["oppo", "findn6"],
storages: [
{
storage: "Default",
rrp: 8699,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6999, dap: 0, totalUpfront: 6999 },
MP139: { devicePrice: 6799, dap: 120, totalUpfront: 6919 },
MP169: { devicePrice: 6499, dap: 420, totalUpfront: 6919 },
MP199: { devicePrice: 6199, dap: 720, totalUpfront: 6919 }
},
zero24: {
MP48: { monthly: 362, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 330, dapLabel: "Check ECC" },
MP109: { monthly: 330, dapLabel: "Check ECC" },
MP139: { monthly: 320, dapLabel: "Check ECC" },
MP169: { monthly: 310, dapLabel: "Check ECC" },
MP199: { monthly: 290, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 241, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 230, dapLabel: "Check ECC" },
MP109: { monthly: 230, dapLabel: "Check ECC" },
MP139: { monthly: 220, dapLabel: "Check ECC" },
MP169: { monthly: 210, dapLabel: "Check ECC" },
MP199: { monthly: 190, dapLabel: "Check ECC" }
}
}
}
}
]
},

{
  model: "Oppo Find X9 5G",
        aliases: ["oppo", "findx9"],
storages: [
{
storage: "Default",
rrp: 3699,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 2699, dap: 0, totalUpfront: 2699 },
MP109: { devicePrice: 2699, dap: 0, totalUpfront: 2699 },
MP139: { devicePrice: 1899, dap: 720, totalUpfront: 2619 },
MP169: { devicePrice: 1399, dap: 1220, totalUpfront: 2619 },
MP199: { devicePrice: 999, dap: 1620, totalUpfront: 2619 }
},
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1999, dap: 620, totalUpfront: 2619 },
MP109: { devicePrice: 1999, dap: 620, totalUpfront: 2619 },
MP139: { devicePrice: 1299, dap: 1320, totalUpfront: 2619 },
MP169: { devicePrice: 599, dap: 2020, totalUpfront: 2619 },
MP199: { devicePrice: 0, dap: 2620, totalUpfront: 2620 }
},
zero24: {
MP48: { monthly: 154, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 135, dapLabel: "Check ECC" },
MP109: { monthly: 135, dapLabel: "Check ECC" },
MP139: { monthly: 120, dapLabel: "Check ECC" },
MP169: { monthly: 110, dapLabel: "Check ECC" },
MP199: { monthly: 90, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 102, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 90, dapLabel: "Check ECC" },
MP109: { monthly: 90, dapLabel: "Check ECC" },
MP139: { monthly: 80, dapLabel: "Check ECC" },
MP169: { monthly: 70, dapLabel: "Check ECC" },
MP199: { monthly: 55, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Oppo Find X9 Pro 5G",
aliases: ["oppo", "findx9pro"],
storages: [
{
storage: "Default",
rrp: 5099,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3599, dap: 0, totalUpfront: 3599 },
MP139: { devicePrice: 3399, dap: 180, totalUpfront: 3579 },
MP169: { devicePrice: 3199, dap: 360, totalUpfront: 3559 },
MP199: { devicePrice: 2899, dap: 640, totalUpfront: 3539 }
},
zero24: {
MP48: { monthly: 212, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 175, dapLabel: "Check ECC" },
MP109: { monthly: 175, dapLabel: "Check ECC" },
MP139: { monthly: 165, dapLabel: "Check ECC" },
MP169: { monthly: 150, dapLabel: "Check ECC" },
MP199: { monthly: 130, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 141, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 120, dapLabel: "Check ECC" },
MP109: { monthly: 120, dapLabel: "Check ECC" },
MP139: { monthly: 110, dapLabel: "Check ECC" },
MP169: { monthly: 100, dapLabel: "Check ECC" },
MP199: { monthly: 80, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Oppo Find X9s 5G",
        aliases: ["oppo", "findx9s"],
storages: [
{
storage: "512GB",
rrp: 3899,
promo: "FREE gifts worth RM697 (Enco Air 4 + 1yr Extended Warranty + accessories). FREE 3 months Maxis Device Care Plus.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 2699, dap: 0, totalUpfront: 2699 },
MP139: { devicePrice: 2499, dap: 120, totalUpfront: 2619 },
MP169: { devicePrice: 2199, dap: 420, totalUpfront: 2619 },
MP199: { devicePrice: 1899, dap: 720, totalUpfront: 2619 }
},
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 1899, dap: 720, totalUpfront: 2619 },
MP139: { devicePrice: 1199, dap: 1400, totalUpfront: 2599 },
MP169: { devicePrice: 499, dap: 2100, totalUpfront: 2599 },
MP199: { devicePrice: 0, dap: 2600, totalUpfront: 2600 }
},
zero24: {
MP48: { monthly: 162, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 130, dapLabel: "Check ECC" },
MP109: { monthly: 130, dapLabel: "Check ECC" },
MP139: { monthly: 120, dapLabel: "Check ECC" },
MP169: { monthly: 105, dapLabel: "Check ECC" },
MP199: { monthly: 85, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 108, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 90, dapLabel: "Check ECC" },
MP109: { monthly: 90, dapLabel: "Check ECC" },
MP139: { monthly: 80, dapLabel: "Check ECC" },
MP169: { monthly: 70, dapLabel: "Check ECC" },
MP199: { monthly: 55, dapLabel: "Check ECC" }
}
}
}
}
]
},

{
  model: "Oppo Find X9 Ultra 5G",
  aliases: ["oppo", "findx9ultra"],
storages: [
{
storage: "512GB",
rrp: 6799,
promo: "FREE gifts worth RM1,786 (Ultra Energy Accessory + 1yr Extended Warranty + accessories). FREE 3 months Maxis Device Care Plus.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5499, dap: 0, totalUpfront: 5499 },
MP139: { devicePrice: 5199, dap: 180, totalUpfront: 5379 },
MP169: { devicePrice: 4999, dap: 380, totalUpfront: 5379 },
MP199: { devicePrice: 4699, dap: 680, totalUpfront: 5379 }
},
zero24: {
MP48: { monthly: 283, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 250, dapLabel: "Check ECC" },
MP109: { monthly: 250, dapLabel: "Check ECC" },
MP139: { monthly: 235, dapLabel: "Check ECC" },
MP169: { monthly: 222, dapLabel: "Check ECC" },
MP199: { monthly: 205, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 188, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 170, dapLabel: "Check ECC" },
MP109: { monthly: 170, dapLabel: "Check ECC" },
MP139: { monthly: 155, dapLabel: "Check ECC" },
MP169: { monthly: 145, dapLabel: "Check ECC" },
MP199: { monthly: 130, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "1TB",
rrp: 7799,
promo: "Pre-order promo (until 8 May): 1TB at 512GB price. FREE gifts worth RM2,435 (Oppo Watch S + Enco Air 4 + accessories). FREE 3 months Maxis Device Care Plus.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6199, dap: 0, totalUpfront: 6199 },
MP139: { devicePrice: 5999, dap: 180, totalUpfront: 6179 },
MP169: { devicePrice: 5699, dap: 480, totalUpfront: 6179 },
MP199: { devicePrice: 5399, dap: 750, totalUpfront: 6149 }
},
zero24: {
MP48: { monthly: 324, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 300, dapLabel: "Check ECC" },
MP109: { monthly: 300, dapLabel: "Check ECC" },
MP139: { monthly: 285, dapLabel: "Check ECC" },
MP169: { monthly: 270, dapLabel: "Check ECC" },
MP199: { monthly: 250, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 216, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 205, dapLabel: "Check ECC" },
MP109: { monthly: 205, dapLabel: "Check ECC" },
MP139: { monthly: 195, dapLabel: "Check ECC" },
MP169: { monthly: 180, dapLabel: "Check ECC" },
MP199: { monthly: 160, dapLabel: "Check ECC" }
}
}
}
}
]
}
]
},
{
brand: "Realme",
models: [
{
model: "Realme 15 Pro 5G",
        aliases: ["realme", "15pro"],
        storages: [
          {
            storage: "Default",
            rrp: 2099,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 799, dap: 180, totalUpfront: 979 },
                  MP109: { devicePrice: 799, dap: 180, totalUpfront: 979 },
                  MP139: { devicePrice: 199, dap: 780, totalUpfront: 979 },
                  MP169: { devicePrice: 0, dap: 960, totalUpfront: 960 },
                  MP199: { devicePrice: 0, dap: 960, totalUpfront: 960 }
                },
                upfront36: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 299, dap: 680, totalUpfront: 979 },
                  MP109: { devicePrice: 299, dap: 680, totalUpfront: 979 },
                  MP139: { devicePrice: 0, dap: 960, totalUpfront: 960 },
                  MP169: { devicePrice: 0, dap: 960, totalUpfront: 960 },
                  MP199: { devicePrice: 0, dap: 960, totalUpfront: 960 }
                },
zero24: {
MP48: { monthly: 87, dapLabel: "NA" },
MP69: { monthly: 80, dapLabel: "Check ECC" },
MP89: { monthly: 80, dapLabel: "Check ECC" },
MP99: { monthly: 75, dapLabel: "Check ECC" },
MP109: { monthly: 75, dapLabel: "Check ECC" },
MP139: { monthly: 65, dapLabel: "Check ECC" },
MP169: { monthly: 55, dapLabel: "Check ECC" },
MP199: { monthly: 35, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 58, dapLabel: "NA" },
MP69: { monthly: 55, dapLabel: "Check ECC" },
MP89: { monthly: 55, dapLabel: "Check ECC" },
MP99: { monthly: 50, dapLabel: "Check ECC" },
MP109: { monthly: 50, dapLabel: "Check ECC" },
MP139: { monthly: 45, dapLabel: "Check ECC" },
MP169: { monthly: 35, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" }
}
}
}
}
]
},

{
model: "Realme 16 Pro+ 5G",
aliases: ["realme", "16proplus"],
storages: [
{
storage: "Default",
rrp: 2699,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 1399, dap: 300, totalUpfront: 1699 },
MP139: { devicePrice: 1099, dap: 600, totalUpfront: 1699 },
MP169: { devicePrice: 699, dap: 1000, totalUpfront: 1699 },
MP199: { devicePrice: 99, dap: 1600, totalUpfront: 1699 }
},
                upfront36: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 999, dap: 700, totalUpfront: 1699 },
                  MP109: { devicePrice: 999, dap: 700, totalUpfront: 1699 },
                  MP139: { devicePrice: 299, dap: 1400, totalUpfront: 1699 },
                  MP169: { devicePrice: 0, dap: 1700, totalUpfront: 1700 },
                  MP199: { devicePrice: 0, dap: 1700, totalUpfront: 1700 }
                },
                zero24: {
                  MP48: { monthly: 112, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 100, dapLabel: "Check ECC" },
MP109: { monthly: 100, dapLabel: "Check ECC" },
MP139: { monthly: 90, dapLabel: "Check ECC" },
MP169: { monthly: 80, dapLabel: "Check ECC" },
MP199: { monthly: 60, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 74, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 65, dapLabel: "Check ECC" },
MP109: { monthly: 65, dapLabel: "Check ECC" },
MP139: { monthly: 60, dapLabel: "Check ECC" },
MP169: { monthly: 50, dapLabel: "Check ECC" },
MP199: { monthly: 35, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Realme 16T 5G",
      aliases: ["realme", "16t", "16t5g"],
      storages: [
        {
          storage: "8+256GB",
          rrp: 1399,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: 499, dap: 60, totalUpfront: 559 },
                MP79: { devicePrice: 399, dap: 120, totalUpfront: 519 },
                MP89: { devicePrice: 399, dap: 120, totalUpfront: 519 },
                MP99: { devicePrice: 0, dap: 500, totalUpfront: 500 },
                MP109: { devicePrice: 0, dap: 500, totalUpfront: 500 },
                MP139: { devicePrice: 0, dap: 500, totalUpfront: 500 },
                MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 0, dap: 500, totalUpfront: 500 },
                MP109: { devicePrice: 0, dap: 500, totalUpfront: 500 },
                MP139: { devicePrice: 0, dap: 500, totalUpfront: 500 },
                MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
              },
              zero24: {
                MP48: { monthly: 58, dapLabel: "NA" },
                MP69: { monthly: 50, dapLabel: "Check ECC" },
MP79: { monthly: 50, dapLabel: "Check ECC" },
                MP89: { monthly: 50, dapLabel: "Check ECC" },
                MP99: { monthly: 45, dapLabel: "Check ECC" },
                MP109: { monthly: 45, dapLabel: "Check ECC" },
                MP139: { monthly: 40, dapLabel: "Check ECC" },
                MP169: { monthly: 30, dapLabel: "Check ECC" },
                MP199: { monthly: 10, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 38, dapLabel: "NA" },
                MP79: { monthly: 35, dapLabel: "Check ECC" },
                MP89: { monthly: 35, dapLabel: "Check ECC" },
                MP99: { monthly: 30, dapLabel: "Check ECC" },
                MP109: { monthly: 30, dapLabel: "Check ECC" },
                MP139: { monthly: 25, dapLabel: "Check ECC" },
                MP169: { monthly: 20, dapLabel: "Check ECC" },
                MP199: { monthly: 0, dapLabel: "Check ECC" }
              }
            }
          }
        }
      ]
    },
    {
      model: "Realme C100 5G",
aliases: ["realme", "c100"],
eol: true,
storages: [
{
storage: "4+256GB",
rrp: 1099,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP89: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP99: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP109: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP139: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
},
zero24: {
MP48: { monthly: 45, dapLabel: "NA" },
MP69: { monthly: 40, dapLabel: "Check ECC" },
MP89: { monthly: 40, dapLabel: "Check ECC" },
MP99: { monthly: 30, dapLabel: "Check ECC" },
MP109: { monthly: 30, dapLabel: "Check ECC" },
MP139: { monthly: 20, dapLabel: "Check ECC" },
MP169: { monthly: 10, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 30, dapLabel: "NA" },
MP69: { monthly: 25, dapLabel: "Check ECC" },
MP89: { monthly: 25, dapLabel: "Check ECC" },
MP99: { monthly: 20, dapLabel: "Check ECC" },
MP109: { monthly: 20, dapLabel: "Check ECC" },
MP139: { monthly: 15, dapLabel: "Check ECC" },
MP169: { monthly: 5, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
}
}
}
}
]
}
]
},
{
brand: "Redmagic",
models: [
{
model: "Redmagic 10 Pro 5G",
aliases: ["redmagic", "10pro"],
storages: [
{
storage: "Default",
rrp: 3899,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 2799, dap: 120, totalUpfront: 2919 },
MP139: { devicePrice: 2599, dap: 300, totalUpfront: 2899 },
MP169: { devicePrice: 2299, dap: 600, totalUpfront: 2899 },
MP199: { devicePrice: 1999, dap: 900, totalUpfront: 2899 }
},
zero24: {
MP48: { monthly: "NA", dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: "NA", dapLabel: "NA" },
MP109: { monthly: "NA", dapLabel: "NA" },
MP139: { monthly: "NA", dapLabel: "NA" },
MP169: { monthly: "NA", dapLabel: "NA" },
MP199: { monthly: "NA", dapLabel: "NA" }
},
zero36: {
MP48: { monthly: "NA", dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: "NA", dapLabel: "NA" },
MP109: { monthly: "NA", dapLabel: "NA" },
MP139: { monthly: "NA", dapLabel: "NA" },
MP169: { monthly: "NA", dapLabel: "NA" },
MP199: { monthly: "NA", dapLabel: "NA" }
}
}
}
}
]
}
]
},
{
brand: "Samsung",
models: [
{
      // CHANGELOG: Samsung Galaxy A27 5G added 2-9 Jul GTM (eff 9 Jul 2026). Realme 16T 5G added (eff 3 Jul 2026). Samsung A07 5G MP69 upfront repriced to devicePrice=99, dap=120 (eff 2 Jul 2026). Samsung A07 5G DTP updated RM675→RM1,005 eff 3 Aug 2026 (dealer-facing only; no customer device price change per PDF). Port-in RM20x6mths bill rebate (MP79 & above, plan or device contract) extended to 8 Jan 2027 (eff 30 Sep 2026, source: Maxis GTM Update Special Tactical Port-in Offer 2026 09 30 ECEM MEP). No customer device pricing change. Enhanced Credit Assessment eff 18 Nov 2026: 90-day staggering rule REMOVED, device contract count limit REMOVED; DAP determined dynamically by system ECC check. Port-in additional DAP waiver promo active 18 Nov 2026–8 Jan 2027 (ZL & K2). Fibre Converge Home Device special RM500 DAP waiver promo active 18 Nov 2026–8 Jan 2027 (36M, Prime customers >6mths tenure). No customer device prices changed (source: Maxis GTM Update Enhanced Credit Assessment Wider Device Eligibility 2026 11 14 MEP). Maxis Family Plan 299/399 launched 29 Jan 2026: MFP299=3 mobile lines+500Mbps fibre RM299/mth; MFP399=4 mobile lines+1Gbps fibre RM399/mth; share line RM48/line/mth (up to 6 extra); speed upgrades MFP299 +RM90→1Gbps +RM160→2Gbps, MFP399 +RM70→2Gbps; RM1,000 Zerolution device subsidy on principal line (MFP399); complimentary sooka Premium 6 mths (auto-renews RM25/mth); 24-mth service contract. No individual device catalog prices changed (source: GTM Briefing_All New Family Plan_RFS_29012026_MEP.pdf). ECEM Hotlink Bonanza launched 9 Dec 2026 (source: MC_MEP_20261209_Hotlink Bonanza ECEM.pdf): (1) Hotlink Prepaid Mi35 ECEM-exclusive pass — RRP RM55, ECEM dealer/assisted price RM35 (RM20 discount voucher auto-granted in Hotlink app for self-serve); 400GB FUP, uncapped speed all day, free data roaming SG/ID/TH, free sooka (RRP RM15), 30-day validity; replaces RM30 as upgrade target. Hotlink Prepaid pass lineup at launch: Mi12 (RM12, 7-day, 20GB FUP, 6Mbps), Mi30 (RM30, 50GB FUP, 18Mbps, uncapped 5G nights), Mi35-ECEM (RM35, 400GB FUP, uncapped all-day, free roaming SG/TH/ID/MY, free sooka), Mi35-migrants (RM35, 150GB FUP, 24Mbps, 100 IDD mins, roaming ID/BD/IN/PK/CN), Mi40 (RM40, 200-250GB FUP, 48Mbps). (2) Hotlink Postpaid 50 & 75 ECEM rebate — RM15/mth x 24-mths bill rebate (net RM35/mth on HP50, net RM60/mth on HP75); eligible: port-in, new-new, pre-to-post, with or without device contract; promo period 9 Dec 2026–28 Feb 2027 (extended from 31 Jan 2027 per GTM 12 Dec 2026); available outbound MC/MEP only; walk-in customers require exceptional handling. HP75 device selection (24M, ECEM outbound): Nubia A77 5G 6+128GB RM69 (RRP RM1,099), Vivo Y11 5G 4+256GB RM299 (RRP RM1,199), Honor 500 Smart 5G 4+256GB RM80 (RRP RM1,099), OPPO A6t 5G 4+256GB RM349 (RRP RM1,299), Redmi Note 17 5G 6+256GB RM279 (RRP RM1,199), Honor 600S 5G 4+256GB RM279 (RRP RM1,299), Oppo A6x 5G 4+128GB RM199 (RRP RM1,099). HP50 outbound bill rebate RM15x24M extended to 28 Feb 2027 (New/P2P/Port-in). No customer device catalog prices changed. (source: Maxis GTM Briefing Outbound Special Postpaid Offers Updates ECEM MEP 2026-12-12). Home Fibre Converge Deals updated eff. 15 Dec 2026 (source: Q4_26 GTM Brief MEP/FDS Home Fibre Converge Finish 2026 Strong & Beyond): NEW — Converged Bonus Fibre Rebate launched for new Maxis Postpaid customers signing up for new Home Fibre (must be primed/converged, 24-month rebate): 300Mbps RM10x24M, 500Mbps RM20x24M, 1Gbps RM30x24M. DISCONTINUED eff. 15 Dec 2026 — Free 3 Months offer on 300Mbps converge signup. Converge Home Device Deals continue (36M Zerolution, MC/MEP/FDS channels): 500Mbps eligible: Samsung 55" 4K UHD TV UA55U8000H RM10/mth (RRP RM2,899, save RM2,539) OR Samsung Galaxy Tab S10 Lite 128GB WiFi RM1/mth (RRP RM1,649, save RM1,613); 1Gbps eligible: Samsung 65" 4K UHD TV UA65U8000H RM10/mth (RRP RM3,799, save RM3,439) OR Apple iPad 11" 11th Gen 128GB WiFi RM1/mth (RRP RM2,049, save RM2,013). Bonus Fibre Rebate CANNOT be stacked with Converge Home Device Offer; if customer later takes Home Device Offer, Bonus Fibre Rebate is dropped. RM500 special TV/tablet DAP waiver promo active 18 Nov 2026–8 Jan 2027 (MC/MEP only, prime customers). No customer device catalog prices changed. Samsung Galaxy PWP 50% off Fold8 promotion eff 17 Dec 2026–31 Jan 2027 (voucher valid until 28 Feb 2027): Maxis Postpaid customers (incl. CI) who purchase any of Samsung Galaxy S26 Ultra / S26+ / S26 / S26 FE / Z Fold8 Ultra / Z Fold8 / Z Flip8 under Zerolution or Normal Contract receive a voucher (via Maxis App → Downloaded Deals, within 3 days) for 50% off outright purchase of Samsung Galaxy Z Fold8 256GB only. Outright purchases without device contract are not eligible. PWP voucher is not combinable with trade-in, other promotions, or used on other storage variants/contract types. No customer device catalog prices changed — this is a post-purchase App voucher offer, not a Zerolution/upfront price change. ECEM channel only. (source: MEP_GTM Device Updates_PWP 50% off Fold8 eff 17 Dec, _ECEM_ GTM Device Update_Samsung PWP Offer eff 17 Dec.pdf). New Store Opening 'Spin the Wheel' extra rebate promo (source: GTM Comm_MP Activation Rebate_Branded Channel Store_New Opening MP__Promo_MEP_Dec 26.pdf, eff 1 Oct 2025, 2-week limited period per approved store opening): New Maxis Postpaid sign-ups (New/P2P/Port-in, with or without device contract) at approved Maxis Branded Channel new store openings may spin for extra bill rebate — RM10x12M, RM20x12M, or RM30x12M. Eligible plans: MP79/MP99 (ECEM), MP89/MP109/MP139/MP169/MP199. For Port-in: existing RM10x24M port-in offer applies unless spin result is RM30x12M (RM360), which supersedes. Not stackable with other ongoing offers (e.g. Outbound Striker Special). Rebate IDs: RM30x12=4190918, RM20x12=4390157, RM10x12=4190958. No customer device catalog prices changed.
      model: "Samsung Galaxy A07 5G",
            aliases: ["samsung", "a07", "a075g"],
            // HP75 promo note: Samsung Galaxy A07 LTE (4G, RRP RM899) — SEPARATE device from this A07 5G (RRP RM1,029) — is available FREE on Hotlink Postpaid 75 (HP75+4G Device Offer). 12-month price: RM199 upfront; 24-month: FREE. RM10/mth rebate x contract duration. Campaign 26 Jun – 30 Sep 2026. New sign-ups only. Not stackable with MNP/Roadshow rebates. HP75 region entries (HP65/HP75) for the 4G LTE variant should be tracked in a separate Samsung Galaxy A07 LTE (4G) device entry.
storages: [{
storage: "8+256GB",
rrp: 1149,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 99, dap: 120, totalUpfront: 219 },
MP79: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP89: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP99: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP109: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP139: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
},
zero24: {
MP48: { monthly: 42, dapLabel: "NA" },
MP69: { monthly: 35, dapLabel: "Check ECC" },
MP79: { monthly: 35, dapLabel: "Check ECC" },
MP89: { monthly: 35, dapLabel: "Check ECC" },
MP99: { monthly: 25, dapLabel: "Check ECC" },
MP109: { monthly: 25, dapLabel: "Check ECC" },
MP139: { monthly: 15, dapLabel: "Check ECC" },
MP169: { monthly: 5, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 28, dapLabel: "NA" },
MP69: { monthly: 25, dapLabel: "Check ECC" },
MP79: { monthly: 25, dapLabel: "Check ECC" },
MP89: { monthly: 25, dapLabel: "Check ECC" },
MP99: { monthly: 20, dapLabel: "Check ECC" },
MP109: { monthly: 20, dapLabel: "Check ECC" },
MP139: { monthly: 10, dapLabel: "Check ECC" },
MP169: { monthly: 0, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
}
}
}
}]
},
{
model: "Samsung Galaxy A27 5G",
      aliases: ["samsung", "a27", "a275g"],
      storages: [
        {
          storage: "8+256GB",
          rrp: 1499,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: 529, dap: 60, totalUpfront: 589 },
                MP79: { devicePrice: 399, dap: 180, totalUpfront: 579 },
                MP89: { devicePrice: 399, dap: 180, totalUpfront: 579 },
                MP99: { devicePrice: 0, dap: 540, totalUpfront: 540 },
                MP109: { devicePrice: 0, dap: 540, totalUpfront: 540 },
                MP139: { devicePrice: 0, dap: 540, totalUpfront: 540 },
                MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 0, dap: 540, totalUpfront: 540 },
                MP109: { devicePrice: 0, dap: 540, totalUpfront: 540 },
                MP139: { devicePrice: 0, dap: 540, totalUpfront: 540 },
                MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
              },
              zero24: {
                MP48: { monthly: 62, dapLabel: "NA" },
                MP69: { monthly: 55, dapLabel: "Check ECC" },
                MP79: { monthly: 55, dapLabel: "Check ECC" },
                MP89: { monthly: 55, dapLabel: "Check ECC" },
                MP99: { monthly: 50, dapLabel: "Check ECC" },
                MP109: { monthly: 50, dapLabel: "Check ECC" },
                MP139: { monthly: 40, dapLabel: "Check ECC" },
                MP169: { monthly: 30, dapLabel: "Check ECC" },
                MP199: { monthly: 10, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 41, dapLabel: "NA" },
                MP69: { monthly: 35, dapLabel: "Check ECC" },
                MP79: { monthly: 35, dapLabel: "Check ECC" },
                MP89: { monthly: 35, dapLabel: "Check ECC" },
                MP99: { monthly: 30, dapLabel: "Check ECC" },
                MP109: { monthly: 30, dapLabel: "Check ECC" },
                MP139: { monthly: 25, dapLabel: "Check ECC" },
                MP169: { monthly: 20, dapLabel: "Check ECC" },
                MP199: { monthly: 0, dapLabel: "Check ECC" }
              }
            }
          }
        }
      ]
    },
    {
      model: "Galaxy A26 5G",
aliases: ["samsung", "a26"],
storages: [
{
storage: "Default",
rrp: 1399,
      promo: "RM199 with MP89. Free from MP99.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: 299, dap: 60, totalUpfront: 359 },
MP89: { devicePrice: 199, dap: 160, totalUpfront: 359 },
MP99: { devicePrice: 0, dap: 360, totalUpfront: 360 },
MP109: { devicePrice: 0, dap: 360, totalUpfront: 360 },
MP139: { devicePrice: 0, dap: 360, totalUpfront: 360 },
MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
},
zero24: {
MP48: { monthly: 58, dapLabel: "NA" },
MP69: { monthly: 50, dapLabel: "Check ECC" },
MP89: { monthly: 50, dapLabel: "Check ECC" },
MP99: { monthly: 45, dapLabel: "Check ECC" },
MP109: { monthly: 45, dapLabel: "Check ECC" },
MP139: { monthly: 30, dapLabel: "Check ECC" },
MP169: { monthly: 15, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 38, dapLabel: "NA" },
MP69: { monthly: 35, dapLabel: "Check ECC" },
MP89: { monthly: 35, dapLabel: "Check ECC" },
MP99: { monthly: 30, dapLabel: "Check ECC" },
MP109: { monthly: 30, dapLabel: "Check ECC" },
MP139: { monthly: 20, dapLabel: "Check ECC" },
MP169: { monthly: 10, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Galaxy A56 5G",
aliases: ["samsung", "a56"],
storages: [
{
storage: "Default",
rrp: 2199,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 599, dap: 320, totalUpfront: 919 },
MP109: { devicePrice: 599, dap: 320, totalUpfront: 919 },
MP139: { devicePrice: 99, dap: 800, totalUpfront: 899 },
MP169: { devicePrice: 0, dap: 900, totalUpfront: 900 },
MP199: { devicePrice: 0, dap: 900, totalUpfront: 900 }
},
zero24: {
MP48: { monthly: 91, dapLabel: "NA" },
MP69: { monthly: 70, dapLabel: "Check ECC" },
MP89: { monthly: 70, dapLabel: "Check ECC" },
MP99: { monthly: 60, dapLabel: "Check ECC" },
MP109: { monthly: 60, dapLabel: "Check ECC" },
MP139: { monthly: 50, dapLabel: "Check ECC" },
MP169: { monthly: 40, dapLabel: "Check ECC" },
MP199: { monthly: 25, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 61, dapLabel: "NA" },
MP69: { monthly: 45, dapLabel: "Check ECC" },
MP89: { monthly: 45, dapLabel: "Check ECC" },
MP99: { monthly: 40, dapLabel: "Check ECC" },
MP109: { monthly: 40, dapLabel: "Check ECC" },
MP139: { monthly: 35, dapLabel: "Check ECC" },
MP169: { monthly: 25, dapLabel: "Check ECC" },
MP199: { monthly: 15, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
      // CHANGELOG: RRP RM1,999→RM2,199 & DTP RM1,705→RM2,009 eff 17 Sep 2026 (source: MEP GTM Device Updates_Eff 17 Sep). Dealer-facing RRP/DTP change only; no customer device fee change per PDF note.
      model: "Samsung Galaxy A37 5G",
      aliases: ["samsung", "a37", "a375g"],
      storages: [
        {
          storage: "12+256GB",
          rrp: 2199,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 899, dap: 240, totalUpfront: 1139 },
                MP109: { devicePrice: 899, dap: 240, totalUpfront: 1139 },
                MP139: { devicePrice: 599, dap: 540, totalUpfront: 1139 },
                MP169: { devicePrice: 0, dap: 1140, totalUpfront: 1140 },
                MP199: { devicePrice: 0, dap: 1140, totalUpfront: 1140 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 299, dap: 840, totalUpfront: 1139 },
                MP109: { devicePrice: 299, dap: 840, totalUpfront: 1139 },
                MP139: { devicePrice: 0, dap: 1140, totalUpfront: 1140 },
                MP169: { devicePrice: 0, dap: 1140, totalUpfront: 1140 },
                MP199: { devicePrice: 0, dap: 1140, totalUpfront: 1140 }
              },
              zero24: {
                MP48: { monthly: 91, dapLabel: "NA" },
                MP79: { monthly: 80, dapLabel: "Check ECC" },
                MP89: { monthly: 80, dapLabel: "Check ECC" },
                MP99: { monthly: 75, dapLabel: "Check ECC" },
                MP109: { monthly: 75, dapLabel: "Check ECC" },
                MP139: { monthly: 65, dapLabel: "Check ECC" },
                MP169: { monthly: 50, dapLabel: "Check ECC" },
                MP199: { monthly: 35, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 61, dapLabel: "NA" },
                MP79: { monthly: 50, dapLabel: "Check ECC" },
                MP89: { monthly: 50, dapLabel: "Check ECC" },
                MP99: { monthly: 45, dapLabel: "Check ECC" },
                MP109: { monthly: 45, dapLabel: "Check ECC" },
                MP139: { monthly: 40, dapLabel: "Check ECC" },
                MP169: { monthly: 30, dapLabel: "Check ECC" },
                MP199: { monthly: 20, dapLabel: "Check ECC" }
              }
            }
          }
        }
      ]
    },
    {
 // CHANGELOG: RRP RM2,699→RM2,899 & DTP RM2,185→RM2,647 eff 17 Sep 2026 (source: MEP GTM Device Updates_Eff 17 Sep). Dealer-facing RRP/DTP change only; no customer device fee change per PDF note.
 model: "Galaxy A57 5G",
 aliases: ["samsung", "a57"],
storages: [
{
storage: "Default",
rrp: 2899,
regions: {
ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 1699, dap: 300, totalUpfront: 1999 },
                MP109: { devicePrice: 1699, dap: 300, totalUpfront: 1999 },
                MP139: { devicePrice: 1199, dap: 800, totalUpfront: 1999 },
                MP169: { devicePrice: 799, dap: 1200, totalUpfront: 1999 },
                MP199: { devicePrice: 299, dap: 1680, totalUpfront: 1979 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 1299, dap: 700, totalUpfront: 1999 },
                MP109: { devicePrice: 1299, dap: 700, totalUpfront: 1999 },
                MP139: { devicePrice: 599, dap: 1400, totalUpfront: 1999 },
                MP169: { devicePrice: 0, dap: 1980, totalUpfront: 1980 },
                MP199: { devicePrice: 0, dap: 1980, totalUpfront: 1980 }
              },
              zero24: {
                MP48: { monthly: 120, dapLabel: "NA" },
                MP69: { monthly: "NA", dapLabel: "NA" },
                MP79: { monthly: "NA", dapLabel: "NA" },
                MP89: { monthly: "NA", dapLabel: "NA" },
                MP99: { monthly: 115, dapLabel: "Check ECC" },
                MP109: { monthly: 115, dapLabel: "Check ECC" },
                MP139: { monthly: 105, dapLabel: "Check ECC" },
                MP169: { monthly: 90, dapLabel: "Check ECC" },
                MP199: { monthly: 70, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 80, dapLabel: "NA" },
                MP69: { monthly: "NA", dapLabel: "NA" },
                MP79: { monthly: "NA", dapLabel: "NA" },
                MP89: { monthly: "NA", dapLabel: "NA" },
                MP99: { monthly: 75, dapLabel: "Check ECC" },
                MP109: { monthly: 75, dapLabel: "Check ECC" },
                MP139: { monthly: 70, dapLabel: "Check ECC" },
                MP169: { monthly: 60, dapLabel: "Check ECC" },
                MP199: { monthly: 45, dapLabel: "Check ECC" }
              }
}
}
}
]
},
{
model: "Galaxy S25 FE 5G",
aliases: ["samsung", "s25fe"],
storages: [
{
storage: "Default",
rrp: 3099,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1599, dap: 240, totalUpfront: 1839 },
MP109: { devicePrice: 1599, dap: 240, totalUpfront: 1839 },
MP139: { devicePrice: 1099, dap: 740, totalUpfront: 1839 },
MP169: { devicePrice: 699, dap: 1140, totalUpfront: 1839 },
MP199: { devicePrice: 199, dap: 1640, totalUpfront: 1839 }
},
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1199, dap: 640, totalUpfront: 1839 },
MP109: { devicePrice: 1199, dap: 640, totalUpfront: 1839 },
MP139: { devicePrice: 499, dap: 1340, totalUpfront: 1839 },
MP169: { devicePrice: 0, dap: 1840, totalUpfront: 1840 },
MP199: { devicePrice: 0, dap: 1840, totalUpfront: 1840 }
},
zero24: {
MP48: { monthly: 129, dapLabel: "NA" },
MP69: { monthly: 90, dapLabel: "Check ECC" },
MP89: { monthly: 90, dapLabel: "Check ECC" },
MP99: { monthly: 80, dapLabel: "Check ECC" },
MP109: { monthly: 80, dapLabel: "Check ECC" },
MP139: { monthly: 70, dapLabel: "Check ECC" },
MP169: { monthly: 55, dapLabel: "Check ECC" },
MP199: { monthly: 40, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 86, dapLabel: "NA" },
MP69: { monthly: 65, dapLabel: "Check ECC" },
MP89: { monthly: 65, dapLabel: "Check ECC" },
MP99: { monthly: 55, dapLabel: "Check ECC" },
MP109: { monthly: 55, dapLabel: "Check ECC" },
MP139: { monthly: 45, dapLabel: "Check ECC" },
MP169: { monthly: 35, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Galaxy S26 FE 5G",
aliases: ["samsung", "s26fe"],
storages: [
{
  storage: "8+256GB",
  rrp: 3299,
  promo: "NEW eff 24 Sep 2026. Pistachio / Graphite. Best deal: MP99 36M, device RM1,199.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 1599, dap: 300, totalUpfront: 1899 },
        MP109: { devicePrice: 1599, dap: 300, totalUpfront: 1899 },
        MP139: { devicePrice: 1099, dap: 800, totalUpfront: 1899 },
        MP169: { devicePrice: 699, dap: 1200, totalUpfront: 1899 },
        MP199: { devicePrice: 199, dap: 1680, totalUpfront: 1879 }
      },
      upfront36: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 1199, dap: 700, totalUpfront: 1899 },
        MP109: { devicePrice: 1199, dap: 700, totalUpfront: 1899 },
        MP139: { devicePrice: 499, dap: 1400, totalUpfront: 1899 },
        MP169: { devicePrice: 0, dap: 1880, totalUpfront: 1880 },
        MP199: { devicePrice: 0, dap: 1880, totalUpfront: 1880 }
      },
      zero24: {
        MP48: { monthly: 137, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 110, dapLabel: "Check ECC" },
        MP89: { monthly: 110, dapLabel: "Check ECC" },
        MP99: { monthly: 100, dapLabel: "Check ECC" },
        MP109: { monthly: 100, dapLabel: "Check ECC" },
        MP139: { monthly: 90, dapLabel: "Check ECC" },
        MP169: { monthly: 75, dapLabel: "Check ECC" },
        MP199: { monthly: 55, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 91, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 75, dapLabel: "Check ECC" },
        MP89: { monthly: 75, dapLabel: "Check ECC" },
        MP99: { monthly: 65, dapLabel: "Check ECC" },
        MP109: { monthly: 65, dapLabel: "Check ECC" },
        MP139: { monthly: 55, dapLabel: "Check ECC" },
        MP169: { monthly: 45, dapLabel: "Check ECC" },
        MP199: { monthly: 30, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "Galaxy S26",
aliases: ["samsung", "s26"],
storages: [
{
storage: "512GB",
rrp: 5199,
      promo: "RM104/mth on MP139 (Zero36). 0% interest. Free DAP from MP109.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3699, dap: 0, totalUpfront: 3699 },
MP139: { devicePrice: 3499, dap: 100, totalUpfront: 3599 },
MP169: { devicePrice: 3199, dap: 360, totalUpfront: 3559 },
MP199: { devicePrice: 2999, dap: 560, totalUpfront: 3559 }
},
zero24: {
MP48: { monthly: 216, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 185, dapLabel: "Check ECC" },
MP89: { monthly: 185, dapLabel: "Check ECC" },
MP99: { monthly: 174, dapLabel: "Check ECC" },
MP109: { monthly: 174, dapLabel: "Check ECC" },
MP139: { monthly: 155, dapLabel: "Check ECC" },
MP169: { monthly: 144, dapLabel: "Check ECC" },
MP199: { monthly: 130, dapLabel: "Check ECC" }
},
zero36: {
              MP48: { monthly: 144, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 125, dapLabel: "Check ECC" },
              MP89: { monthly: 125, dapLabel: "Check ECC" },
              MP99: { monthly: 115, dapLabel: "Check ECC" },
              MP109: { monthly: 115, dapLabel: "Check ECC" },
              MP139: { monthly: 104, dapLabel: "Check ECC" },
              MP169: { monthly: 95, dapLabel: "Check ECC" },
              MP199: { monthly: 80, dapLabel: "Check ECC" }
            }
          }
        }
      }
    ]
  },
  {
    model: "Galaxy S26+",
aliases: ["samsung", "s26plus"],
storages: [
{
storage: "512GB",
rrp: 6199,
      promo: "RM142/mth on MP99 (Zero36). 0% interest. Free DAP from MP109.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 4599, dap: 0, totalUpfront: 4599 },
MP139: { devicePrice: 4399, dap: 100, totalUpfront: 4499 },
MP169: { devicePrice: 4199, dap: 300, totalUpfront: 4499 },
MP199: { devicePrice: 3899, dap: 600, totalUpfront: 4499 }
},
zero24: {
              MP48: { monthly: 258, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 225, dapLabel: "Check ECC" },
              MP89: { monthly: 225, dapLabel: "Check ECC" },
              MP99: { monthly: 212, dapLabel: "Check ECC" },
              MP109: { monthly: 212, dapLabel: "Check ECC" },
              MP139: { monthly: 193, dapLabel: "Check ECC" },
              MP169: { monthly: 181, dapLabel: "Check ECC" },
              MP199: { monthly: 170, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 172, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 155, dapLabel: "Check ECC" },
              MP89: { monthly: 155, dapLabel: "Check ECC" },
              MP99: { monthly: 142, dapLabel: "Check ECC" },
              MP109: { monthly: 142, dapLabel: "Check ECC" },
              MP139: { monthly: 129, dapLabel: "Check ECC" },
              MP169: { monthly: 121, dapLabel: "Check ECC" },
              MP199: { monthly: 105, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Galaxy S26 Ultra",
aliases: ["samsung", "s26ultra"],
storages: [
{
storage: "512GB",
rrp: 6799,
      promo: "RM154/mth on MP99 (Zero36). 0% interest. Free DAP from MP109.",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5199, dap: 0, totalUpfront: 5199 },
MP139: { devicePrice: 4999, dap: 0, totalUpfront: 4999 },
MP169: { devicePrice: 4699, dap: 300, totalUpfront: 4999 },
MP199: { devicePrice: 4399, dap: 600, totalUpfront: 4999 }
},
zero24: {
              MP48: { monthly: 283, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 250, dapLabel: "Check ECC" },
              MP89: { monthly: 250, dapLabel: "Check ECC" },
              MP99: { monthly: 231, dapLabel: "Check ECC" },
              MP109: { monthly: 231, dapLabel: "Check ECC" },
              MP139: { monthly: 211, dapLabel: "Check ECC" },
              MP169: { monthly: 200, dapLabel: "Check ECC" },
              MP199: { monthly: 191, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 188, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 170, dapLabel: "Check ECC" },
              MP89: { monthly: 170, dapLabel: "Check ECC" },
              MP99: { monthly: 154, dapLabel: "Check ECC" },
              MP109: { monthly: 154, dapLabel: "Check ECC" },
              MP139: { monthly: 141, dapLabel: "Check ECC" },
              MP169: { monthly: 133, dapLabel: "Check ECC" },
              MP199: { monthly: 125, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "1TB",
rrp: 7999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6299, dap: 0, totalUpfront: 6299 },
MP139: { devicePrice: 6099, dap: 0, totalUpfront: 6099 },
MP169: { devicePrice: 5799, dap: 300, totalUpfront: 6099 },
MP199: { devicePrice: 5499, dap: 600, totalUpfront: 6099 }
},
zero24: {
              MP48: { monthly: 333, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 300, dapLabel: "Check ECC" },
              MP89: { monthly: 300, dapLabel: "Check ECC" },
              MP99: { monthly: 285, dapLabel: "Check ECC" },
              MP109: { monthly: 285, dapLabel: "Check ECC" },
              MP139: { monthly: 275, dapLabel: "Check ECC" },
              MP169: { monthly: 265, dapLabel: "Check ECC" },
              MP199: { monthly: 245, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 222, dapLabel: "NA" },
              MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: 205, dapLabel: "Check ECC" },
              MP89: { monthly: 205, dapLabel: "Check ECC" },
              MP99: { monthly: 195, dapLabel: "Check ECC" },
              MP109: { monthly: 195, dapLabel: "Check ECC" },
              MP139: { monthly: 185, dapLabel: "Check ECC" },
              MP169: { monthly: 175, dapLabel: "Check ECC" },
              MP199: { monthly: 155, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Galaxy Tab S10 Lite 5G",
aliases: ["samsung", "tabs10lite"],
storages: [
{
storage: "Default",
rrp: 1949,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 799, dap: 240, totalUpfront: 1039 },
MP109: { devicePrice: 799, dap: 240, totalUpfront: 1039 },
MP139: { devicePrice: 399, dap: 640, totalUpfront: 1039 },
MP169: { devicePrice: 0, dap: 1040, totalUpfront: 1040 },
MP199: { devicePrice: 0, dap: 1040, totalUpfront: 1040 }
},
zero24: {
MP48: { monthly: 81, dapLabel: "NA" },
MP69: { monthly: 75, dapLabel: "Check ECC" },
MP79: { monthly: 75, dapLabel: "Check ECC" },
MP89: { monthly: 75, dapLabel: "Check ECC" },
MP99: { monthly: 70, dapLabel: "Check ECC" },
MP109: { monthly: 70, dapLabel: "Check ECC" },
MP139: { monthly: 60, dapLabel: "Check ECC" },
MP169: { monthly: 45, dapLabel: "Check ECC" },
MP199: { monthly: 30, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 54, dapLabel: "NA" },
MP69: { monthly: 50, dapLabel: "Check ECC" },
MP79: { monthly: 50, dapLabel: "Check ECC" },
MP89: { monthly: 50, dapLabel: "Check ECC" },
MP99: { monthly: 45, dapLabel: "Check ECC" },
MP109: { monthly: 45, dapLabel: "Check ECC" },
MP139: { monthly: 40, dapLabel: "Check ECC" },
MP169: { monthly: 30, dapLabel: "Check ECC" },
MP199: { monthly: 15, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Galaxy Tab S11 5G",
aliases: ["samsung", "tabs11"],
storages: [
{
storage: "Default",
rrp: 4399,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3599, dap: 0, totalUpfront: 3599 },
MP139: { devicePrice: 3399, dap: 120, totalUpfront: 3519 },
MP169: { devicePrice: 3099, dap: 420, totalUpfront: 3519 },
MP199: { devicePrice: 2899, dap: 620, totalUpfront: 3519 }
},
zero24: {
MP48: { monthly: 183, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 170, dapLabel: "Check ECC" },
MP109: { monthly: 170, dapLabel: "Check ECC" },
MP139: { monthly: 160, dapLabel: "Check ECC" },
MP169: { monthly: 150, dapLabel: "Check ECC" },
MP199: { monthly: 130, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 122, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 115, dapLabel: "Check ECC" },
MP109: { monthly: 115, dapLabel: "Check ECC" },
MP139: { monthly: 105, dapLabel: "Check ECC" },
MP169: { monthly: 95, dapLabel: "Check ECC" },
MP199: { monthly: 80, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Galaxy Tab S11 Ultra 5G",
aliases: ["samsung", "tabs11ultra"],
storages: [
{
storage: "Default",
rrp: 6499,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5499, dap: 0, totalUpfront: 5499 },
MP139: { devicePrice: 5299, dap: 180, totalUpfront: 5479 },
MP169: { devicePrice: 4999, dap: 480, totalUpfront: 5479 },
MP199: { devicePrice: 4799, dap: 680, totalUpfront: 5479 }
},
zero24: {
MP48: { monthly: 270, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 260, dapLabel: "Check ECC" },
MP109: { monthly: 260, dapLabel: "Check ECC" },
MP139: { monthly: 250, dapLabel: "Check ECC" },
MP169: { monthly: 240, dapLabel: "Check ECC" },
MP199: { monthly: 220, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 180, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "Check ECC" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "Check ECC" },
MP99: { monthly: 175, dapLabel: "Check ECC" },
MP109: { monthly: 175, dapLabel: "Check ECC" },
MP139: { monthly: 165, dapLabel: "Check ECC" },
MP169: { monthly: 155, dapLabel: "Check ECC" },
MP199: { monthly: 140, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Galaxy Flip7",
aliases: ["samsung", "flip7"],
storages: [
{
storage: "256GB",
rrp: 4999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3099, dap: 0, totalUpfront: 3099 },
MP139: { devicePrice: 2899, dap: 120, totalUpfront: 3019 },
MP169: { devicePrice: 2599, dap: 420, totalUpfront: 3019 },
MP199: { devicePrice: 2299, dap: 720, totalUpfront: 3019 }
},
zero24: {
MP48: { monthly: 208, dapLabel: "NA" },
MP69: { monthly: 165, dapLabel: "Check ECC" },
MP89: { monthly: 165, dapLabel: "Check ECC" },
MP99: { monthly: 155, dapLabel: "Check ECC" },
MP109: { monthly: 155, dapLabel: "Check ECC" },
MP139: { monthly: 140, dapLabel: "Check ECC" },
MP169: { monthly: 125, dapLabel: "Check ECC" },
MP199: { monthly: 110, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 138, dapLabel: "NA" },
MP69: { monthly: 110, dapLabel: "Check ECC" },
MP89: { monthly: 110, dapLabel: "Check ECC" },
MP99: { monthly: 100, dapLabel: "Check ECC" },
MP109: { monthly: 100, dapLabel: "Check ECC" },
MP139: { monthly: 90, dapLabel: "Check ECC" },
MP169: { monthly: 80, dapLabel: "Check ECC" },
MP199: { monthly: 60, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "512GB",
rrp: 5799,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3699, dap: 0, totalUpfront: 3699 },
MP139: { devicePrice: 3399, dap: 120, totalUpfront: 3519 },
MP169: { devicePrice: 3199, dap: 420, totalUpfront: 3619 },
MP199: { devicePrice: 2899, dap: 720, totalUpfront: 3619 }
},
zero24: {
MP48: { monthly: 241, dapLabel: "NA" },
MP69: { monthly: 190, dapLabel: "Check ECC" },
MP89: { monthly: 190, dapLabel: "Check ECC" },
MP99: { monthly: 180, dapLabel: "Check ECC" },
MP109: { monthly: 180, dapLabel: "Check ECC" },
MP139: { monthly: 170, dapLabel: "Check ECC" },
MP169: { monthly: 155, dapLabel: "Check ECC" },
MP199: { monthly: 135, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 161, dapLabel: "NA" },
MP69: { monthly: 130, dapLabel: "Check ECC" },
MP89: { monthly: 130, dapLabel: "Check ECC" },
MP99: { monthly: 120, dapLabel: "Check ECC" },
MP109: { monthly: 120, dapLabel: "Check ECC" },
MP139: { monthly: 110, dapLabel: "Check ECC" },
MP169: { monthly: 100, dapLabel: "Check ECC" },
MP199: { monthly: 85, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
      // CHANGELOG: Samsung Galaxy Z Flip8 5G added eff 14 Aug 2026.
      model: "Galaxy Z Flip8 5G",
      aliases: ["samsung", "flip8", "zflip8"],
      storages: [
        {
          storage: "256GB",
          rrp: 5399,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 4199, dap: 0, totalUpfront: 4199 },
                MP139: { devicePrice: 3999, dap: 120, totalUpfront: 4119 },
                MP169: { devicePrice: 3699, dap: 420, totalUpfront: 4119 },
                MP199: { devicePrice: 3399, dap: 720, totalUpfront: 4119 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 4199, dap: 0, totalUpfront: 4199 },
                MP109: { devicePrice: 4199, dap: 0, totalUpfront: 4199 },
                MP139: { devicePrice: 3699, dap: 0, totalUpfront: 3699 },
                MP169: { devicePrice: 3399, dap: 0, totalUpfront: 3399 },
                MP199: { devicePrice: 2699, dap: 0, totalUpfront: 2699 }
              },
              zero24: {
                MP48: { monthly: 224, dapLabel: "NA" },
                MP69: { monthly: 220, dapLabel: "Check ECC" },
MP79: { monthly: 220, dapLabel: "Check ECC" },
                MP89: { monthly: 220, dapLabel: "Check ECC" },
                MP99: { monthly: 200, dapLabel: "Check ECC" },
                MP109: { monthly: 200, dapLabel: "Check ECC" },
                MP139: { monthly: 185, dapLabel: "Check ECC" },
                MP169: { monthly: 170, dapLabel: "Check ECC" },
                MP199: { monthly: 150, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 149, dapLabel: "NA" },
                MP69: { monthly: 145, dapLabel: "Check ECC" },
MP79: { monthly: 145, dapLabel: "Check ECC" },
                MP89: { monthly: 145, dapLabel: "Check ECC" },
                MP99: { monthly: 125, dapLabel: "Check ECC" },
                MP109: { monthly: 125, dapLabel: "Check ECC" },
                MP139: { monthly: 115, dapLabel: "Check ECC" },
                MP169: { monthly: 105, dapLabel: "Check ECC" },
                MP199: { monthly: 95, dapLabel: "Check ECC" }
              }
            }
          }
        },
        {
          storage: "512GB",
          rrp: 6199,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 4799, dap: 0, totalUpfront: 4799 },
                MP139: { devicePrice: 4599, dap: 120, totalUpfront: 4719 },
                MP169: { devicePrice: 4299, dap: 420, totalUpfront: 4719 },
                MP199: { devicePrice: 3999, dap: 720, totalUpfront: 4719 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: 4799, dap: 0, totalUpfront: 4799 },
                MP109: { devicePrice: 4799, dap: 0, totalUpfront: 4799 },
                MP139: { devicePrice: 4299, dap: 0, totalUpfront: 4299 },
                MP169: { devicePrice: 3999, dap: 0, totalUpfront: 3999 },
                MP199: { devicePrice: 3399, dap: 0, totalUpfront: 3399 }
              },
              zero24: {
                MP48: { monthly: 258, dapLabel: "NA" },
                MP69: { monthly: 250, dapLabel: "Check ECC" },
MP79: { monthly: 250, dapLabel: "Check ECC" },
                MP89: { monthly: 250, dapLabel: "Check ECC" },
                MP99: { monthly: 218, dapLabel: "Check ECC" },
                MP109: { monthly: 218, dapLabel: "Check ECC" },
                MP139: { monthly: 198, dapLabel: "Check ECC" },
                MP169: { monthly: 187, dapLabel: "Check ECC" },
                MP199: { monthly: 178, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 172, dapLabel: "NA" },
                MP69: { monthly: 168, dapLabel: "Check ECC" },
MP79: { monthly: 168, dapLabel: "Check ECC" },
                MP89: { monthly: 168, dapLabel: "Check ECC" },
                MP99: { monthly: 148, dapLabel: "Check ECC" },
                MP109: { monthly: 145, dapLabel: "Check ECC" },
                MP139: { monthly: 132, dapLabel: "Check ECC" },
                MP169: { monthly: 125, dapLabel: "Check ECC" },
                MP199: { monthly: 108, dapLabel: "Check ECC" }
              }
            }
          }
        }
      ]
    },
    {
      // CHANGELOG: Samsung Galaxy Z Fold8 5G added eff 14 Aug 2026.
      // CHANGELOG: New Store Opening 'Spin the Wheel' Extra Rebate Program (Branded Channel Store only). Eligible plans: MP79/MP99 (ECEM), MP89, MP109, MP139, MP169, MP199. Spin outcomes: RM10x12m | RM20x12m | RM30x12m. Not stackable with other ongoing offers. For Port-in: RM30x12 (RM360) supersedes current port-in offer RM10x24m (RM240) if higher; else RM10x24m applies. Valid 2 weeks from approved new store opening date. Source: Aaron Connection Store Reopening Customer Special Promo – GTM Comm_MP Activation Rebate_Branded Channel Store_New Opening MP_Promo_MEP_Dec 26.pdf, eff 1 Oct 2025, updated 27 Nov 2026.
      // CHANGELOG: ECEM Samsung PWP Promotion eff 17 Dec 2026 – 31 Jan 2027. Eligible Maxis Postpaid customers purchasing Galaxy S26, S26+, S26 Ultra, S26 FE, Z Fold8, Z Fold8 Ultra, or Z Flip8 on any Zerolution or Normal Contract receive a voucher (via Maxis App → Downloaded Deals, within 3 days) for 50% off outright purchase of Samsung Galaxy Z Fold8 256GB only. Voucher valid until 28 Feb 2027. PWP Fold8 256GB is outright purchase only; not combinable with other promos, trade-in, or device contract. No device upfront prices or DAP values changed. (src: _ECEM_ GTM Device Update_Samsung PWP Offer eff 17 Dec.pdf)
      model: "Galaxy Z Fold8 5G",
      aliases: ["samsung", "fold8", "zfold8"],
      storages: [
        {
          storage: "256GB",
          rrp: 7299,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 6099, dap: 0, totalUpfront: 6099 },
                MP139: { devicePrice: 5899, dap: 180, totalUpfront: 6079 },
                MP169: { devicePrice: 5599, dap: 480, totalUpfront: 6079 },
                MP199: { devicePrice: 5299, dap: 780, totalUpfront: 6079 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 6199, dap: 0, totalUpfront: 6199 },
                MP139: { devicePrice: 5699, dap: 0, totalUpfront: 5699 },
                MP169: { devicePrice: 4999, dap: 0, totalUpfront: 4999 },
                MP199: { devicePrice: 4699, dap: 0, totalUpfront: 4699 }
              },
              zero24: {
                MP48: { monthly: 304, dapLabel: "NA" },
                MP69: { monthly: 300, dapLabel: "Check ECC" },
MP79: { monthly: 300, dapLabel: "Check ECC" },
                MP89: { monthly: 300, dapLabel: "Check ECC" },
                MP99: { monthly: 272, dapLabel: "Check ECC" },
                MP109: { monthly: 272, dapLabel: "Check ECC" },
                MP139: { monthly: 253, dapLabel: "Check ECC" },
                MP169: { monthly: 241, dapLabel: "Check ECC" },
                MP199: { monthly: 232, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 202, dapLabel: "NA" },
                MP69: { monthly: 200, dapLabel: "Check ECC" },
MP79: { monthly: 200, dapLabel: "Check ECC" },
                MP89: { monthly: 200, dapLabel: "Check ECC" },
                MP99: { monthly: 180, dapLabel: "Check ECC" },
                MP109: { monthly: 180, dapLabel: "Check ECC" },
                MP139: { monthly: 169, dapLabel: "Check ECC" },
                MP169: { monthly: 160, dapLabel: "Check ECC" },
                MP199: { monthly: 145, dapLabel: "Check ECC" }
              }
            }
          }
        },
        {
          storage: "512GB",
          rrp: 8099,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 6699, dap: 0, totalUpfront: 6699 },
                MP139: { devicePrice: 6499, dap: 180, totalUpfront: 6679 },
                MP169: { devicePrice: 6199, dap: 480, totalUpfront: 6679 },
                MP199: { devicePrice: 5899, dap: 780, totalUpfront: 6679 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 6799, dap: 0, totalUpfront: 6799 },
                MP139: { devicePrice: 6299, dap: 0, totalUpfront: 6299 },
                MP169: { devicePrice: 5999, dap: 0, totalUpfront: 5999 },
                MP199: { devicePrice: 5299, dap: 0, totalUpfront: 5299 }
              },
              zero24: {
                MP48: { monthly: 337, dapLabel: "NA" },
                MP69: { monthly: 335, dapLabel: "Check ECC" },
MP79: { monthly: 335, dapLabel: "Check ECC" },
                MP89: { monthly: 335, dapLabel: "Check ECC" },
                MP99: { monthly: 297, dapLabel: "Check ECC" },
                MP109: { monthly: 297, dapLabel: "Check ECC" },
                MP139: { monthly: 278, dapLabel: "Check ECC" },
                MP169: { monthly: 266, dapLabel: "Check ECC" },
                MP199: { monthly: 257, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 224, dapLabel: "NA" },
                MP69: { monthly: 220, dapLabel: "Check ECC" },
MP79: { monthly: 220, dapLabel: "Check ECC" },
                MP89: { monthly: 220, dapLabel: "Check ECC" },
                MP99: { monthly: 198, dapLabel: "Check ECC" },
                MP109: { monthly: 198, dapLabel: "Check ECC" },
                MP139: { monthly: 185, dapLabel: "Check ECC" },
                MP169: { monthly: 178, dapLabel: "Check ECC" },
                MP199: { monthly: 165, dapLabel: "Check ECC" }
              }
            }
          }
        },
        {
          storage: "1TB",
          rrp: 9699,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 8399, dap: 0, totalUpfront: 8399 },
                MP139: { devicePrice: 8199, dap: 120, totalUpfront: 8319 },
                MP169: { devicePrice: 7899, dap: 420, totalUpfront: 8319 },
                MP199: { devicePrice: 7599, dap: 720, totalUpfront: 8319 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 8399, dap: 0, totalUpfront: 8399 },
                MP139: { devicePrice: 7899, dap: 0, totalUpfront: 7899 },
                MP169: { devicePrice: 7599, dap: 0, totalUpfront: 7599 },
                MP199: { devicePrice: 6899, dap: 0, totalUpfront: 6899 }
              },
              zero24: {
                MP48: { monthly: 404, dapLabel: "NA" },
                MP69: { monthly: 400, dapLabel: "Check ECC" },
MP79: { monthly: 400, dapLabel: "Check ECC" },
                MP89: { monthly: 400, dapLabel: "Check ECC" },
                MP99: { monthly: 380, dapLabel: "Check ECC" },
                MP109: { monthly: 380, dapLabel: "Check ECC" },
                MP139: { monthly: 370, dapLabel: "Check ECC" },
                MP169: { monthly: 360, dapLabel: "Check ECC" },
                MP199: { monthly: 340, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 269, dapLabel: "NA" },
                MP69: { monthly: 265, dapLabel: "Check ECC" },
MP79: { monthly: 265, dapLabel: "Check ECC" },
                MP89: { monthly: 265, dapLabel: "Check ECC" },
                MP99: { monthly: 245, dapLabel: "Check ECC" },
                MP109: { monthly: 245, dapLabel: "Check ECC" },
                MP139: { monthly: 235, dapLabel: "Check ECC" },
                MP169: { monthly: 225, dapLabel: "Check ECC" },
                MP199: { monthly: 210, dapLabel: "Check ECC" }
              }
            }
          }
        }
      ]
    },
    {
      // CHANGELOG: New Store Opening 'Spin the Wheel for Extra Rebate' promo — approved Maxis Branded Channel new store openings only, 2-week limited period from store opening date (src: GTM Comm_MP Activation Rebate_Branded Channel Store_New Opening MP Promo_MEP_Dec 26, eff. ~Nov 2026). Eligible for New, Pre-to-Post, Port-in on MP79 ECEM and MP89/109/139/169/199 (and Maxis Unlimited equivalents). Customers spin wheel to win RM10 x 12M, RM20 x 12M, or RM30 x 12M bill rebate. Higher spun rebate supersedes current in-store offer rebate if applicable. For Port-in: supersedes current RM10 x 24M port-in offer only if RM30 x 12M (RM360) is spun; otherwise existing port-in rebate RM10 x 24M applies. Not stackable with other ongoing offers. Max 10 lines per NRIC. No device upfront prices or DAP values changed.
      // CHANGELOG: Port-in Bill Rebate extended — RM20 x 6 months for MP79+ port-in (plan or device contract), valid 1 Jul 2026 – 8 Jan 2027 (src: Maxis GTM Update 30 Sep 2026 MEP). HP75 port-in: RM20 x 6 months. HP75 new/P2P: RM10 x 12 months. No device prices or DAP changed.
      // CHANGELOG: Hotlink Bonanza ECEM launched 9 Dec 2026 (src: MC_MEP_20261209_Hotlink Bonanza ECEM.pdf). Hotlink Prepaid RM35 ECEM MI Pass added — 400GB FUP, uncapped speed all day, free data roaming SG/TH/ID, free sooka (RRP RM15), 30-day validity; exclusively for East Coast & East Malaysia dealers/app. Hotlink Postpaid 50 & 75: RM15/mth x 24-mth bill rebate promo valid 9 Dec 2026 – 31 Jan 2027 (outbound MC/MEP open channel only; walk-in exceptional handling required). No device upfront prices or DAP values changed.
      // CHANGELOG: ECEM Outbound HP50 bill rebate RM15x24M & HP75 bill rebate RM15x24M extended from 31 Jan 2027 to 28 Feb 2027 (src: Maxis GTM Briefing Outbound Special Postpaid Offers 12 Dec 2026 ECEM MEP). HP75 New/P2P eligibility added eff 9 Dec 2026. HP75 device selections on HP75 24M: Nubia A77 5G RM69, Vivo Y11 5G RM299, Honor 500 Smart 5G RM80, OPPO A6t 5G RM349, Redmi Note 17 5G RM279, Honor 600S 5G RM279, Oppo A6x 5G RM199 (ECEM outbound only). No catalog device upfront prices or DAP values changed.
      // CHANGELOG: Samsung Galaxy Z Fold8 Ultra 5G added eff 14 Aug 2026.
      model: "Galaxy Z Fold8 Ultra 5G",
      aliases: ["samsung", "fold8ultra", "zfold8ultra"],
      storages: [
        {
          storage: "256GB",
          rrp: 8099,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 6799, dap: 0, totalUpfront: 6799 },
                MP139: { devicePrice: 6599, dap: 0, totalUpfront: 6599 },
                MP169: { devicePrice: 6299, dap: 180, totalUpfront: 6479 },
                MP199: { devicePrice: 5999, dap: 480, totalUpfront: 6479 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 6799, dap: 0, totalUpfront: 6799 },
                MP139: { devicePrice: 6299, dap: 0, totalUpfront: 6299 },
                MP169: { devicePrice: 5999, dap: 0, totalUpfront: 5999 },
                MP199: { devicePrice: 5299, dap: 0, totalUpfront: 5299 }
              },
              zero24: {
                MP48: { monthly: 337, dapLabel: "NA" },
                MP69: { monthly: 335, dapLabel: "Check ECC" },
MP79: { monthly: 335, dapLabel: "Check ECC" },
                MP89: { monthly: 335, dapLabel: "Check ECC" },
                MP99: { monthly: 298, dapLabel: "Check ECC" },
                MP109: { monthly: 298, dapLabel: "Check ECC" },
                MP139: { monthly: 279, dapLabel: "Check ECC" },
                MP169: { monthly: 267, dapLabel: "Check ECC" },
                MP199: { monthly: 258, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 224, dapLabel: "NA" },
                MP69: { monthly: 220, dapLabel: "Check ECC" },
MP79: { monthly: 220, dapLabel: "Check ECC" },
                MP89: { monthly: 220, dapLabel: "Check ECC" },
                MP99: { monthly: 199, dapLabel: "Check ECC" },
                MP109: { monthly: 199, dapLabel: "Check ECC" },
                MP139: { monthly: 186, dapLabel: "Check ECC" },
                MP169: { monthly: 178, dapLabel: "Check ECC" },
                MP199: { monthly: 165, dapLabel: "Check ECC" }
              }
            }
          }
        },
        {
          storage: "512GB",
          rrp: 8899,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 7399, dap: 0, totalUpfront: 7399 },
                MP139: { devicePrice: 7199, dap: 120, totalUpfront: 7319 },
                MP169: { devicePrice: 6899, dap: 420, totalUpfront: 7319 },
                MP199: { devicePrice: 6599, dap: 720, totalUpfront: 7319 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 7399, dap: 0, totalUpfront: 7399 },
                MP139: { devicePrice: 6899, dap: 0, totalUpfront: 6899 },
                MP169: { devicePrice: 6599, dap: 0, totalUpfront: 6599 },
                MP199: { devicePrice: 5899, dap: 0, totalUpfront: 5899 }
              },
              zero24: {
                MP48: { monthly: 370, dapLabel: "NA" },
                MP69: { monthly: 365, dapLabel: "Check ECC" },
MP79: { monthly: 365, dapLabel: "Check ECC" },
                MP89: { monthly: 365, dapLabel: "Check ECC" },
                MP99: { monthly: 322, dapLabel: "Check ECC" },
                MP109: { monthly: 322, dapLabel: "Check ECC" },
                MP139: { monthly: 303, dapLabel: "Check ECC" },
                MP169: { monthly: 291, dapLabel: "Check ECC" },
                MP199: { monthly: 282, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 247, dapLabel: "NA" },
                MP69: { monthly: 245, dapLabel: "Check ECC" },
MP79: { monthly: 245, dapLabel: "Check ECC" },
                MP89: { monthly: 245, dapLabel: "Check ECC" },
                MP99: { monthly: 215, dapLabel: "Check ECC" },
                MP109: { monthly: 215, dapLabel: "Check ECC" },
                MP139: { monthly: 202, dapLabel: "Check ECC" },
                MP169: { monthly: 194, dapLabel: "Check ECC" },
                MP199: { monthly: 185, dapLabel: "Check ECC" }
              }
            }
          }
        },
        {
          storage: "1TB",
          rrp: 10499,
          regions: {
            ECEM: {
              upfront: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 8999, dap: 0, totalUpfront: 8999 },
                MP139: { devicePrice: 8799, dap: 120, totalUpfront: 8919 },
                MP169: { devicePrice: 8499, dap: 420, totalUpfront: 8919 },
                MP199: { devicePrice: 8199, dap: 720, totalUpfront: 8919 }
              },
              upfront36: {
                MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                MP109: { devicePrice: 8999, dap: 0, totalUpfront: 8999 },
                MP139: { devicePrice: 8499, dap: 0, totalUpfront: 8499 },
                MP169: { devicePrice: 8199, dap: 0, totalUpfront: 8199 },
                MP199: { devicePrice: 7499, dap: 0, totalUpfront: 7499 }
              },
              zero24: {
                MP48: { monthly: 437, dapLabel: "NA" },
                MP69: { monthly: 437, dapLabel: "Check ECC" },
MP79: { monthly: 435, dapLabel: "Check ECC" },
                MP89: { monthly: 435, dapLabel: "Check ECC" },
                MP99: { monthly: 415, dapLabel: "Check ECC" },
                MP109: { monthly: 415, dapLabel: "Check ECC" },
                MP139: { monthly: 405, dapLabel: "Check ECC" },
                MP169: { monthly: 395, dapLabel: "Check ECC" },
                MP199: { monthly: 375, dapLabel: "Check ECC" }
              },
              zero36: {
                MP48: { monthly: 291, dapLabel: "NA" },
                MP69: { monthly: 288, dapLabel: "Check ECC" },
MP79: { monthly: 288, dapLabel: "Check ECC" },
                MP89: { monthly: 288, dapLabel: "Check ECC" },
                MP99: { monthly: 268, dapLabel: "Check ECC" },
                MP109: { monthly: 268, dapLabel: "Check ECC" },
                MP139: { monthly: 258, dapLabel: "Check ECC" },
                MP169: { monthly: 248, dapLabel: "Check ECC" },
                MP199: { monthly: 228, dapLabel: "Check ECC" }
              }
            }
          }
        }
      ]
    },
    {
 model: "Galaxy Fold7",
 aliases: ["samsung", "fold7"],
storages: [
{
storage: "256GB",
rrp: 7799,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5499, dap: 0, totalUpfront: 5499 },
MP139: { devicePrice: 5299, dap: 120, totalUpfront: 5419 },
MP169: { devicePrice: 5099, dap: 320, totalUpfront: 5419 },
MP199: { devicePrice: 4799, dap: 620, totalUpfront: 5419 }
},
zero24: {
MP48: { monthly: 324, dapLabel: "NA" },
MP69: { monthly: 275, dapLabel: "Check ECC" },
MP89: { monthly: 275, dapLabel: "Check ECC" },
MP99: { monthly: 265, dapLabel: "Check ECC" },
MP109: { monthly: 265, dapLabel: "Check ECC" },
MP139: { monthly: 255, dapLabel: "Check ECC" },
MP169: { monthly: 245, dapLabel: "Check ECC" },
MP199: { monthly: 225, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 216, dapLabel: "NA" },
MP69: { monthly: 190, dapLabel: "Check ECC" },
MP89: { monthly: 190, dapLabel: "Check ECC" },
MP99: { monthly: 180, dapLabel: "Check ECC" },
MP109: { monthly: 180, dapLabel: "Check ECC" },
MP139: { monthly: 170, dapLabel: "Check ECC" },
MP169: { monthly: 160, dapLabel: "Check ECC" },
MP199: { monthly: 145, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "512GB",
rrp: 8599,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 6099, dap: 0, totalUpfront: 6099 },
MP139: { devicePrice: 5899, dap: 120, totalUpfront: 6019 },
MP169: { devicePrice: 5599, dap: 420, totalUpfront: 6019 },
MP199: { devicePrice: 5299, dap: 720, totalUpfront: 6019 }
},
zero24: {
MP48: { monthly: 358, dapLabel: "NA" },
MP69: { monthly: 300, dapLabel: "Check ECC" },
MP89: { monthly: 300, dapLabel: "Check ECC" },
MP99: { monthly: 290, dapLabel: "Check ECC" },
MP109: { monthly: 290, dapLabel: "Check ECC" },
MP139: { monthly: 280, dapLabel: "Check ECC" },
MP169: { monthly: 270, dapLabel: "Check ECC" },
MP199: { monthly: 250, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 238, dapLabel: "NA" },
MP69: { monthly: 205, dapLabel: "Check ECC" },
MP89: { monthly: 205, dapLabel: "Check ECC" },
MP99: { monthly: 195, dapLabel: "Check ECC" },
MP109: { monthly: 195, dapLabel: "Check ECC" },
MP139: { monthly: 185, dapLabel: "Check ECC" },
MP169: { monthly: 175, dapLabel: "Check ECC" },
MP199: { monthly: 155, dapLabel: "Check ECC" }
}
}
}
},
{
storage: "1TB",
rrp: 10999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 7499, dap: 0, totalUpfront: 7499 },
MP139: { devicePrice: 7199, dap: 240, totalUpfront: 7439 },
MP169: { devicePrice: 6999, dap: 420, totalUpfront: 7419 },
MP199: { devicePrice: 6699, dap: 720, totalUpfront: 7419 }
},
zero24: {
MP48: { monthly: 458, dapLabel: "NA" },
MP69: { monthly: 365, dapLabel: "Check ECC" },
MP89: { monthly: 365, dapLabel: "Check ECC" },
MP99: { monthly: 355, dapLabel: "Check ECC" },
MP109: { monthly: 355, dapLabel: "Check ECC" },
MP139: { monthly: 345, dapLabel: "Check ECC" },
MP169: { monthly: 335, dapLabel: "Check ECC" },
MP199: { monthly: 310, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 305, dapLabel: "NA" },
MP69: { monthly: 250, dapLabel: "Check ECC" },
MP89: { monthly: 250, dapLabel: "Check ECC" },
MP99: { monthly: 240, dapLabel: "Check ECC" },
MP109: { monthly: 240, dapLabel: "Check ECC" },
MP139: { monthly: 230, dapLabel: "Check ECC" },
MP169: { monthly: 220, dapLabel: "Check ECC" },
MP199: { monthly: 205, dapLabel: "Check ECC" }
}
}
}
}
]
}
]
},
{
brand: "Vivo",
models: [
{
model: "Vivo Y39 5G",
aliases: ["vivo", "y39"],
storages: [{
storage: "Default",
rrp: 999,
regions: {
ECEM: {
zero24: {
MP48: { monthly: 41, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: "NA", dapLabel: "NA" },
MP109: { monthly: "NA", dapLabel: "NA" },
MP139: { monthly: "NA", dapLabel: "NA" },
MP169: { monthly: "NA", dapLabel: "NA" },
MP199: { monthly: "NA", dapLabel: "NA" }
}
}
}
}]
},
{
model: "Vivo Y11 5G",
aliases: ["vivo", "y11"],
storages: [{
storage: "4+256GB",
rrp: 1199,
promo: "From 8 Oct 2026: RM249 on MP79/89, RM99 on MP99/109, FREE on MP139 (24M). FREE 180-day Extended Warranty (worth RM99)",
regions: {
ECEM: {
upfront: {
              MP69: { devicePrice: 0, dap: 200, totalUpfront: 200 },
MP79: { devicePrice: 249, dap: 180, totalUpfront: 429 },
              MP89: { devicePrice: 249, dap: 180, totalUpfront: 429 },
              MP99: { devicePrice: 99, dap: 320, totalUpfront: 419 },
              MP109: { devicePrice: 99, dap: 320, totalUpfront: 419 },
              MP139: { devicePrice: 0, dap: 420, totalUpfront: 420 },
              MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
              MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
            },
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 0, dap: 420, totalUpfront: 420 },
            MP109: { devicePrice: 0, dap: 420, totalUpfront: 420 },
            MP139: { devicePrice: 0, dap: 420, totalUpfront: 420 },
            MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
          },
            zero24: {
              MP48: { monthly: 49, dapLabel: "NA" },
              MP69: { monthly: 40, dapLabel: "Check ECC" },
MP79: { monthly: 45, dapLabel: "Check ECC" },
              MP89: { monthly: 45, dapLabel: "Check ECC" },
              MP99: { monthly: 40, dapLabel: "Check ECC" },
              MP109: { monthly: 40, dapLabel: "Check ECC" },
              MP139: { monthly: 30, dapLabel: "Check ECC" },
              MP169: { monthly: 20, dapLabel: "Check ECC" },
              MP199: { monthly: 0, dapLabel: "Check ECC" }
            },
            zero36: {
              MP48: { monthly: 33, dapLabel: "NA" },
              MP69: { monthly: 25, dapLabel: "Check ECC" },
MP79: { monthly: 30, dapLabel: "Check ECC" },
              MP89: { monthly: 30, dapLabel: "Check ECC" },
              MP99: { monthly: 25, dapLabel: "Check ECC" },
              MP109: { monthly: 25, dapLabel: "Check ECC" },
              MP139: { monthly: 20, dapLabel: "Check ECC" },
              MP169: { monthly: 10, dapLabel: "Check ECC" },
              MP199: { monthly: 0, dapLabel: "Check ECC" }
            }
}
}
}]
},
{
model: "Vivo Y31 5G",
aliases: ["vivo", "y31"],
storages: [{
storage: "Default",
rrp: 1399,
regions: {
ECEM: {
zero24: {
MP48: { monthly: 58, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: "NA", dapLabel: "NA" },
MP109: { monthly: "NA", dapLabel: "NA" },
MP139: { monthly: "NA", dapLabel: "NA" },
MP169: { monthly: "NA", dapLabel: "NA" },
MP199: { monthly: "NA", dapLabel: "NA" }
}
}
}
}]
},
{
model: "Vivo Y21 5G",
aliases: ["vivo", "y21"],
storages: [{
storage: "8+256GB",
rrp: 1599,
promo: "FREE 180-day Extended Warranty (worth RM99)",
regions: {
ECEM: {
upfront: {
              MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: 299, dap: 120, totalUpfront: 419 },
              MP89: { devicePrice: 299, dap: 120, totalUpfront: 419 },
              MP99: { devicePrice: 0, dap: 400, totalUpfront: 400 },
              MP109: { devicePrice: 0, dap: 400, totalUpfront: 400 },
              MP139: { devicePrice: 0, dap: 400, totalUpfront: 400 },
              MP169: { devicePrice: 0, dap: 400, totalUpfront: 400 },
              MP199: { devicePrice: 0, dap: 400, totalUpfront: 400 }
            },
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 0, dap: 400, totalUpfront: 400 },
            MP109: { devicePrice: 0, dap: 400, totalUpfront: 400 },
            MP139: { devicePrice: 0, dap: 400, totalUpfront: 400 },
            MP169: { devicePrice: 0, dap: 400, totalUpfront: 400 },
            MP199: { devicePrice: 0, dap: 400, totalUpfront: 400 }
          },
zero24: {
MP48: { monthly: 66, dapLabel: "NA" },
MP69: { monthly: 60, dapLabel: "Check ECC" },
MP79: { monthly: 60, dapLabel: "Check ECC" },
MP89: { monthly: 60, dapLabel: "Check ECC" },
MP99: { monthly: 55, dapLabel: "Check ECC" },
MP109: { monthly: 55, dapLabel: "Check ECC" },
MP139: { monthly: 45, dapLabel: "Check ECC" },
MP169: { monthly: 30, dapLabel: "Check ECC" },
MP199: { monthly: 10, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 44, dapLabel: "NA" },
MP69: { monthly: 40, dapLabel: "Check ECC" },
MP79: { monthly: 40, dapLabel: "Check ECC" },
MP89: { monthly: 40, dapLabel: "Check ECC" },
MP99: { monthly: 35, dapLabel: "Check ECC" },
MP109: { monthly: 35, dapLabel: "Check ECC" },
MP139: { monthly: 30, dapLabel: "Check ECC" },
MP169: { monthly: 20, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
}
}
}
},
{
  storage: "6+256GB",
  rrp: 1399,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: 399, dap: 200, totalUpfront: 599 },
        MP89: { devicePrice: 399, dap: 200, totalUpfront: 599 },
        MP99: { devicePrice: 299, dap: 300, totalUpfront: 599 },
        MP109: { devicePrice: 299, dap: 300, totalUpfront: 599 },
        MP139: { devicePrice: 0, dap: 600, totalUpfront: 600 },
        MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
      },
      upfront36: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 0, dap: 600, totalUpfront: 600 },
        MP109: { devicePrice: 0, dap: 600, totalUpfront: 600 },
        MP139: { devicePrice: 0, dap: 600, totalUpfront: 600 },
        MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
      },
      zero24: {
        MP48: { monthly: 58, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 55, dapLabel: "Check ECC" },
        MP89: { monthly: 55, dapLabel: "Check ECC" },
        MP99: { monthly: 50, dapLabel: "Check ECC" },
        MP109: { monthly: 50, dapLabel: "Check ECC" },
        MP139: { monthly: 40, dapLabel: "Check ECC" },
        MP169: { monthly: 30, dapLabel: "Check ECC" },
        MP199: { monthly: 10, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 38, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 35, dapLabel: "Check ECC" },
        MP89: { monthly: 35, dapLabel: "Check ECC" },
        MP99: { monthly: 30, dapLabel: "Check ECC" },
        MP109: { monthly: 30, dapLabel: "Check ECC" },
        MP139: { monthly: 25, dapLabel: "Check ECC" },
        MP169: { monthly: 15, dapLabel: "Check ECC" },
        MP199: { monthly: 0, dapLabel: "Check ECC" }
      }
    }
  }
}]
},

{
model: "Vivo V70 FE 5G",
aliases: ["vivo", "v70fe", "v70 fe"],
storages: [
{
storage: "8GB+512GB",
rrp: 1999,
promo: "Free with MP169 & up. Gift: Popmart phone pouch (while stocks last).",
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 699, dap: 300, totalUpfront: 999 },
MP139: { devicePrice: 399, dap: 600, totalUpfront: 999 },
MP169: { devicePrice: 0, dap: 1000, totalUpfront: 1000 },
MP199: { devicePrice: 0, dap: 1000, totalUpfront: 1000 },
},
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 299, dap: 720, totalUpfront: 1019 },
MP109: { devicePrice: 299, dap: 720, totalUpfront: 1019 },
MP139: { devicePrice: 0, dap: 1000, totalUpfront: 1000 },
MP169: { devicePrice: 0, dap: 1000, totalUpfront: 1000 },
MP199: { devicePrice: 0, dap: 1000, totalUpfront: 1000 },
},
zero24: {
MP48: { monthly: 83, dapLabel: "NA" },
MP69: { monthly: 75, dapLabel: "Check ECC" },
MP79: { monthly: 75, dapLabel: "Check ECC" },
MP89: { monthly: 75, dapLabel: "Check ECC" },
MP99: { monthly: 70, dapLabel: "Check ECC" },
MP109: { monthly: 70, dapLabel: "Check ECC" },
MP139: { monthly: 60, dapLabel: "Check ECC" },
MP169: { monthly: 45, dapLabel: "Check ECC" },
MP199: { monthly: 30, dapLabel: "Check ECC" },
},
zero36: {
MP48: { monthly: 55, dapLabel: "NA" },
MP69: { monthly: 50, dapLabel: "Check ECC" },
MP79: { monthly: 50, dapLabel: "Check ECC" },
MP89: { monthly: 50, dapLabel: "Check ECC" },
MP99: { monthly: 45, dapLabel: "Check ECC" },
MP109: { monthly: 45, dapLabel: "Check ECC" },
MP139: { monthly: 40, dapLabel: "Check ECC" },
MP169: { monthly: 30, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" },
},
},
},
},
],
},
{
model: "Vivo V70 5G",
        aliases: ["vivo", "v70"],
        storages: [
          {
            storage: "Default",
            rrp: 2499,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP109: { devicePrice: 1099, dap: 300, totalUpfront: 1399 },
                  MP139: { devicePrice: 599, dap: 800, totalUpfront: 1399 },
                  MP169: { devicePrice: 99, dap: 1200, totalUpfront: 1299 },
                  MP199: { devicePrice: 0, dap: 1600, totalUpfront: 1600 }
},
upfront36: {
            MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
            MP99: { devicePrice: 699, dap: 1100, totalUpfront: 1799 },
            MP109: { devicePrice: 699, dap: 1100, totalUpfront: 1799 },
            MP139: { devicePrice: 0, dap: 1800, totalUpfront: 1800 },
            MP169: { devicePrice: 0, dap: 1800, totalUpfront: 1800 },
            MP199: { devicePrice: 0, dap: 1800, totalUpfront: 1800 }
          },
zero24: {
MP48: { monthly: 104, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: 90, dapLabel: "Check ECC" },
MP89: { monthly: 90, dapLabel: "NA" },
MP99: { monthly: 75, dapLabel: "Check ECC" },
MP109: { monthly: 75, dapLabel: "Check ECC" },
MP139: { monthly: 65, dapLabel: "Check ECC" },
MP169: { monthly: 50, dapLabel: "Check ECC" },
MP199: { monthly: 35, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 69, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: 60, dapLabel: "Check ECC" },
MP89: { monthly: 60, dapLabel: "NA" },
MP99: { monthly: 50, dapLabel: "Check ECC" },
MP109: { monthly: 50, dapLabel: "Check ECC" },
MP139: { monthly: 40, dapLabel: "Check ECC" },
MP169: { monthly: 30, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Vivo V80 Lite 5G",
aliases: ["vivo", "v80lite"],
storages: [
{
  storage: "8+256GB",
  rrp: 1999,
  promo: "NEW eff 8 Oct 2026.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 699, dap: 300, totalUpfront: 999 },
        MP109: { devicePrice: 699, dap: 300, totalUpfront: 999 },
        MP139: { devicePrice: 199, dap: 800, totalUpfront: 999 },
        MP169: { devicePrice: 0, dap: 960, totalUpfront: 960 },
        MP199: { devicePrice: 0, dap: 960, totalUpfront: 960 }
      },
      upfront36: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: 299, dap: 700, totalUpfront: 999 },
        MP109: { devicePrice: 299, dap: 700, totalUpfront: 999 },
        MP139: { devicePrice: 0, dap: 960, totalUpfront: 960 },
        MP169: { devicePrice: 0, dap: 960, totalUpfront: 960 },
        MP199: { devicePrice: 0, dap: 960, totalUpfront: 960 }
      },
      zero24: {
        MP48: { monthly: 83, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 75, dapLabel: "Check ECC" },
        MP89: { monthly: 75, dapLabel: "Check ECC" },
        MP99: { monthly: 70, dapLabel: "Check ECC" },
        MP109: { monthly: 70, dapLabel: "Check ECC" },
        MP139: { monthly: 60, dapLabel: "Check ECC" },
        MP169: { monthly: 45, dapLabel: "Check ECC" },
        MP199: { monthly: 25, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 55, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 50, dapLabel: "Check ECC" },
        MP89: { monthly: 50, dapLabel: "Check ECC" },
        MP99: { monthly: 45, dapLabel: "Check ECC" },
        MP109: { monthly: 45, dapLabel: "Check ECC" },
        MP139: { monthly: 40, dapLabel: "Check ECC" },
        MP169: { monthly: 30, dapLabel: "Check ECC" },
        MP199: { monthly: 15, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "Vivo V60 Lite 5G",
aliases: ["vivo", "v60lite"],
storages: [
{
storage: "Default",
rrp: 1799,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 199, dap: 300, totalUpfront: 499 },
MP109: { devicePrice: 199, dap: 300, totalUpfront: 499 },
MP139: { devicePrice: 0, dap: 480, totalUpfront: 480 },
MP169: { devicePrice: 0, dap: 480, totalUpfront: 480 },
MP199: { devicePrice: 0, dap: 480, totalUpfront: 480 }
},
zero24: {
MP48: { monthly: 74, dapLabel: "NA" },
MP69: { monthly: 65, dapLabel: "Check ECC" },
MP89: { monthly: 65, dapLabel: "Check ECC" },
MP99: { monthly: 55, dapLabel: "Check ECC" },
MP109: { monthly: 55, dapLabel: "Check ECC" },
MP139: { monthly: 45, dapLabel: "Check ECC" },
MP169: { monthly: 30, dapLabel: "Check ECC" },
MP199: { monthly: 15, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 49, dapLabel: "NA" },
MP69: { monthly: 45, dapLabel: "Check ECC" },
MP89: { monthly: 45, dapLabel: "Check ECC" },
MP99: { monthly: 35, dapLabel: "Check ECC" },
MP109: { monthly: 35, dapLabel: "Check ECC" },
MP139: { monthly: 30, dapLabel: "Check ECC" },
MP169: { monthly: 20, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Vivo X200 FE 5G",
aliases: ["vivo", "x200fe"],
storages: [
{
storage: "Default",
rrp: 3199,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1599, dap: 120, totalUpfront: 1719 },
MP109: { devicePrice: 1599, dap: 120, totalUpfront: 1719 },
MP139: { devicePrice: 899, dap: 800, totalUpfront: 1699 },
MP169: { devicePrice: 499, dap: 1200, totalUpfront: 1699 },
MP199: { devicePrice: 0, dap: 1680, totalUpfront: 1680 }
},
zero24: {
MP48: { monthly: 133, dapLabel: "NA" },
MP69: { monthly: 133, dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 109, dapLabel: "Check ECC" },
MP109: { monthly: 109, dapLabel: "Check ECC" },
MP139: { monthly: 99, dapLabel: "Check ECC" },
MP169: { monthly: 89, dapLabel: "Check ECC" },
MP199: { monthly: 69, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 88, dapLabel: "NA" },
MP69: { monthly: 88, dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 79, dapLabel: "Check ECC" },
MP109: { monthly: 79, dapLabel: "Check ECC" },
MP139: { monthly: 69, dapLabel: "Check ECC" },
MP169: { monthly: 59, dapLabel: "Check ECC" },
MP199: { monthly: 45, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Vivo X300 FE 5G",
aliases: ["vivo", "x300fe"],
storages: [
{
storage: "Default",
rrp: 3299,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 1899, dap: 240, totalUpfront: 2139 },
MP139: { devicePrice: 1599, dap: 540, totalUpfront: 2139 },
MP169: { devicePrice: 1299, dap: 840, totalUpfront: 2139 },
MP199: { devicePrice: 899, dap: 1220, totalUpfront: 2119 }
},
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1499, dap: 640, totalUpfront: 2139 },
MP109: { devicePrice: 1499, dap: 640, totalUpfront: 2139 },
MP139: { devicePrice: 699, dap: 1440, totalUpfront: 2139 },
MP169: { devicePrice: 99, dap: 2040, totalUpfront: 2139 },
MP199: { devicePrice: 0, dap: 2140, totalUpfront: 2140 }
},
zero24: {
MP48: { monthly: 137, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 110, dapLabel: "Check ECC" },
MP109: { monthly: 110, dapLabel: "Check ECC" },
MP139: { monthly: 100, dapLabel: "Check ECC" },
MP169: { monthly: 85, dapLabel: "Check ECC" },
MP199: { monthly: 65, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 91, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 75, dapLabel: "Check ECC" },
MP109: { monthly: 75, dapLabel: "Check ECC" },
MP139: { monthly: 65, dapLabel: "Check ECC" },
MP169: { monthly: 55, dapLabel: "Check ECC" },
MP199: { monthly: 40, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Vivo X300 5G",
aliases: ["vivo", "x300"],
storages: [
{
        storage: "Default",
            rrp: 4099,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: 2699, dap: 720, totalUpfront: 3419 },
                  MP109: { devicePrice: 2699, dap: 720, totalUpfront: 3419 },
                  MP139: { devicePrice: 1799, dap: 1400, totalUpfront: 3199 },
                  MP169: { devicePrice: 1399, dap: 2100, totalUpfront: 3499 },
                  MP199: { devicePrice: 999, dap: 2600, totalUpfront: 3599 }
                },
upfront36: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1899, dap: 720, totalUpfront: 2619 },
MP109: { devicePrice: 1899, dap: 720, totalUpfront: 2619 },
MP139: { devicePrice: 1199, dap: 1400, totalUpfront: 2599 },
MP169: { devicePrice: 499, dap: 2100, totalUpfront: 2599 },
MP199: { devicePrice: 0, dap: 2600, totalUpfront: 2600 }
},
zero24: {
MP48: { monthly: 170, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 135, dapLabel: "Check ECC" },
MP109: { monthly: 135, dapLabel: "Check ECC" },
MP139: { monthly: 125, dapLabel: "Check ECC" },
MP169: { monthly: 110, dapLabel: "Check ECC" },
MP199: { monthly: 90, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 113, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 90, dapLabel: "Check ECC" },
MP109: { monthly: 90, dapLabel: "Check ECC" },
MP139: { monthly: 80, dapLabel: "Check ECC" },
MP169: { monthly: 70, dapLabel: "Check ECC" },
MP199: { monthly: 55, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Vivo X300 Pro 5G",
aliases: ["vivo", "x300pro"],
storages: [
{
storage: "Default",
rrp: 4699,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 3199, dap: 0, totalUpfront: 3199 },
MP139: { devicePrice: 2999, dap: 120, totalUpfront: 3119 },
MP169: { devicePrice: 2699, dap: 420, totalUpfront: 3119 },
MP199: { devicePrice: 2399, dap: 720, totalUpfront: 3119 }
},
zero24: {
MP48: { monthly: 195, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 155, dapLabel: "Check ECC" },
MP109: { monthly: 155, dapLabel: "Check ECC" },
MP139: { monthly: 145, dapLabel: "Check ECC" },
MP169: { monthly: 130, dapLabel: "Check ECC" },
MP199: { monthly: 110, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 130, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 105, dapLabel: "Check ECC" },
MP109: { monthly: 105, dapLabel: "Check ECC" },
MP139: { monthly: 95, dapLabel: "Check ECC" },
MP169: { monthly: 85, dapLabel: "Check ECC" },
MP199: { monthly: 70, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Vivo X300 Ultra 5G",
aliases: ["vivo", "x300ultra"],
storages: [
{
storage: "Default",
rrp: 6799,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5299, dap: 0, totalUpfront: 5299 },
MP139: { devicePrice: 4999, dap: 240, totalUpfront: 5239 },
MP169: { devicePrice: 4799, dap: 420, totalUpfront: 5219 },
MP199: { devicePrice: 4499, dap: 720, totalUpfront: 5219 }
},
zero24: {
MP48: { monthly: 283, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 250, dapLabel: "Check ECC" },
MP109: { monthly: 250, dapLabel: "Check ECC" },
MP139: { monthly: 235, dapLabel: "Check ECC" },
MP169: { monthly: 222, dapLabel: "Check ECC" },
MP199: { monthly: 205, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 188, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 170, dapLabel: "Check ECC" },
MP109: { monthly: 170, dapLabel: "Check ECC" },
MP139: { monthly: 155, dapLabel: "Check ECC" },
MP169: { monthly: 145, dapLabel: "Check ECC" },
MP199: { monthly: 130, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Vivo X Fold 5 5G",
aliases: ["vivo", "xfold5"],
storages: [
{
storage: "Default",
rrp: 6999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 5399, dap: 0, totalUpfront: 5399 },
MP139: { devicePrice: 5199, dap: 180, totalUpfront: 5379 },
MP169: { devicePrice: 4999, dap: 360, totalUpfront: 5359 },
MP199: { devicePrice: 4699, dap: 660, totalUpfront: 5359 }
},
zero24: {
MP48: { monthly: 291, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 260, dapLabel: "Check ECC" },
MP109: { monthly: 260, dapLabel: "Check ECC" },
MP139: { monthly: 245, dapLabel: "Check ECC" },
MP169: { monthly: 235, dapLabel: "Check ECC" },
MP199: { monthly: 215, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 194, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 178, dapLabel: "Check ECC" },
MP109: { monthly: 178, dapLabel: "Check ECC" },
MP139: { monthly: 168, dapLabel: "Check ECC" },
MP169: { monthly: 155, dapLabel: "Check ECC" },
MP199: { monthly: 135, dapLabel: "Check ECC" }
}
}
}
}
]
}
]
},
{
brand: "Xiaomi",
models: [
{
model: "Redmi Note 15 Pro 5G",
aliases: ["xiaomi", "redminote15pro"],
storages: [
{
storage: "Default",
rrp: 1699,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 199, dap: 480, totalUpfront: 679 },
MP109: { devicePrice: 199, dap: 480, totalUpfront: 679 },
MP139: { devicePrice: 0, dap: 680, totalUpfront: 680 },
MP169: { devicePrice: 0, dap: 680, totalUpfront: 680 },
MP199: { devicePrice: 0, dap: 680, totalUpfront: 680 }
},
zero24: {
MP48: { monthly: 70, dapLabel: "NA" },
MP69: { monthly: 60, dapLabel: "Check ECC" },
MP89: { monthly: 60, dapLabel: "Check ECC" },
MP99: { monthly: 50, dapLabel: "Check ECC" },
MP109: { monthly: 50, dapLabel: "Check ECC" },
MP139: { monthly: 40, dapLabel: "Check ECC" },
MP169: { monthly: 30, dapLabel: "Check ECC" },
MP199: { monthly: 10, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 47, dapLabel: "NA" },
MP69: { monthly: 40, dapLabel: "Check ECC" },
MP89: { monthly: 40, dapLabel: "Check ECC" },
MP99: { monthly: 35, dapLabel: "Check ECC" },
MP109: { monthly: 35, dapLabel: "Check ECC" },
MP139: { monthly: 25, dapLabel: "Check ECC" },
MP169: { monthly: 20, dapLabel: "Check ECC" },
MP199: { monthly: 0, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Redmi Note 17 5G",
aliases: ["xiaomi", "redminote17"],
storages: [
{
  storage: "6+256GB",
  rrp: 1199,
  promo: "Upfront on MP79 only.",
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: 199, dap: 360, totalUpfront: 559 },
        MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP109: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP139: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
      }
    }
  }
}
]
},
{
model: "Redmi Note 17 Pro 5G",
aliases: ["xiaomi", "redminote17pro"],
storages: [
{
  storage: "6+256GB",
  rrp: 1399,
  regions: {
    ECEM: {
      upfront: {
        MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP79: { devicePrice: 499, dap: 280, totalUpfront: 779 },
        MP89: { devicePrice: 499, dap: 280, totalUpfront: 779 },
        MP99: { devicePrice: 299, dap: 480, totalUpfront: 779 },
        MP109: { devicePrice: 299, dap: 480, totalUpfront: 779 },
        MP139: { devicePrice: 0, dap: 780, totalUpfront: 780 },
        MP169: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
        MP199: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" }
      },
      zero24: {
        MP48: { monthly: 58, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 55, dapLabel: "Check ECC" },
        MP89: { monthly: 55, dapLabel: "Check ECC" },
        MP99: { monthly: 50, dapLabel: "Check ECC" },
        MP109: { monthly: 50, dapLabel: "Check ECC" },
        MP139: { monthly: 40, dapLabel: "Check ECC" },
        MP169: { monthly: 30, dapLabel: "Check ECC" },
        MP199: { monthly: 10, dapLabel: "Check ECC" }
      },
      zero36: {
        MP48: { monthly: 38, dapLabel: "NA" },
        MP69: { monthly: "NA", dapLabel: "Check ECC" },
        MP79: { monthly: 35, dapLabel: "Check ECC" },
        MP89: { monthly: 35, dapLabel: "Check ECC" },
        MP99: { monthly: 30, dapLabel: "Check ECC" },
        MP109: { monthly: 30, dapLabel: "Check ECC" },
        MP139: { monthly: 25, dapLabel: "Check ECC" },
        MP169: { monthly: 20, dapLabel: "Check ECC" },
        MP199: { monthly: 0, dapLabel: "Check ECC" }
      }
    }
  }
}
]
},
{
model: "Xiaomi 15T 5G",
aliases: ["xiaomi", "15t"],
storages: [
{
storage: "Default",
rrp: 2199,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 799, dap: 480, totalUpfront: 1279 },
MP109: { devicePrice: 799, dap: 480, totalUpfront: 1279 },
MP139: { devicePrice: 299, dap: 980, totalUpfront: 1279 },
MP169: { devicePrice: 0, dap: 1280, totalUpfront: 1280 },
MP199: { devicePrice: 0, dap: 1280, totalUpfront: 1280 }
},
zero24: {
MP48: { monthly: 91, dapLabel: "NA" },
MP69: { monthly: 80, dapLabel: "Check ECC" },
MP89: { monthly: 80, dapLabel: "Check ECC" },
MP99: { monthly: 75, dapLabel: "Check ECC" },
MP109: { monthly: 75, dapLabel: "Check ECC" },
MP139: { monthly: 65, dapLabel: "Check ECC" },
MP169: { monthly: 55, dapLabel: "Check ECC" },
MP199: { monthly: 35, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 61, dapLabel: "NA" },
MP69: { monthly: 55, dapLabel: "Check ECC" },
MP89: { monthly: 55, dapLabel: "Check ECC" },
MP99: { monthly: 50, dapLabel: "Check ECC" },
MP109: { monthly: 50, dapLabel: "Check ECC" },
MP139: { monthly: 45, dapLabel: "Check ECC" },
MP169: { monthly: 35, dapLabel: "Check ECC" },
MP199: { monthly: 20, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
model: "Xiaomi 15T Pro 5G",
aliases: ["xiaomi", "15tpro"],
storages: [
{
storage: "Default",
rrp: 2999,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: 1599, dap: 420, totalUpfront: 2019 },
MP109: { devicePrice: 1599, dap: 420, totalUpfront: 2019 },
MP139: { devicePrice: 1099, dap: 920, totalUpfront: 2019 },
MP169: { devicePrice: 599, dap: 1400, totalUpfront: 1999 },
MP199: { devicePrice: 0, dap: 2000, totalUpfront: 2000 }
},
zero24: {
MP48: { monthly: 124, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 95, dapLabel: "Check ECC" },
MP109: { monthly: 95, dapLabel: "Check ECC" },
MP139: { monthly: 85, dapLabel: "Check ECC" },
MP169: { monthly: 70, dapLabel: "Check ECC" },
MP199: { monthly: 55, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 83, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 65, dapLabel: "Check ECC" },
MP109: { monthly: 65, dapLabel: "Check ECC" },
MP139: { monthly: 55, dapLabel: "Check ECC" },
MP169: { monthly: 45, dapLabel: "Check ECC" },
MP199: { monthly: 30, dapLabel: "Check ECC" }
}
}
}
}
]
},
{
        model: "Xiaomi 17T 5G",
        aliases: ["xiaomi", "17t"],
        storages: [
          {
            storage: "Default",
            rrp: 2499,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP109: { devicePrice: 1299, dap: 480, totalUpfront: 1779 },
                  MP139: { devicePrice: 799, dap: 960, totalUpfront: 1759 },
                  MP169: { devicePrice: 399, dap: 1360, totalUpfront: 1759 },
                  MP199: { devicePrice: 0, dap: 1760, totalUpfront: 1760 }
                },
                zero24: {
                  MP48: { monthly: 104, dapLabel: "NA" },
                  MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
                  MP89: { monthly: "NA", dapLabel: "NA" },
                  MP99: { monthly: 85, dapLabel: "Check ECC" },
                  MP109: { monthly: 85, dapLabel: "Check ECC" },
                  MP139: { monthly: 70, dapLabel: "Check ECC" },
                  MP169: { monthly: 55, dapLabel: "Check ECC" },
                  MP199: { monthly: 40, dapLabel: "Check ECC" }
                },
                zero36: {
                  MP48: { monthly: 69, dapLabel: "NA" },
                  MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
                  MP89: { monthly: "NA", dapLabel: "NA" },
                  MP99: { monthly: 55, dapLabel: "Check ECC" },
                  MP109: { monthly: 55, dapLabel: "Check ECC" },
                  MP139: { monthly: 45, dapLabel: "Check ECC" },
                  MP169: { monthly: 35, dapLabel: "Check ECC" },
                  MP199: { monthly: 20, dapLabel: "Check ECC" }
                }
              }
            }
          }
        ]
      },
      {
        model: "Xiaomi 17T Pro 5G",
        aliases: ["xiaomi", "17tpro"],
        storages: [
          {
            storage: "Default",
            rrp: 3199,
            regions: {
              ECEM: {
                upfront: {
                  MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
                  MP109: { devicePrice: 1899, dap: 400, totalUpfront: 2299 },
                  MP139: { devicePrice: 1599, dap: 700, totalUpfront: 2299 },
                  MP169: { devicePrice: 1299, dap: 1000, totalUpfront: 2299 },
                  MP199: { devicePrice: 899, dap: 1400, totalUpfront: 2299 }
                },
                zero24: {
                  MP48: { monthly: 133, dapLabel: "NA" },
                  MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
                  MP89: { monthly: "NA", dapLabel: "NA" },
                  MP99: { monthly: 110, dapLabel: "Check ECC" },
                  MP109: { monthly: 110, dapLabel: "Check ECC" },
                  MP139: { monthly: 100, dapLabel: "Check ECC" },
                  MP169: { monthly: 85, dapLabel: "Check ECC" },
                  MP199: { monthly: 65, dapLabel: "Check ECC" }
                },
                zero36: {
                  MP48: { monthly: 88, dapLabel: "NA" },
                  MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
                  MP89: { monthly: "NA", dapLabel: "NA" },
                  MP99: { monthly: 75, dapLabel: "Check ECC" },
                  MP109: { monthly: 75, dapLabel: "Check ECC" },
                  MP139: { monthly: 65, dapLabel: "Check ECC" },
                  MP169: { monthly: 50, dapLabel: "Check ECC" },
                  MP199: { monthly: 40, dapLabel: "Check ECC" }
                }
              }
            }
          }
        ]
      },
      
      
      {
        model: "Xiaomi 17 Ultra 5G",
        aliases: ["xiaomi", "17ultra"],
storages: [
{
storage: "Default",
rrp: 5499,
regions: {
ECEM: {
upfront: {
MP69: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP79: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP89: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP99: { devicePrice: "NA", dap: "NA", totalUpfront: "NA" },
MP109: { devicePrice: 4199, dap: 120, totalUpfront: 4319 },
MP139: { devicePrice: 3999, dap: 320, totalUpfront: 4319 },
MP169: { devicePrice: 3699, dap: 620, totalUpfront: 4319 },
MP199: { devicePrice: 3499, dap: 820, totalUpfront: 4319 }
},
zero24: {
MP48: { monthly: 229, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 200, dapLabel: "Check ECC" },
MP109: { monthly: 200, dapLabel: "Check ECC" },
MP139: { monthly: 190, dapLabel: "Check ECC" },
MP169: { monthly: 175, dapLabel: "Check ECC" },
MP199: { monthly: 155, dapLabel: "Check ECC" }
},
zero36: {
MP48: { monthly: 152, dapLabel: "NA" },
MP69: { monthly: "NA", dapLabel: "NA" },
MP79: { monthly: "NA", dapLabel: "Check ECC" },
MP89: { monthly: "NA", dapLabel: "NA" },
MP99: { monthly: 135, dapLabel: "Check ECC" },
MP109: { monthly: 135, dapLabel: "Check ECC" },
MP139: { monthly: 125, dapLabel: "Check ECC" },
MP169: { monthly: 115, dapLabel: "Check ECC" },
MP199: { monthly: 95, dapLabel: "Check ECC" }
}
}
}
}
      ]
    }
  ]
},

];

