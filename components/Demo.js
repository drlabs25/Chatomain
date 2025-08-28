export default function Demo() {
  return (
    <section id="demo" className="py-20">
      <div className="container-narrow">
        <div className="bg-white rounded-2xl shadow-card p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Book a live demo</h2>
          <p className="text-gray-600 mb-6">See how Chatomain fits your workflow. We’ll tailor a walkthrough to your use case.</p>
          <form className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Work Email</label>
              <input type="email" className="w-full border rounded-lg px-3 py-2" placeholder="you@company.com" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Company</label>
              <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Company Inc." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">What would you like to explore?</label>
              <textarea className="w-full border rounded-lg px-3 py-2" rows="4" placeholder="Tell us about your goals..." />
            </div>
            <div className="md:col-span-2">
              <button type="button" className="btn btn-primary w-full">Request Demo</button>
              <p className="text-xs text-gray-500 mt-2 text-center">By submitting, you agree to our terms & privacy.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}