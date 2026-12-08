export interface RateCardSku {
  sku: string;
  name: string;
  spec: string;
  unitPriceRm: number;
  unit: "pcs" | "rolls";
  keywords: string[];
  dimensionToken?: string;
}

export interface PresetEnquiry {
  id: string;
  label: string;
  rawText: string;
  sourceChannel: string;
  campaignTag: string;
}

export type LineItemStatus = "MATCHED" | "EXCEPTION";

export interface MatchedLineItem {
  id: string;
  status: "MATCHED";
  sku: string;
  name: string;
  spec: string;
  quantity: number;
  unit: "pcs" | "rolls";
  unitPriceRm: number;
  lineTotalRm: number;
  rawSnippet: string;
}

export interface ExceptionLineItem {
  id: string;
  status: "EXCEPTION";
  requestedItem: string;
  quantity: number | null;
  unitPriceRm: null;
  lineTotalRm: null;
  exceptionReason: string;
  rawSnippet: string;
}

export type QuoteLineItem = MatchedLineItem | ExceptionLineItem;

export type FulfillmentType = "Delivery" | "Self-Pickup" | "Unspecified";
export type OverallQuoteStatus = "READY_TO_SEND" | "PARTIAL_NEEDS_REVIEW";

export interface QuotePipelineResult {
  enquiryId: string;
  timestamp: string;
  sourceChannel: string;
  campaignTag: string;
  rawText: string;
  fulfillmentType: FulfillmentType;
  location: string;
  deadline: string;
  items: QuoteLineItem[];
  matchedCount: number;
  exceptionCount: number;
  subtotalRm: number;
  overallStatus: OverallQuoteStatus;
  whatsappDraft: string;
}

export interface PipelineOptions {
  sequence?: number;
  timestamp?: string;
}

export const SAMPLE_RATE_CARD: RateCardSku[] = [
  {
    sku: "CTN-DW-403025",
    name: "Double-Wall Corrugated Carton",
    spec: "40x30x25cm",
    unitPriceRm: 4.8,
    unit: "pcs",
    dimensionToken: "40x30x25",
    keywords: [
      "ctn-dw-403025",
      "double-wall",
      "double wall",
      "dw carton",
      "40x30x25",
      "40x30x25cm",
    ],
  },
  {
    sku: "CTN-SW-302020",
    name: "Single-Wall Standard Carton",
    spec: "30x20x20cm",
    unitPriceRm: 2.4,
    unit: "pcs",
    dimensionToken: "30x20x20",
    keywords: [
      "ctn-sw-302020",
      "single-wall",
      "single wall",
      "sw carton",
      "30x20x20",
      "30x20x20cm",
    ],
  },
  {
    sku: "BBL-100M-CLR",
    name: "Industrial Bubble Wrap Roll",
    spec: "1m x 100m",
    unitPriceRm: 38.0,
    unit: "rolls",
    keywords: ["bbl-100m-clr", "bubble wrap", "bubblewrap", "bubble roll"],
  },
  {
    sku: "STR-BLK-500M",
    name: "Stretch Film Pallet Wrap",
    spec: "500mm x 2.2kg",
    unitPriceRm: 24.5,
    unit: "rolls",
    keywords: ["str-blk-500m", "stretch film", "pallet wrap", "shrink wrap"],
  },
  {
    sku: "TPE-OPP-48MM",
    name: "Heavy-Duty OPP Packaging Tape",
    spec: "48mm x 90y",
    unitPriceRm: 3.2,
    unit: "rolls",
    keywords: ["tpe-opp-48mm", "opp packaging tape", "opp tape", "packaging tape", "packing tape"],
  },
];

export const PRESET_ENQUIRIES: PresetEnquiry[] = [
  {
    id: "preset-1",
    label: "1. Google Ad Lead + Custom Print Exception",
    rawText:
      "Hi saw ur ad on google, need quote for 250x double-wall cartons 40x30x25cm + 100 rolls bubble wrap, deliver to Shah Alam before Friday. Also need 1-color logo print on carton.",
    sourceChannel: "WhatsApp (Google Ads Click)",
    campaignTag: "Search_MY_CartonBoxes_ShahAlam",
  },
  {
    id: "preset-2",
    label: "2. Clean Multi-SKU Warehouse Restock",
    rawText:
      "Urgent restock: 400 pcs single-wall carton 30x20x20cm, 30 rolls stretch film, and 120 rolls OPP packaging tape. Deliver to Puchong by tomorrow 4pm.",
    sourceChannel: "Website Quote Form (Google Ads)",
    campaignTag: "Search_MY_PackagingWholesale_KV",
  },
  {
    id: "preset-3",
    label: "3. Unlisted Custom Size Spec",
    rawText:
      "Hi can quote 500x custom die-cut mailer box 65x50x45cm + 50 rolls bubble wrap? Self pickup Subang Jaya this Thursday.",
    sourceChannel: "WhatsApp (Google Ads Click)",
    campaignTag: "Search_MY_CustomBoxes_Selangor",
  },
];

