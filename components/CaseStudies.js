export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 bg-gray-50">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Success Stories with Chatomain</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Conversion lifts, faster responses, and happier customers—here’s how teams win with Chatomain.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <article className="bg-white p-6 rounded-2xl shadow-card">
            <h3 className="text-xl font-semibold mb-2">Fintech: +32% Conversions</h3>
            <p className="text-gray-700">
              A growth-stage fintech used Chatomain’s engagement analytics to identify high‑intent moments and route chats to senior agents,
              increasing conversions by 32% in 90 days.
            </p>
            <p className="mt-4 text-sm text-gray-500">Tools used: Real‑time Insights, Routing Rules, Team Performance</p>
          </article>
          <article className="bg-white p-6 rounded-2xl shadow-card">
            <h3 className="text-xl font-semibold mb-2">Ecommerce: −40% Response Time</h3>
            <p className="text-gray-700">
              An ecommerce brand improved SLA compliance and trimmed first response times by 40% with Chatomain’s live dashboards and alerts.
            </p>
            <p className="mt-4 text-sm text-gray-500">Tools used: SLAs, Alerts, Productivity Dashboards</p>
          </article>
        </div>
      </div>
    </section>
  );
}