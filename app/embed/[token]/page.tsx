"use client";
import { useState } from "react";
import Link from "next/link";

const testimonials = [
  { id: 1, name: "Sarah Chen", company: "Flowstate", role: "CEO", stars: 5, text: "ClientProof cut our testimonial collection time from weeks to days. Worth every penny.", initials: "SC", color: "#7C3AED" },
  { id: 2, name: "Marcus Rivera", company: "Shiptrack", role: "Founder", stars: 5, text: "I sent 1 link and got 14 testimonials in 48 hours. My old way was 2 months of follow-up emails.", initials: "MR", color: "#2563EB" },
  { id: 3, name: "Priya Nair", company: "Loopify", role: "CMO", stars: 5, text: "The embed widget looks beautiful on our pricing page. Conversion is up 12%.", initials: "PN", color: "#059669" },
  { id: 4, name: "Tom Walsh", company: "Walsh Digital", role: "Owner", stars: 4, text: "My agency uses this for every client now. Just works.", initials: "TW", color: "#D97706" },
  { id: 5, name: "Elena Kovacs", company: "Buildly", role: "CTO", stars: 5, text: "The response rate improvement was immediate. Clients actually fill it out because it takes 60 seconds, not 10 minutes.", initials: "EK", color: "#DC2626" },
  { id: 6, name: "James Park", company: "LaunchFast", role: "Founder", stars: 5, text: "I was skeptical but after collecting 20 testimonials in a week I was sold. This is the product.", initials: "JP", color: "#0891B2" },
];

export default function EmbedPage({ params }: { params: { token: string } }) {
  const [copied, setCopied] = useState(false);
  const token = params.token;
  const embedCode = `<script src="https://clientproof.app/widget.js" data-token="${token}"></script>`;

  function handleCopy() {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8FAFC", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10" style={{ borderColor: "#E2E8F0" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-lg font-bold" style={{ color: "#1E293B" }}>
              Client<span style={{ color: "#F59E0B" }}>Proof</span>
            </Link>
            <span className="text-sm" style={{ color: "#94A3B8" }}>/ Embed Preview</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/demo" className="text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: "#64748B" }}>
              ← Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2" style={{ color: "#1E293B" }}>Testimonial Wall Preview</h1>
          <p style={{ color: "#64748B" }}>This is exactly how your testimonial wall will appear on your site.</p>
        </div>

        {/* Embed code block */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm" style={{ border: "1px solid #E2E8F0" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold mb-1" style={{ color: "#1E293B" }}>Your Embed Code</h2>
              <p className="text-sm" style={{ color: "#64748B" }}>Paste this snippet where you want testimonials to appear.</p>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              style={{
                backgroundColor: copied ? "#D1FAE5" : "#F59E0B",
                color: copied ? "#059669" : "#fff",
              }}
            >
              {copied ? "✓ Copied!" : "Copy code"}
            </button>
          </div>
          <div className="rounded-xl p-4 font-mono text-sm overflow-x-auto" style={{ backgroundColor: "#0F172A", color: "#7DD3FC" }}>
            <code>{embedCode}</code>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: "⚡", label: "Auto-updates", desc: "New testimonials appear instantly" },
              { icon: "📱", label: "Responsive", desc: "Looks great on any device" },
              { icon: "🎨", label: "Customizable", desc: "Match your brand colors" },
            ].map(f => (
              <div key={f.label} className="p-3 rounded-xl" style={{ backgroundColor: "#FFFBEB" }}>
                <div className="text-xl mb-1">{f.icon}</div>
                <div className="text-xs font-semibold mb-0.5" style={{ color: "#1E293B" }}>{f.label}</div>
                <div className="text-xs" style={{ color: "#64748B" }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial Wall */}
        <div className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: "1px solid #E2E8F0" }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold" style={{ color: "#1E293B" }}>Wall Preview</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <span className="text-xs font-medium" style={{ color: "#64748B" }}>Live — {testimonials.length} testimonials</span>
            </div>
          </div>

          {/* Responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonials.map(t => (
              <div
                key={t.id}
                className="bg-white rounded-xl p-5 transition-shadow hover:shadow-md"
                style={{ border: "1px solid #E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} style={{ color: i < t.stars ? "#F59E0B" : "#E2E8F0", fontSize: "16px" }}>★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#334155" }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "#1E293B" }}>{t.name}</div>
                    <div className="text-xs" style={{ color: "#64748B" }}>{t.role} @ {t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <span className="text-xs" style={{ color: "#CBD5E1" }}>
              Powered by <Link href="/" className="hover:opacity-70 transition-opacity font-medium" style={{ color: "#F59E0B" }}>ClientProof</Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