const MALAYSIAN_LOCATIONS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\bshah\s+alam\b/i, label: "Shah Alam" },
  { pattern: /\bsubang\s+jaya\b/i, label: "Subang Jaya" },
  { pattern: /\bpetaling\s+jaya\b/i, label: "Petaling Jaya" },
  { pattern: /\bpuchong\b/i, label: "Puchong" },
  { pattern: /\bklang\s+valley\b/i, label: "Klang Valley" },
  { pattern: /\bklang\b/i, label: "Klang" },
  { pattern: /\bkuala\s+lumpur\b/i, label: "Kuala Lumpur" },
  { pattern: /\bkl\b/i, label: "KL" },
  { pattern: /\bpj\b/i, label: "Petaling Jaya" },
  { pattern: /\busj\b/i, label: "Subang Jaya (USJ)" },
  { pattern: /\bkota\s+kemuning\b/i, label: "Kota Kemuning" },
  { pattern: /\bdamansara\b/i, label: "Damansara" },
  { pattern: /\bbangi\b/i, label: "Bangi" },
  { pattern: /\bkajang\b/i, label: "Kajang" },
  { pattern: /\bcheras\b/i, label: "Cheras" },
  { pattern: /\bampang\b/i, label: "Ampang" },
  { pattern: /\bcyberjaya\b/i, label: "Cyberjaya" },
  { pattern: /\bputrajaya\b/i, label: "Putrajaya" },
  { pattern: /\bseri\s+kembangan\b/i, label: "Seri Kembangan" },
  { pattern: /\brawang\b/i, label: "Rawang" },
  { pattern: /\bselangor\b/i, label: "Selangor" },
  { pattern: /\bpenang\b/i, label: "Penang" },
  { pattern: /\bjohor\s+bahru\b|\bjb\b/i, label: "Johor Bahru" },
  { pattern: /\bipoh\b/i, label: "Ipoh" },
  { pattern: /\bmelaka\b/i, label: "Melaka" },
  { pattern: /\bseremban\b/i, label: "Seremban" },
];

const CUSTOM_PRINT_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /\b(?:\d+\s*-?\s*colou?r\s+)?logo\s+print(?:ing)?\b/i,
    reason:
      "Custom logo printing requires artwork inspection, print plate setup fee, and MOQ verification — held for human review instead of guessing a rate.",
  },
  {
    pattern: /\bcustom\s+print(?:ing)?\b|\bprint(?:ing)?\s+on\s+(?:carton|box)\b/i,
    reason:
      "Custom print specification is not in the standard SKU rate card — requires artwork & ink-color confirmation by sales.",
  },
  {
    pattern: /\b(?:emboss|hot\s*stamp|uv\s*print|offset\s*print)\b/i,
    reason:
      "Specialty finishing process is excluded from instant rate-card pricing — held for custom production quote.",
  },
];

const CUSTOM_SPEC_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /\bdie[\s-]*cut\b|\bmailer\s+box\b/i,
    reason:
      "Unlisted die-cut / custom tooling box format is not in the standard Master Rate Card — requires die-block & board-grade quoting.",
  },
  {
    pattern: /\bcustom(?:ised|ized)?\s+(?:size|spec|dimension|box|carton)\b/i,
    reason:
      "Custom dimensions/specifications are not listed in the Master Rate Card — held for human engineering & pricing review.",
  },
];

const STANDARD_DIMENSIONS = new Set(
  SAMPLE_RATE_CARD.map((item) => item.dimensionToken).filter(
    (d): d is string => Boolean(d)
  )
);

export function formatRm(amount: number): string {
  return `RM ${amount.toLocaleString("en-MY", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function deterministicCode(seedText: string, sequence = 1): string {
  let hash = 2166136261 ^ sequence;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = 1000 + (Math.abs(hash) % 9000);
  return `OVA-Q-${num}`;
}

function formatDefaultTimestamp(sequence = 1): string {
  const baseMinutes = (10 * 60 + 14 + (sequence - 1) * 3) % (24 * 60);
  const hours24 = Math.floor(baseMinutes / 60);
  const mins = String(baseMinutes % 60).padStart(2, "0");
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${mins} ${period} MYT`;
}

