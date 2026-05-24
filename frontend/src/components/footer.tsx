export default function Footer() {
    return (
        <footer className="w-full border-t border-gray-200 bg-white mt-16">
            <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-start gap-8">
                {/* Left: Brand and copyright */}
                <div className="min-w-[220px]">
                    <div className="font-bold mb-2">COBALT.TRADER</div>
                    <div className="text-xs text-gray-700 leading-snug">
                        © 2024 COBALT.TRADER Precision Systems. Built for high-frequency execution. All rights reserved.
                    </div>
                </div>
                {/* Right: Links */}
                <div className="w-full flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <div className="font-bold text-sm mb-2">Platform</div>
                        <ul className="text-sm space-y-1">
                            <li><a href="#" className="hover:underline">Terminal API</a></li>
                            <li><a href="#" className="hover:underline">Fees</a></li>
                            <li><a href="#" className="hover:underline">Status</a></li>
                        </ul>
                    </div>
                    <div>
                        <div className="font-bold text-sm mb-2">Compliance</div>
                        <ul className="text-sm space-y-1">
                            <li><a href="#" className="hover:underline">Risk Disclosure</a></li>
                            <li><a href="#" className="hover:underline">Security Audit</a></li>
                            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <div className="font-bold text-sm mb-2">Community</div>
                        <ul className="text-sm space-y-1">
                            <li><a href="#" className="hover:underline">Discord</a></li>
                            <li><a href="#" className="hover:underline">Twitter / X</a></li>
                            <li><a href="#" className="hover:underline">GitHub</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}
