"use client";

import { useEffect, useState } from "react";
import {
  PRESET_ENQUIRIES,
  SAMPLE_RATE_CARD,
  formatRm,
  runQuotePipeline,
  type PresetEnquiry,
  type QuotePipelineResult,
} from "@/lib/quotePipeline";

const INITIAL_PRESET = PRESET_ENQUIRIES[0];
const INITIAL_RESULT = runQuotePipeline(
  INITIAL_PRESET.rawText,
  INITIAL_PRESET.sourceChannel,
  INITIAL_PRESET.campaignTag,
  { sequence: 1 }
);

function formatMytTimestamp(): string {
  try {
    const formatted = new Intl.DateTimeFormat("en-MY", {
      timeZone: "Asia/Kuala_Lumpur",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
    return `${formatted.toUpperCase()} MYT`;
  } catch {
    return "10:15 AM MYT";
  }
}

export default function Home() {
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(
    INITIAL_PRESET.id
  );
  const [rawText, setRawText] = useState<string>(INITIAL_PRESET.rawText);
  const [sourceChannel, setSourceChannel] = useState<string>(
    INITIAL_PRESET.sourceChannel
  );
  const [campaignTag, setCampaignTag] = useState<string>(
    INITIAL_PRESET.campaignTag
  );
  const [runSequence, setRunSequence] = useState<number>(1);
  const [result, setResult] = useState<QuotePipelineResult>(INITIAL_RESULT);
  const [quoteLog, setQuoteLog] = useState<QuotePipelineResult[]>([
    INITIAL_RESULT,
  ]);
  const [copied, setCopied] = useState<boolean>(false);
  const [rateCardOpen, setRateCardOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!rateCardOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setRateCardOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [rateCardOpen]);

  const matchedSkuSet = new Set(
    result.items
      .filter((item) => item.status === "MATCHED")
      .map((item) => item.sku)
  );

  function executePipeline(
    nextText: string,
    nextSource: string,
    nextCampaign: string
  ) {
    const nextSeq = runSequence + 1;
    const nextResult = runQuotePipeline(nextText, nextSource, nextCampaign, {
      sequence: nextSeq,
      timestamp: formatMytTimestamp(),
    });
    setRunSequence(nextSeq);
    setResult(nextResult);
    setQuoteLog((prev) => [nextResult, ...prev]);
    setCopied(false);
  }

  function handleSelectPreset(preset: PresetEnquiry) {
    setSelectedPresetId(preset.id);
    setRawText(preset.rawText);
    setSourceChannel(preset.sourceChannel);
    setCampaignTag(preset.campaignTag);
    executePipeline(preset.rawText, preset.sourceChannel, preset.campaignTag);
  }

  function handleExtractSubmit(e: React.FormEvent) {
    e.preventDefault();
    executePipeline(rawText, sourceChannel, campaignTag);
  }

  async function handleCopyDraft() {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(result.whatsappDraft);
      } else {
        const el = document.createElement("textarea");
        el.value = result.whatsappDraft;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const isAutoMatched = result.overallStatus === "READY_TO_SEND";

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100">
      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Clean Executive Header */}
        <header className="flex flex-col gap-5 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Post-Enquiry Revenue Acceleration Demo • Built for Online Ventures
              Asia
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Google Ads Lead-to-Quote Fast-Track
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400">
              Reads incoming enquiries, prices standard items from a rate sheet,
              flags custom items for human check, and drafts a reply.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-slate-800 bg-slate-950/70 px-5 py-3.5">
            <span className="font-mono text-sm sm:text-base font-semibold text-emerald-400">
              Manual quoting: hours → Draft: &lt;15 sec
            </span>
          </div>
        </header>

        {/* Top Bar: Scenario Selectors & Rate Card Toggle */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {PRESET_ENQUIRIES.map((preset) => {
              const isActive = selectedPresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-200"
                      : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setRateCardOpen(true)}
            className="cursor-pointer self-start lg:self-auto shrink-0 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
          >
            View Rate Card ({SAMPLE_RATE_CARD.length} SKUs)
          </button>
        </div>

        {/* 3-Column Workspace */}
        <main className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
          {/* Column 1: Incoming Enquiry */}
          <section className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 space-y-5">
            <h2 className="text-base font-semibold text-white">
              Incoming Enquiry
            </h2>

            <form onSubmit={handleExtractSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="source-channel"
                  className="block text-xs font-medium text-slate-400"
                >
                  Source Channel
                </label>
                <select
                  id="source-channel"
                  value={sourceChannel}
                  onChange={(e) => {
                    setSourceChannel(e.target.value);
                    setSelectedPresetId(null);
                  }}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-medium text-slate-200 focus:border-emerald-500/60 focus:outline-none cursor-pointer"
                >
                  <option value="WhatsApp (Google Ads Click)">
                    WhatsApp (Google Ads Click)
                  </option>
                  <option value="Website Quote Form (Google Ads)">
                    Website Quote Form (Google Ads)
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="campaign-tag"
                  className="block text-xs font-medium text-slate-400"
                >
                  Campaign Tag
                </label>
                <input
                  id="campaign-tag"
                  type="text"
                  value={campaignTag}
                  onChange={(e) => {
                    setCampaignTag(e.target.value);
                    setSelectedPresetId(null);
                  }}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 font-mono text-xs text-sky-300 focus:border-emerald-500/60 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="raw-enquiry-input"
                  className="block text-xs font-medium text-slate-400"
                >
                  Enquiry Message
                </label>
                <textarea
                  id="raw-enquiry-input"
                  rows={6}
                  value={rawText}
                  onChange={(e) => {
                    setRawText(e.target.value);
                    setSelectedPresetId(null);
                  }}
                  placeholder="Paste a WhatsApp or website quote enquiry..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/60 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                Extract &amp; Price Enquiry
              </button>
            </form>
          </section>

          {/* Column 2: Structured Parsing & Checks */}
          <section className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-white">
                Quote Breakdown
              </h2>

              {isAutoMatched ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Auto-Matched
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/45 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300 shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Needs Review
                </span>
              )}
            </div>

            {/* 3-Item Summary */}
            <dl className="grid grid-cols-3 gap-4 border-y border-slate-800/80 py-3.5">
              <div>
                <dt className="text-[11px] font-medium text-slate-400">
                  Fulfillment
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-slate-100">
                  {result.fulfillmentType}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-slate-400">
                  Location
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-slate-100">
                  {result.location}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-slate-400">
                  Deadline
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-slate-100">
                  {result.deadline}
                </dd>
              </div>
            </dl>

            {/* Guardrail Note when exceptions or unmatched items exist */}
            {!isAutoMatched && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                <span className="font-semibold text-amber-100">
                  Price Guardrail Active:
                </span>{" "}
                {result.matchedCount === 0
                  ? "No standard rate-card SKUs matched. Custom or non-rate-card items are held for human confirmation instead of guessing a price."
                  : "Custom or unlisted items are held for human confirmation instead of guessing a price. Only verified rate-card SKUs are included below."}
              </div>
            )}

            {/* Itemized Validation Rows */}
            <div className="divide-y divide-slate-800/80">
              {result.items.map((item) =>
                item.status === "MATCHED" ? (
                  <div
                    key={item.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                          MATCHED
                        </span>
                        <span className="font-mono text-xs text-sky-300">
                          {item.sku}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-slate-100">
                        {item.name}{" "}
                        <span className="text-xs font-normal text-slate-400">
                          ({item.spec})
                        </span>
                      </div>
                      <div className="font-mono text-xs text-slate-400">
                        {item.quantity.toLocaleString("en-MY")} {item.unit} ×{" "}
                        {formatRm(item.unitPriceRm)}
                      </div>
                    </div>
                    <div className="shrink-0 text-right font-mono text-sm font-semibold text-emerald-300">
                      {formatRm(item.lineTotalRm)}
                    </div>
                  </div>
                ) : (
                  <div
                    key={item.id}
                    className="py-3.5 first:pt-0 last:pb-0 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                        EXCEPTION — Human Review
                      </span>
                      <span className="font-mono text-xs text-amber-200/80">
                        {item.quantity !== null
                          ? `Qty: ${item.quantity.toLocaleString("en-MY")}`
                          : "Qty: Unspecified"}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-amber-100">
                      {item.requestedItem}
                    </div>
                    <p className="text-xs leading-relaxed text-amber-200/75">
                      {item.exceptionReason}
                    </p>
                  </div>
                )
              )}
            </div>

            {/* Auto-Priced Subtotal */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
              <div>
                <div className="text-xs font-medium text-slate-300">
                  Auto-Priced Subtotal (RM)
                </div>
                {result.matchedCount === 0 ? (
                  <div className="mt-0.5 text-[11px] text-amber-300/80">
                    Pending manual pricing — 0 rate-card SKUs matched
                  </div>
                ) : (
                  result.exceptionCount > 0 && (
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      Excludes flagged custom items awaiting confirmation
                    </div>
                  )
                )}
              </div>
              <div
                className={`font-mono text-xl font-bold shrink-0 ${
                  result.matchedCount === 0
                    ? "text-amber-300"
                    : "text-emerald-400"
                }`}
              >
                {result.matchedCount === 0
                  ? "Pending Review"
                  : formatRm(result.subtotalRm)}
              </div>
            </div>
          </section>

          {/* Column 3: Reply Draft & Session Log */}
          <section className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-white">
                  WhatsApp Reply Draft
                </h2>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    copied
                      ? "border-emerald-500/60 bg-emerald-500/20 text-emerald-200"
                      : "border-slate-700 bg-slate-800 text-slate-200 hover:border-slate-600 hover:bg-slate-700"
                  }`}
                >
                  {copied ? "Copied!" : "Copy Draft"}
                </button>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-[13px] leading-relaxed text-slate-200">
                  {result.whatsappDraft}
                </pre>
              </div>
            </div>

            {/* Compact Session Quote Log */}
            <div className="space-y-3 border-t border-slate-800/80 pt-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Session Quote Log
                </h3>
                <span className="font-mono text-[11px] text-slate-500">
                  {quoteLog.length}{" "}
                  {quoteLog.length === 1 ? "enquiry" : "enquiries"}
                </span>
              </div>

              <div className="max-h-56 overflow-y-auto ova-scroll rounded-xl border border-slate-800/80 bg-slate-950/60">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800/80 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      <th className="px-3 py-2">Enquiry</th>
                      <th className="px-3 py-2">Campaign</th>
                      <th className="px-3 py-2 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-xs">
                    {quoteLog.map((entry, idx) => {
                      const isCurrent =
                        entry.enquiryId === result.enquiryId &&
                        entry.timestamp === result.timestamp &&
                        idx ===
                          quoteLog.findIndex(
                            (item) =>
                              item.enquiryId === result.enquiryId &&
                              item.timestamp === result.timestamp
                          );
                      return (
                        <tr
                          key={`${entry.enquiryId}-${entry.timestamp}-${idx}`}
                          onClick={() => {
                            setResult(entry);
                            setRawText(entry.rawText);
                            setSourceChannel(entry.sourceChannel);
                            setCampaignTag(entry.campaignTag);
                            setCopied(false);
                          }}
                          className={`cursor-pointer transition-colors ${
                            isCurrent
                              ? "bg-emerald-500/10"
                              : "hover:bg-slate-900/70"
                          }`}
                        >
                          <td className="px-3 py-2.5 align-top">
                            <div className="flex items-center gap-1.5 font-mono font-semibold text-slate-100">
                              <span
                                className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                  entry.overallStatus === "READY_TO_SEND"
                                    ? "bg-emerald-400"
                                    : "bg-amber-400"
                                }`}
                              />
                              {entry.enquiryId}
                            </div>
                            <div className="mt-0.5 text-[10px] text-slate-500 pl-3">
                              {entry.timestamp}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 align-top font-mono text-[11px] text-sky-300 break-all">
                            {entry.campaignTag}
                          </td>
                          <td
                            className={`px-3 py-2.5 align-top text-right font-mono font-semibold whitespace-nowrap ${
                              entry.matchedCount === 0
                                ? "text-amber-300"
                                : "text-emerald-300"
                            }`}
                          >
                            {entry.matchedCount === 0
                              ? "Pending"
                              : formatRm(entry.subtotalRm)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Rate Card Modal */}
      {rateCardOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rate-card-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setRateCardOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2
                  id="rate-card-title"
                  className="text-base font-semibold text-white"
                >
                  Master SKU Rate Card
                </h2>
                <p className="text-xs text-slate-400">
                  Deterministic unit pricing used to verify standard items.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRateCardOpen(false)}
                className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                Close
              </button>
            </div>

            <div className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-950/70">
              {SAMPLE_RATE_CARD.map((sku) => {
                const isMatched = matchedSkuSet.has(sku.sku);
                return (
                  <div
                    key={sku.sku}
                    className={`flex items-center justify-between gap-4 px-4 py-3 ${
                      isMatched ? "bg-emerald-500/10" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-sky-300">
                          {sku.sku}
                        </span>
                        {isMatched && (
                          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                            ACTIVE IN QUOTE
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-slate-100">
                        {sku.name}{" "}
                        <span className="text-xs font-normal text-slate-400">
                          ({sku.spec})
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 text-right font-mono text-sm font-semibold text-emerald-300">
                      {formatRm(sku.unitPriceRm)}{" "}
                      <span className="text-xs font-normal text-slate-500">
                        / {sku.unit}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
