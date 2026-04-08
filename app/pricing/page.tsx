"use client";
import { useState } from "react";
import Link from "next/link";

const starterFeatures = [
  "Up to 50 testimonials",
  "1 embed widget",
  "Email notifications",
  "Magic request links",
  "Dashboard analytics",
  "CSV export",
];

const proFeatures = [
  "Unlimited testimonials",
  "10 embed widgets",
  "Video testimonials",
  "Custom branding & colors",
  "Priority support",
  "Team members (up to 5)",
  "API access",
  "Remove ClientProof branding",
  "Advanced analytics",
];

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  async function handleCheckout(plan: string) {
    setLoadingPlan(plan);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, email: "" }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else if (data.configRequired) {
        alert("Stripe is not yet configured. Join the waitlist instead!");
        window.location.href = "/#waitlist";
      } else {
        alert(data.error || "Something went wrong.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFBEB", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* Nav */}
      <nav className="bg-white border-b sticky top-0 z-50" style={{ borderColor: "#FDE68A" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold" style={{ color: "#1E293B" }}>
            Client<span style={{ color: "#F59E0B" }}>Proof</span>
          </Link>
          <div className="flex items-center gap-6 text-sm" style={{ color: "#475569" }}>
            <Link href="/demo" className="hover:opacity-70 transition-opacity">Demo</Link>
            <Link href="/#waitlist" className="px-4 py-2 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity" style={{ backgroundColor: "#F59E0B" }}>
              Join Waitlist
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full mb-6" style={{ backgroundColor: "#FEF3C7", color: "#92400E" }}>
            <span>🚀</span> Early access — 50% off for first 100 users
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: "#1E293B" }}>Simple, honest pricing</h1>
          <p className="text-xl" style={{ color: "#64748B" }}>No per-seat fees. No usage limits that surprise you. Cancel anytime.</p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Starter */}
          <div className="bg-white rounded-2xl p-8 shadow-sm" style={{ border: "2px solid #E2E8F0" }}>
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "#64748B" }}>Starter</div>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-5xl font-bold" style={{ color: "#1E293B" }}>$19</span>
              <span className="text-lg pb-1" style={{ color: "#64748B" }}>/month</span>
            </div>
            <p className="mb-8 text-sm" style={{ color: "#64748B" }}>Perfect for solo founders launching their first product.</p>

            <ul className="space-y-3 mb-8">
              {starterFeatures.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "#475569" }}>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: "#22C55E" }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleCheckout("starter")}
              disabled={loadingPlan === "starter"}
              className="w-full py-3.5 rounded-xl font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 mb-3"
              style={{ backgroundColor: "#1E293B" }}
            >
              {loadingPlan === "starter" ? "Loading..." : "Get started — $19/mo"}
            </button>
            <Link href="/#waitlist" className="block w-full text-center py-3.5 rounded-xl font-semibold text-sm hover:opacity-70 transition-opacity" style={{ color: "#64748B" }}>
              Or join the waitlist (free)
            </Link>
          </div>

          {/* Pro */}
          <div className="rounded-2xl p-8 shadow-md relative" style={{ border: "2px solid #F59E0B", backgroundColor: "#FFFBEB" }}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="text-white text-xs font-bold px-5 py-2 rounded-full uppercase tracking-wider" style={{ backgroundColor: "#F59E0B" }}>Most Popular</span>
            </div>
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "#D97706" }}>Pro</div>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-5xl font-bold" style={{ color: "#1E293B" }}>$49</span>
              <span className="text-lg pb-1" style={{ color: "#64748B" }}>/month</span>
            </div>
            <p className="mb-8 text-sm" style={{ color: "#64748B" }}>For agencies and teams that need more power and scale.</p>

            <ul className="space-y-3 mb-8">
              {proFeatures.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "#475569" }}>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: "#F59E0B" }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleCheckout("pro")}
              disabled={loadingPlan === "pro"}
              className="w-full py-3.5 rounded-xl font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 mb-3"
              style={{ backgroundColor: "#F59E0B" }}
            >
              {loadingPlan === "pro" ? "Loading..." : "Get started — $49/mo"}
            </button>
            <Link href="/#waitlist" className="block w-full text-center py-3.5 rounded-xl font-semibold text-sm hover:opacity-70 transition-opacity" style={{ color: "#64748B" }}>
              Or join the waitlist (free)
            </Link>
          </div>
        </div>

        {/* Comparison vs competitors */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-12" style={{ border: "1px solid #E2E8F0" }}>
          <h2 className="text-xl font-bold mb-6 text-center" style={{ color: "#1E293B" }}>Why ClientProof?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid #E2E8F0" }}>
                  <th className="text-left py-3 pr-8" style={{ color: "#64748B" }}>Feature</th>
                  <th className="text-center py-3 px-4 font-bold" style={{ color: "#F59E0B" }}>ClientProof</th>
                  <th className="text-center py-3 px-4" style={{ color: "#94A3B8" }}>Senja</th>
                  <th className="text-center py-3 px-4" style={{ color: "#94A3B8" }}>Testimonial.to</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Starting price", "$19/mo", "$49/mo", "$50/mo"],
                  ["No-login client forms", "✓", "✓", "✓"],
                  ["Embeddable widget", "✓", "✓", "✓"],
                  ["Video testimonials (Pro)", "✓", "✓", "✓"],
                  ["Response rate dashboard", "✓", "Limited", "Limited"],
                  ["Magic request links", "✓", "Limited", "✓"],
                ].map(([feature, us, senja, testimonialTo]) => (
                  <tr key={feature as string} style={{ borderBottom: "1px solid #F1F5F9" }}>
                    <td className="py-3 pr-8" style={{ color: "#475569" }}>{feature}</td>
                    <td className="py-3 px-4 text-center font-semibold" style={{ color: us === "✓" ? "#22C55E" : "#1E293B" }}>{us}</td>
                    <td className="py-3 px-4 text-center" style={{ color: "#94A3B8" }}>{senja}</td>
                    <td className="py-3 px-4 text-center" style={{ color: "#94A3B8" }}>{testimonialTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8" style={{ color: "#1E293B" }}>Common questions</h2>
          <div className="space-y-4">
            {[
              { q: "Do my clients need an account?", a: "No. They just click the link, fill 3 questions, and submit. Zero friction." },
              { q: "Can I cancel anytime?", a: "Yes, cancel anytime — no contracts, no questions. Your data stays accessible for 30 days after cancellation." },
              { q: "What happens when I hit the 50 testimonial limit on Starter?", a: "You can upgrade to Pro at any time. Your existing testimonials are never deleted." },
              { q: "Can I customize the embed to match my brand?", a: "On Pro, yes — you can customize colors, fonts, and layout. Starter uses the default clean look." },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl p-6" style={{ border: "1px solid #E2E8F0" }}>
                <div className="font-semibold mb-2" style={{ color: "#1E293B" }}>{q}</div>
                <div className="text-sm" style={{ color: "#64748B" }}>{a}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#1E293B" }}>Ready to collect testimonials effortlessly?</h2>
          <p className="mb-8" style={{ color: "#64748B" }}>Join 47+ founders who stopped chasing and started collecting.</p>
          <Link href="/#waitlist" className="inline-flex items-center gap-2 text-white px-10 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity" style={{ backgroundColor: "#F59E0B" }}>
            Join the waitlist — it&apos;s free →
          </Link>
        </div>
      </div>
    </div>
  );
}
