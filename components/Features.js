const features = [
  {
    title: "Real-time Chat Insights",
    desc: "See live conversations, intent, and sentiment to act faster and convert more.",
  },
  {
    title: "Engagement Analytics",
    desc: "Track funnels, cohorts, and outcome metrics that matter for revenue.",
  },
  {
    title: "Team Performance",
    desc: "Monitor SLAs, response times, and productivity with simple dashboards.",
  },
  {
    title: "Playbooks & Automations",
    desc: "Trigger alerts, workflows, and routing rules to streamline operations.",
  },
  {
    title: "Integrations that Click",
    desc: "Connect Chatomain with your CRM, helpdesk, and data stack in minutes.",
  },
  {
    title: "Enterprise‑grade Security",
    desc: "SSO, role-based access, and audited data practices keep you compliant.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Powerful Features</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Everything you need to engage, support, and convert—without complexity.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl shadow-card">
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}