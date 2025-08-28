const tiers = [
  {
    name: "Starter",
    price: "$29/mo",
    blurb: "For solo founders & small teams getting started.",
    features: ["Live chat widget", "Basic analytics", "Email support", "1 integration"],
  },
  {
    name: "Growth",
    price: "$99/mo",
    blurb: "For scaling teams optimizing performance.",
    features: ["Advanced analytics", "Team performance tracking", "Unlimited integrations", "Priority support"],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    blurb: "For large orgs with advanced security & support needs.",
    features: ["Dedicated manager", "Custom SLAs", "SSO & RBAC", "Premium onboarding"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Pricing Plans</h2>
        <p className="text-center text-gray-600 mb-12">Simple, transparent pricing that scales with you.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((t, i) => (
            <div
              key={i}
              className={\`p-8 rounded-2xl border \${t.highlight ? "border-blue-500 ring-4 ring-blue-100" : "border-gray-200"} shadow-card\`}
            >
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-2xl font-bold">{t.name}</h3>
                {t.highlight && <span className="badge">Popular</span>}
              </div>
              <p className="text-4xl font-extrabold mb-2">{t.price}</p>
              <p className="text-gray-600 mb-6">{t.blurb}</p>
              <ul className="space-y-2 mb-8 text-gray-700">
                {t.features.map((f, idx) => (
                  <li key={idx}>✔ {f}</li>
                ))}
              </ul>
              <a href="#demo" className="btn btn-primary w-full text-center block">Get Started</a>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-500 mt-6">All plans include a 14‑day free trial. Cancel anytime.</p>
      </div>
    </section>
  );
}