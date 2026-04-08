"use client";
import { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("starter");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleWaitlist(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, plan }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage("You're on the list! We'll be in touch soon.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFBEB", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* Nav */}
      <nav style={{ backgroundColor: "#fff", borderBottom: "1px solid #FDE68A" }} className="sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold" style={{ color: "#1E293B" }}>
            Client<span style={{ color: "#F59E0B" }}>Proof</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: "#475569" }}>
            <Link href="/demo" className="hover:opacity-70 transition-opacity">Demo</Link>
            <Link href="/pricing" className="hover:opacity-70 transition-opacity">Pricing</Link>
            <Link href="#waitlist" style={{ backgroundColor: "#F59E0B", color: "#fff" }} className="px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Join Waitlist
            </Link>
          </div>
          <div className="md:hidden">
            <Link href="#waitlist" style={{ backgroundColor: "#F59E0B", color: "#fff" }} className="px-3 py-1.5 rounded-lg text-sm font-semibold">
              Join Waitlist
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-4 sm:px-6 text-center" style={{ backgroundColor: "#FFFBEB" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ backgroundColor: "#FEF3C7", color: "#92400E" }} className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            <span>⚡</span> 47 SaaS founders joined this week
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-6" style={{ color: "#1E293B" }}>
            Get testimonials in{" "}
            <span style={{ color: "#F59E0B" }}>60 seconds</span>
            <br />— not 60 emails
          </h1>
          <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: "#475569" }}>
            Share one link. Clients fill a 3-question form. Embed your wall of proof in 5 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/demo" style={{ backgroundColor: "#1E293B", color: "#fff" }} className="px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity">
              See live demo →
            </Link>
            <Link href="#waitlist" style={{ backgroundColor: "#F59E0B", color: "#fff" }} className="px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity">
              Join the waitlist
            </Link>
          </div>
          {/* Hero visual */}
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-2xl mx-auto text-left" style={{ border: "1px solid #FDE68A" }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#F59E0B" }}></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-xs ml-2" style={{ color: "#94A3B8" }}>clientproof.app/collect/your-brand</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: "#FFFBEB" }}>
                <span className="text-2xl">⭐</span>
                <div>
                  <div className="text-sm font-semibold" style={{ color: "#1E293B" }}>New testimonial from Sarah Chen</div>
                  <div className="text-xs" style={{ color: "#64748B" }}>&ldquo;ClientProof saved me weeks of chasing...&rdquo; · 2 min ago</div>
                </div>
                <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">New</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: "#F8FAFC" }}>
                <span className="text-2xl">📬</span>
                <div>
                  <div className="text-sm font-semibold" style={{ color: "#1E293B" }}>Marcus Rivera submitted</div>
                  <div className="text-xs" style={{ color: "#64748B" }}>&ldquo;Got 14 testimonials in 48 hours...&rdquo; · 1 hour ago</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: "#F8FAFC" }}>
                <span className="text-2xl">📊</span>
                <div>
                  <div className="text-sm font-semibold" style={{ color: "#1E293B" }}>Your embed is live</div>
                  <div className="text-xs" style={{ color: "#64748B" }}>23 sent · 18 submitted · 78% response rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Point */}
      <section className="py-16 px-4 sm:px-6" style={{ backgroundColor: "#1E293B" }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl p-8" style={{ backgroundColor: "#334155" }}>
              <div className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "#FCA5A5" }}>The Typical Way</div>
              <div className="space-y-3 text-sm" style={{ color: "#CBD5E1" }}>
                <div className="flex items-start gap-2"><span>❌</span> Email #1: &ldquo;Hey, could you write a testimonial?&rdquo;</div>
                <div className="flex items-start gap-2"><span>❌</span> Email #2: &ldquo;Just following up...&rdquo;</div>
                <div className="flex items-start gap-2"><span>❌</span> Email #3–12: More follow-ups, zero responses</div>
                <div className="flex items-start gap-2"><span>❌</span> Month 2: Give up, launch without social proof</div>
              </div>
              <div className="mt-6 text-2xl font-bold" style={{ color: "#FCA5A5" }}>12 emails. 0 testimonials.</div>
            </div>
            <div className="rounded-2xl p-8" style={{ backgroundColor: "#F59E0B" }}>
              <div className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "#78350F" }}>The ClientProof Way</div>
              <div className="space-y-3 text-sm" style={{ color: "#78350F" }}>
                <div className="flex items-start gap-2"><span>✅</span> Create your collection page (30 seconds)</div>
                <div className="flex items-start gap-2"><span>✅</span> Send the link to your clients</div>
                <div className="flex items-start gap-2"><span>✅</span> They fill 3 questions in 60 seconds</div>
                <div className="flex items-start gap-2"><span>✅</span> Testimonials auto-appear in your embed</div>
              </div>
              <div className="mt-6 text-2xl font-bold" style={{ color: "#78350F" }}>1 link. 18 testimonials.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#1E293B" }}>Everything you need. Nothing you don&apos;t.</h2>
            <p className="text-lg" style={{ color: "#64748B" }}>Built for founders who want results, not complexity.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl" style={{ backgroundColor: "#FFFBEB", border: "1px solid #FDE68A" }}>
              <div className="text-4xl mb-4">📩</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "#1E293B" }}>Magic Request Link</h3>
              <p style={{ color: "#475569" }}>Share one URL — no logins, no accounts, no friction for your clients. They click, they submit, done.</p>
            </div>
            <div className="p-8 rounded-2xl" style={{ backgroundColor: "#F59E0B" }}>
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold text-white mb-3">Embeddable Wall</h3>
              <p style={{ color: "#FEF3C7" }}>One &lt;script&gt; tag and your testimonial wall is live on your site. Updates automatically when new ones come in.</p>
            </div>
            <div className="p-8 rounded-2xl" style={{ backgroundColor: "#FFFBEB", border: "1px solid #FDE68A" }}>
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "#1E293B" }}>Collection Dashboard</h3>
              <p style={{ color: "#475569" }}>See who submitted, who hasn&apos;t, and your response rate at a glance. No spreadsheet juggling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "#FFFBEB" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#1E293B" }}>Up and running in minutes</h2>
            <p className="text-lg" style={{ color: "#64748B" }}>Three steps. That&apos;s the whole product.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Create your page", desc: "Set up your collection page with your brand in under 30 seconds." },
              { num: "2", title: "Share the link", desc: "Send it via email, Slack, LinkedIn — anywhere. One link works for everyone." },
              { num: "3", title: "Embed and profit", desc: "Drop one script tag on your site. Your testimonial wall is live and auto-updating." },
            ].map(s => (
              <div key={s.num} className="text-center">
                <div className="w-16 h-16 text-white text-2xl font-bold rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "#F59E0B" }}>{s.num}</div>
                <h3 className="text-xl font-bold mb-3" style={{ color: "#1E293B" }}>{s.title}</h3>
                <p style={{ color: "#64748B" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/demo" style={{ backgroundColor: "#1E293B", color: "#fff" }} className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity">
              See it in action →
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 px-4 sm:px-6" style={{ backgroundColor: "#FFFBEB", borderTop: "1px solid #FDE68A", borderBottom: "1px solid #FDE68A" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-sm font-semibold uppercase tracking-wider mb-8" style={{ color: "#92400E" }}>What early users are saying</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { text: "ClientProof cut our testimonial collection time from weeks to days. Worth every penny.", name: "Sarah Chen", company: "CEO @ Flowstate", stars: 5, initials: "SC", color: "#7C3AED" },
              { text: "I sent 1 link and got 14 testimonials in 48 hours. My old way was 2 months of follow-up emails.", name: "Marcus Rivera", company: "Founder @ Shiptrack", stars: 5, initials: "MR", color: "#2563EB" },
              { text: "The embed widget looks beautiful on our pricing page. Conversion is up 12%.", name: "Priya Nair", company: "CMO @ Loopify", stars: 5, initials: "PN", color: "#059669" },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: "1px solid #FDE68A" }}>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <span key={j} style={{ color: "#F59E0B" }}>★</span>
                  ))}
                </div>
                <p className="mb-6 leading-relaxed" style={{ color: "#334155" }}>&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full text-white text-sm font-bold flex items-center justify-center" style={{ backgroundColor: t.color }}>{t.initials}</div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1E293B" }}>{t.name}</div>
                    <div className="text-xs" style={{ color: "#64748B" }}>{t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#1E293B" }}>Simple, honest pricing</h2>
            <p className="text-lg" style={{ color: "#64748B" }}>No per-seat fees. No hidden charges. Cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl p-8" style={{ border: "2px solid #E2E8F0" }}>
              <div className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: "#64748B" }}>Starter</div>
              <div className="text-4xl font-bold mb-1" style={{ color: "#1E293B" }}>$19<span className="text-lg font-normal" style={{ color: "#64748B" }}>/mo</span></div>
              <p className="text-sm mb-8" style={{ color: "#64748B" }}>Perfect for solo founders</p>
              <ul className="space-y-3 mb-8 text-sm" style={{ color: "#475569" }}>
                {["Up to 50 testimonials", "1 embed widget", "Email notifications", "Magic request links", "Dashboard analytics"].map(f => (
                  <li key={f} className="flex items-center gap-3"><span className="font-bold" style={{ color: "#22C55E" }}>✓</span> {f}</li>
                ))}
              </ul>
              <Link href="#waitlist" className="block w-full text-center text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity" style={{ backgroundColor: "#1E293B" }}>
                Join Waitlist
              </Link>
            </div>
            <div className="rounded-2xl p-8 relative" style={{ border: "2px solid #F59E0B", backgroundColor: "#FFFBEB" }}>
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider" style={{ backgroundColor: "#F59E0B" }}>Most Popular</span>
              </div>
              <div className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: "#D97706" }}>Pro</div>
              <div className="text-4xl font-bold mb-1" style={{ color: "#1E293B" }}>$49<span className="text-lg font-normal" style={{ color: "#64748B" }}>/mo</span></div>
              <p className="text-sm mb-8" style={{ color: "#64748B" }}>For agencies and growing teams</p>
              <ul className="space-y-3 mb-8 text-sm" style={{ color: "#475569" }}>
                {["Unlimited testimonials", "10 embed widgets", "Video testimonials", "Custom branding", "Priority support", "Team members", "API access"].map(f => (
                  <li key={f} className="flex items-center gap-3"><span className="font-bold" style={{ color: "#F59E0B" }}>✓</span> {f}</li>
                ))}
              </ul>
              <Link href="#waitlist" className="block w-full text-center text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity" style={{ backgroundColor: "#F59E0B" }}>
                Join Waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section id="waitlist" className="py-20 px-4 sm:px-6" style={{ backgroundColor: "#1E293B" }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full mb-8" style={{ backgroundColor: "rgba(245,158,11,0.2)", color: "#FCD34D" }}>
            <span>🚀</span> Early access — 50% off for first 100 users
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Stop chasing testimonials.<br />Start collecting them.
          </h2>
          <p className="text-lg mb-10" style={{ color: "#94A3B8" }}>
            Join the waitlist and get early access + lifetime discount.
          </p>
          {status === "success" ? (
            <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)" }}>
              <div className="text-4xl mb-4">🎉</div>
              <div className="font-semibold text-xl mb-2" style={{ color: "#4ADE80" }}>You&apos;re on the list!</div>
              <div style={{ color: "#94A3B8" }}>{message}</div>
            </div>
          ) : (
            <form onSubmit={handleWaitlist} className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-4 rounded-xl text-white placeholder-slate-500 text-lg focus:outline-none"
                  style={{ backgroundColor: "#334155", border: "1px solid #475569" }}
                />
                <select
                  value={plan}
                  onChange={e => setPlan(e.target.value)}
                  className="px-4 py-4 rounded-xl text-white text-lg focus:outline-none"
                  style={{ backgroundColor: "#334155", border: "1px solid #475569" }}
                >
                  <option value="starter">Starter — $19/mo</option>
                  <option value="pro">Pro — $49/mo</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                style={{ backgroundColor: "#F59E0B" }}
              >
                {status === "loading" ? "Joining..." : "Join the waitlist — it's free →"}
              </button>
              {status === "error" && (
                <p className="text-sm" style={{ color: "#FCA5A5" }}>{message}</p>
              )}
              <p className="text-sm" style={{ color: "#64748B" }}>No spam. Unsubscribe anytime. We&apos;ll notify you when we launch.</p>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 sm:px-6" style={{ backgroundColor: "#0F172A" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xl font-bold text-white">Client<span style={{ color: "#F59E0B" }}>Proof</span></div>
          <div className="flex gap-6 text-sm" style={{ color: "#64748B" }}>
            <Link href="/demo" className="hover:text-white transition-colors">Demo</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="/submit/demo" className="hover:text-white transition-colors">Sample Form</Link>
            <Link href="/embed/demo" className="hover:text-white transition-colors">Sample Embed</Link>
          </div>
          <div className="text-sm" style={{ color: "#334155" }}>© 2024 ClientProof</div>
        </div>
      </footer>
    </div>
  );
}