function extractFulfillmentType(text: string): FulfillmentType {
  if (
    /\b(?:self[\s-]*pickup|self[\s-]*collect|pick\s*up|collect\s+at)\b/i.test(
      text
    )
  ) {
    return "Self-Pickup";
  }
  if (
    /\b(?:deliver(?:y|ed|ing)?|send\s+to|ship\s+to|lorry|courier)\b/i.test(text)
  ) {
    return "Delivery";
  }
  return "Unspecified";
}

function extractLocation(text: string): string {
  for (const loc of MALAYSIAN_LOCATIONS) {
    if (loc.pattern.test(text)) {
      return loc.label;
    }
  }
  return "Not Specified";
}

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function extractDeadline(text: string): string {
  const patterns: RegExp[] = [
    /\b(before\s+(?:today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?:\s+\d{1,2}(?::\d{2})?\s*(?:am|pm))?)\b/i,
    /\b(by\s+(?:today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?:\s+\d{1,2}(?::\d{2})?\s*(?:am|pm))?)\b/i,
    /\b(this\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|friday|weekend))\b/i,
    /\b(next\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|week))\b/i,
    /\b((?:today|tomorrow)\s+(?:morning|afternoon|evening|\d{1,2}(?::\d{2})?\s*(?:am|pm)))\b/i,
    /\b(before\s+\d{1,2}(?::\d{2})?\s*(?:am|pm)|by\s+\d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i,
    /\b(today|tomorrow)\b/i,
    /\b(urgent|asap|immediately)\b/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) {
      return capitalizeFirst(match[1].trim());
    }
  }
  return "Standard Lead Time";
}

