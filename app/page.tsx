"use client";

import { useState } from "react";

const TASK_TYPES = [
  "Web scraping",
  "Form filling",
  "Document extraction",
  "Data entry",
  "Screenshot analysis",
];

const COMPUTER_USE_COST_PER_REQUEST = 0.015;
const STRUCTURED_API_COST_PER_REQUEST = 0.0003;
const DAYS_PER_MONTH = 30;

export default function Home() {
  const [taskType, setTaskType] = useState(TASK_TYPES[0]);
  const [requestsPerDay, setRequestsPerDay] = useState<number>(1000);
  const [email, setEmail] = useState("");

  const monthlyRequests = requestsPerDay * DAYS_PER_MONTH;
  const computerUseMonthlyCost = monthlyRequests * COMPUTER_USE_COST_PER_REQUEST;
  const structuredApiMonthlyCost = monthlyRequests * STRUCTURED_API_COST_PER_REQUEST;
  const monthlySavings = computerUseMonthlyCost - structuredApiMonthlyCost;
  const savingsPercent = Math.round((monthlySavings / computerUseMonthlyCost) * 100);

  const formatCurrency = (n: number) =>
    n >= 1000
      ? `$${(n / 1000).toFixed(1)}k`
      : `$${n.toFixed(2)}`;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="font-semibold text-slate-900 text-lg">CostCompass</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
            <a href="#docs" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Docs</a>
            <a href="#signin" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Sign In</a>
          </div>
          <a
            href="#cta"
            className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Start Free
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 text-xs font-medium px-3 py-1.5 rounded-full mb-8">
          <span>🔥</span>
          <span>Top story on HN — Computer Use is 45x more expensive</span>
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.05] mb-6 max-w-4xl mx-auto">
          Your AI stack costs<br />
          <span className="text-indigo-600">10x more</span> than it should.
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Most teams reach for Computer Use and vision APIs out of habit — not necessity.
          CostCompass audits your AI spend and finds where structured APIs deliver the same
          result at a fraction of the cost.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="bg-indigo-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 text-base"
          >
            Analyze My Stack
          </a>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 text-slate-700 font-medium px-6 py-3.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all text-base"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            See how it works
          </a>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { value: "45×", label: "cheaper with structured APIs" },
            { value: "67%", label: "avg cost reduction for customers" },
            { value: "< 5 min", label: "to first actionable insight" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-bold text-indigo-600 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything you need to cut AI costs</h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            From discovery to action — CostCompass handles the entire optimization workflow.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              ),
              title: "API Cost Auditor",
              description:
                "Connect your OpenAI, Anthropic, or Google AI logs and instantly surface your most expensive usage patterns. See exactly which calls are burning budget.",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              ),
              title: "Smart Alternatives Engine",
              description:
                "For every expensive pattern found, get concrete structured API rewrites — with estimated cost reduction, implementation complexity, and code snippets.",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              ),
              title: "Budget Alerts",
              description:
                "Set granular spend limits per model, per team, or per project. Get notified via Slack or email before you exceed budget — not after the invoice arrives.",
            },
          ].map((feature) => (
            <div key={feature.title} className="p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50 transition-all group">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-5 group-hover:bg-indigo-100 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-3">How it works</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">From setup to savings in minutes</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              No complex integrations. No weeks of setup. Just connect, analyze, and optimize.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Connect API keys",
                description: "Securely connect your OpenAI, Anthropic, Google AI, or Cohere accounts. Read-only access — we never modify your setup.",
              },
              {
                step: "02",
                title: "Analyze usage patterns",
                description: "CostCompass scans your last 30 days of usage logs, categorizes calls by cost efficiency, and maps out your spend landscape.",
              },
              {
                step: "03",
                title: "Get actionable recommendations",
                description: "Receive a prioritized list of optimizations ranked by potential savings. Each recommendation includes effort estimate and code examples.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-black text-slate-100 mb-4 leading-none">{item.step}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-3">Cost Calculator</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">See your potential savings</h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Enter your usage to calculate how much you could save by switching from Computer Use to structured APIs.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-100">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Task type</label>
                <select
                  value={taskType}
                  onChange={(e) => setTaskType(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                >
                  {TASK_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Requests per day
                </label>
                <input
                  type="number"
                  min={1}
                  value={requestsPerDay}
                  onChange={(e) => setRequestsPerDay(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                <div className="text-xs font-semibold text-red-600 uppercase tracking-widest mb-1">Computer Use</div>
                <div className="text-sm text-red-400 mb-3">~$0.015 per request</div>
                <div className="text-3xl font-bold text-red-700">{formatCurrency(computerUseMonthlyCost)}</div>
                <div className="text-sm text-red-400 mt-1">per month</div>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                <div className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-1">Structured API</div>
                <div className="text-sm text-emerald-400 mb-3">~$0.0003 per request</div>
                <div className="text-3xl font-bold text-emerald-700">{formatCurrency(structuredApiMonthlyCost)}</div>
                <div className="text-sm text-emerald-400 mt-1">per month</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-violet-50 rounded-2xl p-6 border border-indigo-100 text-center">
              <div className="text-sm font-semibold text-indigo-600 mb-2">Monthly savings with CostCompass</div>
              <div className="text-5xl font-black text-emerald-600 mb-1">{formatCurrency(monthlySavings)}</div>
              <div className="text-slate-500 text-sm">
                That&apos;s <span className="font-semibold text-slate-700">{savingsPercent}% reduction</span> in AI API costs
                — {formatCurrency(monthlySavings * 12)} saved per year
              </div>
            </div>

            <p className="text-xs text-slate-400 text-center mt-4">
              Estimates based on {taskType.toLowerCase()} workloads · Computer Use: Claude claude-sonnet-4-6 ~5 steps/request · Structured API: GPT-4o-mini equivalent
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Pays for itself on day one. Start free, upgrade when you&apos;re ready.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$49",
                period: "/mo",
                description: "Perfect for small teams starting to optimize AI spend.",
                features: [
                  "Up to 5 API integrations",
                  "Basic cost reports",
                  "Email alerts",
                  "30-day usage history",
                  "Standard support",
                ],
                cta: "Get started",
                highlighted: false,
              },
              {
                name: "Growth",
                price: "$149",
                period: "/mo",
                badge: "Most Popular",
                description: "For scaling teams that need deep insights and recommendations.",
                features: [
                  "Up to 20 API integrations",
                  "Smart recommendations engine",
                  "Slack + email alerts",
                  "Team dashboard",
                  "90-day usage history",
                  "Priority support",
                ],
                cta: "Start free trial",
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "$499",
                period: "/mo",
                description: "For organizations with complex AI infrastructure.",
                features: [
                  "Unlimited integrations",
                  "Custom model support",
                  "SSO / SAML",
                  "Dedicated account manager",
                  "Custom reporting",
                  "SLA guarantee",
                ],
                cta: "Contact sales",
                highlighted: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-8 border flex flex-col ${
                  tier.highlighted
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-2xl shadow-indigo-200 scale-105"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className={`text-xs font-semibold uppercase tracking-widest mb-1 ${tier.highlighted ? "text-indigo-200" : "text-slate-500"}`}>
                      {tier.name}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className={`text-4xl font-black ${tier.highlighted ? "text-white" : "text-slate-900"}`}>{tier.price}</span>
                      <span className={`text-sm ${tier.highlighted ? "text-indigo-200" : "text-slate-400"}`}>{tier.period}</span>
                    </div>
                  </div>
                  {tier.badge && (
                    <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className={`text-sm mb-6 ${tier.highlighted ? "text-indigo-200" : "text-slate-500"}`}>{tier.description}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.highlighted ? "text-indigo-200" : "text-indigo-600"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={tier.highlighted ? "text-indigo-100" : "text-slate-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className={`w-full text-center font-semibold py-3 rounded-xl transition-all ${
                    tier.highlighted
                      ? "bg-white text-indigo-600 hover:bg-indigo-50"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 max-w-2xl mx-auto">
          Start optimizing your AI costs today
        </h2>
        <p className="text-xl text-slate-500 mb-10 max-w-xl mx-auto">
          Join engineering teams already saving thousands per month. No credit card required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <button className="w-full sm:w-auto whitespace-nowrap bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            Get Early Access
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-4">No spam. Unsubscribe anytime.</p>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="font-semibold text-slate-700">CostCompass</span>
            <span className="text-slate-300 mx-2">·</span>
            <span className="text-sm text-slate-400">© 2026 RichF Labs. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Security", "Blog", "Changelog"].map((link) => (
              <a key={link} href="#" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
