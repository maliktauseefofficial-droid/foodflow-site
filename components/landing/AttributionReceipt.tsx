"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Download, Receipt, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { attributionReceipt } from "@/lib/mock-data";

const receiptLines = [
  { label: "QR scans", value: attributionReceipt.qrScans, format: "number", color: "text-amber-200" },
  { label: "Attributed orders", value: attributionReceipt.attributedOrders, format: "number", color: "text-amber-200" },
  { label: "Paid attributed revenue", value: attributionReceipt.paidAttributedRevenue, format: "currency", color: "text-emerald-200" },
  { label: "Refund adjustments", value: Math.abs(attributionReceipt.refundAdjustments), format: "currency", color: "text-rose-200", prefix: "-" },
  { label: "Commissionable revenue", value: attributionReceipt.commissionableRevenue, format: "currency", color: "text-emerald-200", highlight: true },
  { label: "Commission rate", value: attributionReceipt.commissionRate, format: "percent", color: "text-amber-200" },
  { label: "Commission due", value: attributionReceipt.commissionDue, format: "currency", color: "text-amber-200", big: true },
  { label: "Reviews generated", value: attributionReceipt.reviewsGenerated, format: "number", color: "text-violet-200" },
];

function Value({ line }: { line: (typeof receiptLines)[number] }) {
  return (
    <span className={`${line.big ? "text-xl font-bold" : "text-sm font-semibold"} ${line.color}`}>
      {line.prefix}
      {line.format === "currency" && "$"}
      <AnimatedCounter value={line.value} />
      {line.format === "percent" && "%"}
    </span>
  );
}

export default function AttributionReceipt() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0f] py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,.14),transparent_34%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Signature Differentiator"
          title="Attribution receipts make revenue sharing trustworthy."
          subtitle="Every partner can see how scans, sessions, paid orders, refunds, and commission rates produce the final amount due."
          className="mb-12"
        />

        <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <motion.article
            initial={{ opacity: 0, y: 28, rotateX: 6 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-3xl border border-amber-300/18 bg-[#111118] shadow-[0_28px_100px_rgba(0,0,0,.42)]"
          >
            <header className="flex items-center justify-between border-b border-white/[0.07] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300/12">
                  <Receipt className="h-5 w-5 text-amber-200" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">FoodFlow Attribution Receipt</h3>
                  <p className="text-xs text-white/38">{attributionReceipt.period} - {attributionReceipt.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-emerald-300/12 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified
              </div>
            </header>

            <div className="px-6 py-4">
              {receiptLines.map((line, index) => (
                <motion.div
                  key={line.label}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center justify-between border-b border-white/[0.05] py-3 last:border-b-0 ${
                    line.highlight ? "-mx-3 rounded-xl bg-emerald-300/[0.055] px-3" : ""
                  }`}
                >
                  <span className="text-sm text-white/56">{line.label}</span>
                  <Value line={line} />
                </motion.div>
              ))}
            </div>

            <footer className="border-t border-amber-300/14 bg-amber-300/[0.055] px-6 py-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                <p className="text-sm leading-6 text-amber-100/75">
                  {attributionReceipt.aiRecommendation}
                </p>
              </div>
            </footer>
          </motion.article>

          <div className="space-y-5">
            {[
              ["Paid orders only", "Commission is calculated from completed paid orders, not estimates."],
              ["Refunds deducted", "Refund adjustments are visible before commission is calculated."],
              ["Exportable audit trail", "Operators can export order drill-downs for finance and partner review."],
              ["Owner-friendly math", "The receipt reads like a business document, not an analytics dump."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5">
                <CheckCircle2 className="mb-5 h-5 w-5 text-emerald-200" />
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/52">{text}</p>
              </div>
            ))}
            <button className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.055] px-5 py-3 text-sm font-semibold text-white/78">
              <Download className="h-4 w-4" />
              Export sample receipt
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