function splitIntoClauses(rawText: string): string[] {
  const normalized = rawText.replace(/\r\n/g, "\n");
  const primaryChunks = normalized
    .split(/[\n;+.?]+|,\s*(?=(?:\d+|also|and\s+\d+|plus\s+\d+|custom|logo|self|deliver))/i)
    .flatMap((chunk) => chunk.split(/\s+and\s+(?=\d+|\w+\s+print|custom)/i))
    .flatMap((chunk) => {
      // Split inline fulfillment phrases like "... bubble wrap, deliver to Shah Alam"
      return chunk.split(/,(?=\s*(?:deliver|self[\s-]*pickup|pick\s*up))/i);
    });

  return primaryChunks
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function stripSpecTokensForQty(segment: string): string {
  return segment
    .replace(/\b\d+\s*[x×]\s*\d+\s*[x×]\s*\d+\s*(?:cm|mm|m)?\b/gi, " ")
    .replace(/\b\d+(?:\.\d+)?\s*[x×]\s*\d+(?:\.\d+)?\s*(?:cm|mm|m|y|kg)\b/gi, " ")
    .replace(/\b\d+(?:\.\d+)?\s*(?:cm|mm|kg|m|y|am|pm)\b/gi, " ")
    .replace(/\b\d+\s*-?\s*colou?r\b/gi, " ");
}

function extractQuantity(segment: string): number | null {
  const cleaned = stripSpecTokensForQty(segment);
  const qtyWithUnit = cleaned.match(
    /\b(\d{1,6}(?:,\d{3})*)\s*(?:x|×|pcs?|pieces?|rolls?|units?|ctns?|cartons?|boxes?|pallets?|sets?|packs?|bags?|bottles?|jars?|drums?)\b/i
  );
  if (qtyWithUnit?.[1]) {
    const parsed = Number.parseInt(qtyWithUnit[1].replace(/,/g, ""), 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }

  const leadingQty = cleaned.match(
    /(?:^|[:\-]\s*|\bfor\s+|\bquote\s+|\bneed\s+|\bwant\s+|\border\s+)(\d{1,6}(?:,\d{3})*)\b/i
  );
  if (leadingQty?.[1]) {
    const parsed = Number.parseInt(leadingQty[1].replace(/,/g, ""), 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }

  return null;
}

function cleanRequestedLabel(segment: string): string {
  return segment
    .replace(
      /^(?:(?:hi|hello)\s*,?\s*)?(?:saw\s+ur\s+ad\s+on\s+google\s*,?\s*)?(?:can\s+quote\s+|need\s+quote\s+for\s+|quote\s+for\s+|urgent\s+restock\s*:\s*|also\s+need\s+|also\s+|plus\s+|need\s+)?/i,
      ""
    )
    .replace(/\s+(?:deliver\s+to|self[\s-]*pickup).*$/i, "")
    .trim();
}

function detectUnlistedDimension(segment: string): string | null {
  const match = segment.match(/\b(\d{1,4}\s*[x×]\s*\d{1,4}\s*[x×]\s*\d{1,4})\b/i);
  if (!match?.[1]) return null;
  const normalizedDim = match[1].toLowerCase().replace(/\s+/g, "").replace(/×/g, "x");
  if (!STANDARD_DIMENSIONS.has(normalizedDim)) {
    return normalizedDim;
  }
  return null;
}

function matchRateCardSku(segment: string): RateCardSku | null {
  const lower = segment.toLowerCase();

  for (const sku of SAMPLE_RATE_CARD) {
    if (sku.keywords.some((kw) => lower.includes(kw))) {
      return sku;
    }
  }

  // Fallback generic carton/tape/wrap matching only when not custom
  if (/\bcarton(?:s)?\b/i.test(lower)) {
    if (/\bsingle\b/i.test(lower)) return SAMPLE_RATE_CARD[1];
    if (/\bdouble\b/i.test(lower)) return SAMPLE_RATE_CARD[0];
  }

  return null;
}

function isConversationalOrLogisticsOnly(segment: string): boolean {
  const lower = segment.toLowerCase();
  const hasAnyOrderSignals =
    extractQuantity(segment) !== null ||
    SAMPLE_RATE_CARD.some((s) => s.keywords.some((kw) => lower.includes(kw))) ||
    CUSTOM_PRINT_PATTERNS.some((p) => p.pattern.test(segment)) ||
    CUSTOM_SPEC_PATTERNS.some((p) => p.pattern.test(segment)) ||
    /\b(?:box|carton|wrap|tape|film|pallet|bag|mailer|sticker|label|print)\b/i.test(
      lower
    );

  if (!hasAnyOrderSignals) return true;

  // Pure logistics clause without product words
  const isLogistics =
    /^(?:deliver|delivery|self[\s-]*pickup|self[\s-]*collect|pick\s*up|send\s+to|ship\s+to)\b/i.test(
      lower
    ) &&
    !/\b(?:carton|box|bubble|stretch|tape|film|print|logo|die[\s-]*cut)\b/i.test(
      lower
    );

  return isLogistics;
}

function createExceptionItem(params: {
  id: string;
  requestedItem: string;
  quantity: number | null;
  exceptionReason: string;
  rawSnippet: string;
}): ExceptionLineItem {
  return {
    id: params.id,
    status: "EXCEPTION",
    requestedItem: params.requestedItem,
    quantity: params.quantity,
    unitPriceRm: null,
    lineTotalRm: null,
    exceptionReason: params.exceptionReason,
    rawSnippet: params.rawSnippet,
  };
}

function buildFallbackSnippet(rawText: string): string {
  const trimmed = rawText.trim();
  if (!trimmed) return "Unmatched / Empty Enquiry";
  const cleaned = cleanRequestedLabel(trimmed).replace(/\s+/g, " ").trim();
  const candidate = cleaned.length >= 3 ? cleaned : trimmed.replace(/\s+/g, " ");
  if (candidate.length <= 90) return candidate;
  return `${candidate.slice(0, 87).trimEnd()}...`;
}

function parseLineItems(rawText: string): QuoteLineItem[] {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return [
      createExceptionItem({
        id: "item-fallback-empty",
        requestedItem: "Unmatched / Empty Enquiry",
        quantity: null,
        exceptionReason:
          "No item specification or quantity was provided — held for human follow-up rather than guessing a quote.",
        rawSnippet: "",
      }),
    ];
  }

  const clauses = splitIntoClauses(trimmed);
  const items: QuoteLineItem[] = [];

  clauses.forEach((clause, idx) => {
    if (isConversationalOrLogisticsOnly(clause)) return;

    // Strip trailing logistics clause if joined in the same phrase
    const itemPhrase = clause
      .replace(
        /\s*(?:,\s*)?(?:deliver(?:y)?\s+to|self[\s-]*pickup|pick\s*up)\b.*$/i,
        ""
      )
      .trim();

    if (!itemPhrase || isConversationalOrLogisticsOnly(itemPhrase)) return;

    const qty = extractQuantity(itemPhrase);
    const cleanedLabel = cleanRequestedLabel(itemPhrase) || itemPhrase;

    // 1. Check custom print / artwork requests first
    for (const rule of CUSTOM_PRINT_PATTERNS) {
      if (rule.pattern.test(itemPhrase)) {
        items.push(
          createExceptionItem({
            id: `item-${idx}-exc`,
            requestedItem: cleanedLabel,
            quantity: qty,
            exceptionReason: rule.reason,
            rawSnippet: itemPhrase,
          })
        );
        return;
      }
    }

    // 2. Check custom size / die-cut / unlisted dimensions before standard SKU matching
    const unlistedDim = detectUnlistedDimension(itemPhrase);
    for (const rule of CUSTOM_SPEC_PATTERNS) {
      if (rule.pattern.test(itemPhrase)) {
        items.push(
          createExceptionItem({
            id: `item-${idx}-exc`,
            requestedItem: cleanedLabel,
            quantity: qty,
            exceptionReason: unlistedDim
              ? `Unlisted custom dimension (${unlistedDim}cm) & custom spec not in Master Rate Card — held for human pricing rather than guessing a rate.`
              : rule.reason,
            rawSnippet: itemPhrase,
          })
        );
        return;
      }
    }

    if (unlistedDim) {
      items.push(
        createExceptionItem({
          id: `item-${idx}-exc`,
          requestedItem: cleanedLabel,
          quantity: qty,
          exceptionReason: `Dimension ${unlistedDim}cm does not match any standard SKU in Master Rate Card — held for human review.`,
          rawSnippet: itemPhrase,
        })
      );
      return;
    }

    // 3. Match against Master Rate Card SKUs
    const matchedSku = matchRateCardSku(itemPhrase);
    if (matchedSku) {
      if (qty === null) {
        items.push(
          createExceptionItem({
            id: `item-${idx}-exc`,
            requestedItem: `${matchedSku.name} (${matchedSku.spec})`,
            quantity: null,
            exceptionReason:
              "Matched SKU in rate card, but order quantity was missing or ambiguous — held for quantity confirmation.",
            rawSnippet: itemPhrase,
          })
        );
        return;
      }

      const lineTotalRm = Number((qty * matchedSku.unitPriceRm).toFixed(2));
      items.push({
        id: `item-${idx}-match`,
        status: "MATCHED",
        sku: matchedSku.sku,
        name: matchedSku.name,
        spec: matchedSku.spec,
        quantity: qty,
        unit: matchedSku.unit,
        unitPriceRm: matchedSku.unitPriceRm,
        lineTotalRm,
        rawSnippet: itemPhrase,
      });
      return;
    }

    // 4. Catch any other unmatched item with a quantity or product keyword
    if (
      qty !== null ||
      /\b(?:box|carton|wrap|tape|film|pallet|bag|mailer|sticker|label|custom)\b/i.test(
        itemPhrase
      )
    ) {
      items.push(
        createExceptionItem({
          id: `item-${idx}-exc`,
          requestedItem: cleanedLabel,
          quantity: qty,
          exceptionReason:
            "This item is not in the sample packaging rate card — held for manual rate-card or custom pricing review rather than guessing.",
          rawSnippet: itemPhrase,
        })
      );
    }
  });

  // 5. Fallback for vague, conversational, or off-catalog enquiries with zero parsed line items
  if (items.length === 0) {
    const fallbackQty = extractQuantity(trimmed);
    const snippet = buildFallbackSnippet(trimmed);
    items.push(
      createExceptionItem({
        id: "item-fallback-unmatched",
        requestedItem: snippet || "Unmatched / Custom Enquiry Spec",
        quantity: fallbackQty,
        exceptionReason:
          "No items matched the sample packaging rate card (or item specs/quantities were ambiguous) — held for manual rate-card or custom pricing check rather than guessing.",
        rawSnippet: trimmed,
      })
    );
  }

  return items;
}

function buildWhatsappDraft(params: {
  enquiryId: string;
  items: QuoteLineItem[];
  subtotalRm: number;
  fulfillmentType: FulfillmentType;
  location: string;
  deadline: string;
}): string {
  const { enquiryId, items, subtotalRm, fulfillmentType, location, deadline } =
    params;
  const matched = items.filter(
    (item): item is MatchedLineItem => item.status === "MATCHED"
  );
  const exceptions = items.filter(
    (item): item is ExceptionLineItem => item.status === "EXCEPTION"
  );

  const locationPart =
    location !== "Not Specified" ? ` (${location})` : "";

  // Polite acknowledgment & holding note when zero standard SKUs matched (avoid RM 0.00 quote)
  if (matched.length === 0) {
    const lines: string[] = [
      `Hi! Thanks for reaching out. We have received your enquiry (Ref: ${enquiryId}) and our team is reviewing it now.`,
      "",
      "Details Noted:",
    ];

    exceptions.forEach((exc) => {
      const qtyLabel =
        exc.quantity !== null
          ? ` (Qty noted: ${exc.quantity.toLocaleString("en-MY")})`
          : "";
      lines.push(`- ${exc.requestedItem}${qtyLabel}`);
    });

    lines.push("");
    lines.push("Fulfillment & Timeline:");
    lines.push(`- Mode: ${fulfillmentType}${locationPart}`);
    lines.push(`- Target Timeline: ${deadline}`);
    lines.push("");
    lines.push(
      "Because these items are outside our standard packaging rate card or require custom specifications, we are checking pricing against our rate sheet and custom production options and will send your confirmed quote shortly."
    );

    return lines.join("\n");
  }

  const lines: string[] = [
    `Hi! Thanks for reaching out. Here is your draft quotation (Ref: ${enquiryId}):`,
    "",
    "Standard Rate-Card Items:",
  ];

  matched.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.name} (${item.spec}, SKU: ${item.sku})`
    );
    lines.push(
      `   ${item.quantity.toLocaleString("en-MY")} ${item.unit} x ${formatRm(item.unitPriceRm)} = ${formatRm(item.lineTotalRm)}`
    );
  });

  lines.push("");
  lines.push(`Auto-Priced Subtotal: ${formatRm(subtotalRm)}`);
  lines.push("");
  lines.push("Fulfillment & Timeline:");
  lines.push(`- Mode: ${fulfillmentType}${locationPart}`);
  lines.push(`- Target Timeline: ${deadline}`);

  if (exceptions.length > 0) {
    lines.push("");
    lines.push("Pending Confirmation (Custom / Unlisted):");
    exceptions.forEach((exc) => {
      lines.push(
        `- ${exc.requestedItem} (awaiting confirmation on specs and pricing)`
      );
    });
    lines.push("");
    lines.push(
      "Our team will confirm the custom item rate shortly before issuing your final invoice."
    );
  } else {
    lines.push("");
    lines.push(
      "Please reply CONFIRM to lock stock and proceed with your invoice and delivery schedule."
    );
  }

  return lines.join("\n");
}

export function runQuotePipeline(
  rawText: string,
  sourceChannel: string,
  campaignTag: string,
  options?: PipelineOptions
): QuotePipelineResult {
  const sequence = options?.sequence ?? 1;
  const trimmedText = rawText.trim();
  const enquiryId = deterministicCode(`${trimmedText}::${campaignTag}`, sequence);
  const timestamp = options?.timestamp ?? formatDefaultTimestamp(sequence);

  const fulfillmentType = extractFulfillmentType(trimmedText);
  const location = extractLocation(trimmedText);
  const deadline = extractDeadline(trimmedText);
  const items = parseLineItems(trimmedText);

  const matchedItems = items.filter(
    (item): item is MatchedLineItem => item.status === "MATCHED"
  );
  const exceptionItems = items.filter(
    (item): item is ExceptionLineItem => item.status === "EXCEPTION"
  );

  const subtotalRm = Number(
    matchedItems.reduce((sum, item) => sum + item.lineTotalRm, 0).toFixed(2)
  );

  const overallStatus: OverallQuoteStatus =
    exceptionItems.length === 0 && matchedItems.length > 0
      ? "READY_TO_SEND"
      : "PARTIAL_NEEDS_REVIEW";

  const whatsappDraft = buildWhatsappDraft({
    enquiryId,
    items,
    subtotalRm,
    fulfillmentType,
    location,
    deadline,
  });

  return {
    enquiryId,
    timestamp,
    sourceChannel: sourceChannel.trim() || "WhatsApp (Google Ads Click)",
    campaignTag: campaignTag.trim() || "Search_MY_General",
    rawText: trimmedText,
    fulfillmentType,
    location,
    deadline,
    items,
    matchedCount: matchedItems.length,
    exceptionCount: exceptionItems.length,
    subtotalRm,
    overallStatus,
    whatsappDraft,
  };
}
