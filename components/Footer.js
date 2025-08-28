export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="container-narrow py-14 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-white font-bold text-xl mb-3">Chatomain</h3>
          <p className="text-gray-400">Smart customer support & analytics platform.</p>
        </div>
        <nav>
          <h4 className="font-semibold text-white mb-3">Navigation</h4>
          <ul className="space-y-2">
            <li><a href="#features" className="hover:text-white">Features</a></li>
            <li><a href="#integrations" className="hover:text-white">Integrations</a></li>
            <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
            <li><a href="#case-studies" className="hover:text-white">Case Studies</a></li>
            <li><a href="#demo" className="hover:text-white">Book Demo</a></li>
          </ul>
        </nav>
        <div>
          <h4 className="font-semibold text-white mb-3">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="Facebook">Facebook</a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 py-6 border-t border-gray-800">
        © Chatomain 2025. All rights reserved.
      </div>
    </footer>
  );
}