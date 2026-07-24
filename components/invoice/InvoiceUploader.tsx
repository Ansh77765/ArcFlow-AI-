"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, CheckCircle2, Loader2 } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function InvoiceUploader() {
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  async function handleFile(file: File) {
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/invoices", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message ?? "Extraction failed");
        return;
      }
      setResult(data);
    } catch (err: any) {
      setError(err.message ?? "Network error");
    } finally {
      setBusy(false);
    }
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <GlassCard className="p-6 mb-6">
      <h3 className="text-base font-semibold mb-4">Upload Invoice</h3>

      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`relative flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl py-12 cursor-pointer transition-all duration-300 ${
          dragOver
            ? "border-accent-purple bg-accent-purple/10 shadow-glow"
            : "border-white/15 hover:border-accent-purple/50 hover:bg-white/[0.02]"
        }`}
      >
        <input
          type="file"
          accept="image/*,application/pdf"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        <motion.div
          animate={busy ? { rotate: 360 } : { y: [0, -4, 0] }}
          transition={
            busy
              ? { repeat: Infinity, duration: 1, ease: "linear" }
              : { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }
          className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
            busy
              ? "bg-accent-purple/20"
              : "bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 border border-white/10"
          }`}
        >
          {busy ? (
            <Loader2 className="w-6 h-6 text-accent-purple animate-spin" />
          ) : (
            <Upload className="w-6 h-6 text-accent-purple" />
          )}
        </motion.div>

        <div className="text-center">
          <p className="text-sm font-medium">
            {busy ? "Extracting invoice data…" : "Drop an invoice or click to browse"}
          </p>
          <p className="text-xs text-white/40 mt-1">
            PDF or image · Powered by Gemini AI
          </p>
        </div>
      </label>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-sm text-accent-red bg-accent-red/10 border border-accent-red/20 rounded-xl px-4 py-3"
          >
            {error}
          </motion.div>
        )}

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 glass rounded-xl p-4 border border-accent-green/20"
          >
            <div className="flex items-center gap-2 text-accent-green mb-3">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-medium">Extraction complete</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                <FileText className="w-5 h-5 text-accent-purple" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-semibold">{result.vendor}</span>
                  <span className="font-bold tabular text-accent-cyan">
                    ${result.amount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="info">Due {result.dueDate}</Badge>
                  <Badge variant="purple">{result.priority} priority</Badge>
                  <Badge variant="success">
                    {Math.round((result.confidence ?? 0) * 100)}% confidence
                  </Badge>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
