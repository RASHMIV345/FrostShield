
import { useState } from "react";
import {
  Snowflake, ShieldCheck, ShieldAlert,
  ScanSearch, Sparkles, Gift, LockKeyhole,
  AlertTriangle, LoaderCircle, Trash2,
  CheckCircle2, ArrowRight, BrainCircuit
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const samples = [
  {
    label: "🎁 Christmas Gift Scam",
    message: "Congratulations! You have won a Christmas gift voucher worth ₹5000. Claim your reward immediately!",
    risk: "high"
  },
  {
    label: "📦 Holiday Delivery",
    message: "Your holiday package is delayed. Pay an additional delivery fee to release your parcel.",
    risk: "medium"
  },
  {
    label: "🎄 Holiday Greeting",
    message: "Wishing you and your family a Merry Christmas and a Happy New Year!",
    risk: "low"
  }
];

const demoResults = {
  high: {
    risk_level: "high",
    category: "Possible reward scam",
    summary: "This sample contains common signs of a fraudulent reward message.",
    indicators: [
      "Unexpected financial reward",
      "Urgent call to action",
      "Unverified promotion"
    ],
    recommendation: "Verify the offer through the official retailer before interacting."
  },
  medium: {
    risk_level: "medium",
    category: "Suspicious delivery request",
    summary: "This sample contains an unexpected payment request.",
    indicators: [
      "Unexpected delivery fee",
      "Unverified payment request"
    ],
    recommendation: "Check your order directly through the official delivery service."
  },
  low: {
    risk_level: "low",
    category: "Ordinary festive greeting",
    summary: "No obvious phishing indicators appear in this sample.",
    indicators: [],
    recommendation: "Remain cautious when interacting with unknown senders."
  }
};

export default function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateMessage(value) {
    setMessage(value);
    setResult(null);
    setError("");
  }

  async function analyze() {
    if (!message.trim() || loading) return;

    setLoading(true);
    setResult(null);
    setError("");

    try {
      if (!API_URL) {
        const sample = samples.find(
          item => item.message === message
        );

        if (!sample) {
          throw new Error(
            "Sample mode supports sample messages only. Configure the backend API for live analysis."
          );
        }

        await new Promise(resolve =>
          setTimeout(resolve, 900)
        );

        setResult(demoResults[sample.risk]);
      } else {
        const response = await fetch(
          `${API_URL.replace(/\/$/, "")}/analyze`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Analysis failed.");
        }

        setResult(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const risk = result?.risk_level?.toLowerCase();

  const riskColors = {
    high: "text-red-400 border-red-400/30 bg-red-400/10",
    medium: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    low: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10"
  };

  return (
    <div className="min-h-screen relative overflow-hidden">

      {/* Animated snow */}
      <div className="snow-container" aria-hidden="true">
        {Array.from({ length: 35 }, (_, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDuration: `${8 + i % 10}s`,
              animationDelay: `${-(i % 12)}s`,
              fontSize: `${8 + i % 12}px`
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/10 bg-[#07111f]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-cyan-400/10 border border-cyan-400/20">
              <Snowflake className="text-cyan-300" />
            </div>
            <div>
              <h1 className="text-xl font-bold">
                Frost<span className="text-cyan-300">Shield</span> AI
              </h1>
              <p className="text-xs text-slate-400">
                Winter Security Edition
              </p>
            </div>
          </div>

          <span className="hidden sm:flex items-center gap-2 text-xs text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            {API_URL ? "Live API configured" : "Sample Mode"}
          </span>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-5 py-10">

        {/* Hero */}
        <section className="glass-card relative overflow-hidden p-7 md:p-12 mb-8">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs text-cyan-300">
              <Sparkles size={14} />
              WINTER HACK QUEST 2026
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
              Stay Frosty.
              <br />
              <span className="text-cyan-300">
                Stay Secure.
              </span>
            </h2>

            <p className="max-w-xl text-slate-400 mt-5 leading-relaxed">
              Don't let scammers steal your holiday cheer.
              Analyze suspicious festive offers, phishing messages
              and potential online scams with AI.
            </p>

            <a
              href="#scanner"
              className="inline-flex items-center gap-3 mt-7 bg-cyan-400 text-slate-950 font-bold rounded-xl px-6 py-3 hover:bg-cyan-300 transition"
            >
              Start Scanning
              <ArrowRight size={18} />
            </a>
          </div>

          <ShieldCheck
            size={260}
            strokeWidth={0.8}
            className="absolute right-5 top-10 text-cyan-400/10"
          />
        </section>

        {/* Feature cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            [BrainCircuit, "Detection Engine", "Rule-Based Analysis"],
            [LockKeyhole, "Security", "Phishing Detection"],
            [Gift, "Festive Edition", "Holiday Scam Awareness"]
          ].map(([Icon, title, value]) => (
            <div key={title} className="glass-card p-5">
              <Icon className="text-cyan-300 mb-4" />
              <p className="text-sm text-slate-400">{title}</p>
              <p className="font-semibold mt-1">{value}</p>
            </div>
          ))}
        </section>

        {/* Scanner */}
        <section id="scanner" className="glass-card p-6 md:p-8 scroll-mt-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-cyan-400/10 rounded-xl">
              <ScanSearch className="text-cyan-300" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                AI Message Scanner
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Check before you click.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400 mb-3">
            TRY A FESTIVE SAMPLE
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {samples.map(sample => (
              <button
                key={sample.label}
                disabled={loading}
                onClick={() => updateMessage(sample.message)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs hover:border-cyan-400/50 transition disabled:opacity-50"
              >
                {sample.label}
              </button>
            ))}
          </div>

          <textarea
            value={message}
            onChange={e => updateMessage(e.target.value)}
            disabled={loading}
            maxLength={5000}
            rows={6}
            aria-label="Message to analyze"
            placeholder="Paste a suspicious message or email here..."
            className="w-full rounded-xl bg-[#07111f] border border-white/10 p-5 outline-none focus:border-cyan-400/50 resize-y text-sm"
          />

          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>Avoid entering passwords or private information.</span>
            <span>{message.length}/5000</span>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={analyze}
              disabled={loading || !message.trim()}
              className="flex items-center justify-center gap-3 bg-cyan-400 text-slate-950 font-bold rounded-xl px-6 py-4 hover:bg-cyan-300 transition disabled:opacity-40"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" size={20} />
              ) : (
                <Sparkles size={20} />
              )}
              {loading ? "Analyzing..." : "Analyze Message"}
            </button>

            <button
              disabled={loading}
              onClick={() => updateMessage("")}
              className="flex items-center gap-2 border border-white/10 rounded-xl px-5 py-4 text-slate-400 hover:text-white disabled:opacity-40"
            >
              <Trash2 size={18} />
              Clear
            </button>
          </div>

          {error && (
            <div role="alert" className="mt-5 p-4 rounded-xl bg-red-400/10 text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* Analysis results */}
          {result && (
            <div className="mt-8 border-t border-white/10 pt-8" aria-live="polite">
              <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
                <h3 className="text-xl font-bold">
                  Security Assessment
                </h3>
                <span className="text-xs text-slate-400">
                  {API_URL ? "Security assessment" : "Sample result"}
                </span>
              </div>

              <div className={`rounded-xl border p-5 ${riskColors[risk] || "border-white/10"}`}>
                <div className="flex items-center gap-3">
                  {risk === "low" ? (
                    <CheckCircle2 size={30} />
                  ) : (
                    <AlertTriangle size={30} />
                  )}

                  <div>
                    <h4 className="text-2xl font-bold uppercase">
                      {risk} risk
                    </h4>
                    <p className="text-sm capitalize">
                      {result.category}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-5">
                <div className="glass-card p-5">
                  <h4 className="font-bold mb-3 text-cyan-300">
                    Analysis Summary
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                <div className="glass-card p-5">
                  <h4 className="font-bold mb-3 text-amber-300">
                    Detected Warning Signs
                  </h4>

                  {result.indicators?.length ? (
                    result.indicators.map((item, i) => (
                      <div key={i} className="flex gap-2 text-sm text-slate-300 mb-2">
                        <ShieldAlert size={16} className="shrink-0 text-amber-400" />
                        {item}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">
                      No obvious warning signs detected.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
                <h4 className="font-bold text-cyan-300 mb-2">
                  Recommended Action
                </h4>
                <p className="text-sm text-slate-300">
                  {result.recommendation}
                </p>
              </div>

              <p className="text-xs text-slate-500 mt-4">
                This assessment is not a guarantee that a message is safe or malicious.
              </p>
            </div>
          )}
        </section>

        <footer className="text-center py-10 text-sm text-slate-500">
          <Snowflake className="inline text-cyan-300 mr-2" size={16} />
          FrostShield AI · Winter Hack Quest 2026
          <p className="text-xs mt-2">
            Built for a safer festive season.
          </p>
        </footer>
      </main>
    </div>
  );
}
