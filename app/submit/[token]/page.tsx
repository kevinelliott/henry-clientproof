"use client";
import { useState } from "react";
import Link from "next/link";

export default function SubmitPage({ params }: { params: { token: string } }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [achievement, setAchievement] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const companyName = params.token === "demo" ? "Acme Corp" : "this company";
  const productName = params.token === "demo" ? "ClientProof" : "the product";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }
    if (!achievement.trim()) {
      setError("Please share what we helped you achieve.");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    setError("");

    // Save to localStorage (simulated backend)
    const testimonial = {
      rating,
      achievement,
      name,
      company,
      token: params.token,
      submittedAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem("clientproof_testimonials") || "[]");
    existing.push(testimonial);
    localStorage.setItem("clientproof_testimonials", JSON.stringify(existing));

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ backgroundColor: "#FFFBEB", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "#D1FAE5" }}>
            <svg className="w-10 h-10" style={{ color: "#059669" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-4" style={{ color: "#1E293B" }}>Thank you!</h1>
          <p className="text-lg mb-2" style={{ color: "#475569" }}>Your testimonial has been shared.</p>
          <p className="mb-8" style={{ color: "#64748B" }}>It means a lot to us and helps others discover what&apos;s possible.</p>
          <div className="flex gap-1 justify-center mb-8">
            {Array.from({ length: rating }).map((_, i) => (
              <span key={i} className="text-3xl" style={{ color: "#F59E0B" }}>★</span>
            ))}
            {Array.from({ length: 5 - rating }).map((_, i) => (
              <span key={i} className="text-3xl" style={{ color: "#E2E8F0" }}>★</span>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-6 mb-8 text-left" style={{ border: "1px solid #FDE68A" }}>
            <p className="italic mb-4" style={{ color: "#334155" }}>&ldquo;{achievement}&rdquo;</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: "#F59E0B" }}>
                {name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-sm" style={{ color: "#1E293B" }}>{name}</div>
                {company && <div className="text-xs" style={{ color: "#64748B" }}>{company}</div>}
              </div>
            </div>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: "#64748B" }}>
            ← Visit ClientProof
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12" style={{ backgroundColor: "#FFFBEB", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-2xl font-bold mb-4" style={{ color: "#1E293B" }}>
            Client<span style={{ color: "#F59E0B" }}>Proof</span>
          </div>
          <h1 className="text-2xl font-bold mb-2" style={{ color: "#1E293B" }}>
            Share your experience with {companyName}
          </h1>
          <p style={{ color: "#64748B" }}>Takes about 60 seconds. No account needed.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-8" style={{ border: "1px solid #FDE68A" }}>
          {/* Question 1: Star Rating */}
          <div>
            <label className="block text-sm font-semibold mb-4" style={{ color: "#1E293B" }}>
              1. How would you rate your experience?
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="text-4xl transition-transform hover:scale-110 focus:outline-none"
                  style={{ color: star <= (hoverRating || rating) ? "#F59E0B" : "#E2E8F0" }}
                >
                  ★
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-sm mt-2" style={{ color: "#F59E0B" }}>
                {["", "Poor", "Fair", "Good", "Great", "Outstanding!"][rating]}
              </p>
            )}
          </div>

          {/* Question 2: Achievement */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: "#1E293B" }}>
              2. What has {productName} helped you achieve?
            </label>
            <p className="text-xs mb-3" style={{ color: "#94A3B8" }}>Be specific — specific testimonials convert better.</p>
            <textarea
              value={achievement}
              onChange={e => {
                if (e.target.value.length <= 500) setAchievement(e.target.value);
              }}
              placeholder={`e.g. "We went from 0 to 30 testimonials in one week. It saved us hours of follow-up emails."`}
              rows={4}
              className="w-full px-4 py-3 rounded-xl resize-none focus:outline-none transition-colors"
              style={{
                border: "1px solid #E2E8F0",
                color: "#1E293B",
                fontSize: "15px",
              }}
            />
            <div className="flex justify-end mt-1">
              <span className="text-xs" style={{ color: achievement.length > 450 ? "#F59E0B" : "#94A3B8" }}>
                {achievement.length}/500
              </span>
            </div>
          </div>

          {/* Question 3: Name + Company */}
          <div>
            <label className="block text-sm font-semibold mb-3" style={{ color: "#1E293B" }}>
              3. Your name + company
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                className="px-4 py-3 rounded-xl focus:outline-none"
                style={{ border: "1px solid #E2E8F0", color: "#1E293B", fontSize: "15px" }}
              />
              <input
                type="text"
                value={company}
                onChange={e => setCompany(e.target.value)}
                placeholder="Company (optional)"
                className="px-4 py-3 rounded-xl focus:outline-none"
                style={{ border: "1px solid #E2E8F0", color: "#1E293B", fontSize: "15px" }}
              />
            </div>
          </div>

          {error && (
            <div className="rounded-lg px-4 py-3 text-sm" style={{ backgroundColor: "#FEE2E2", color: "#B91C1C" }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#F59E0B" }}
          >
            Submit my testimonial →
          </button>

          <p className="text-center text-xs" style={{ color: "#94A3B8" }}>
            Powered by <Link href="/" className="hover:opacity-70 transition-opacity font-medium" style={{ color: "#F59E0B" }}>ClientProof</Link> · Your data is safe
          </p>
        </form>
      </div>
    </div>
  );
}
