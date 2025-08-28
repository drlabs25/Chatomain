const tools = [
  "Shopify","WooCommerce","Stripe","Zendesk","Intercom","Slack","HubSpot","Salesforce"
];

export default function Integrations() {
  return (
    <section id="integrations" className="bg-gray-50 py-20">
      <div className="container-narrow text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Seamless Integrations</h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          Plug Chatomain into your stack and start seeing value in minutes.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {tools.map((t, i) => (
            <div key={i} className="w-28 h-12 bg-white rounded-xl border shadow-sm flex items-center justify-center text-sm text-gray-700">
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}