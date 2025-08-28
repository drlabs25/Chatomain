export default function Hero() {
  return (
    <header id="home" className="bg-gradient-to-r from-blue-600 to-green-500 text-white">
      <div className="container-narrow py-24 text-center">
        <p className="badge mb-4">New</p>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
          Boost your conversions with Chatomain’s smart customer support analytics
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-95">
          Real-time chat support, engagement insights, and integrations to supercharge your customer experience.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#pricing" className="btn btn-primary">Get Started</a>
          <a href="#demo" className="btn btn-outline">Book Demo</a>
        </div>
        <p className="mt-6 text-sm opacity-90">No credit card required • Free 14‑day trial</p>
      </div>
    </header>
  );
}