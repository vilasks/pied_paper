import Header from "../components/header";
import Footer from "../components/footer";
import chartImg from '../assets/chart.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowTrendUp, faBook, faDollarSign, faChartLine, faBolt, faShieldAlt, faCrosshairs } from '@fortawesome/free-solid-svg-icons';
import { faBitcoin, faEthereum } from '@fortawesome/free-brands-svg-icons';
export default function Home() {
    const coins = [
        {
            icon: faBitcoin,
            color: 'bg-yellow-400',
            name: 'Bitcoin',
            symbol: 'BTC',
            price: '$64,281.90',
            change: '+2.41%',
            changeColor: 'text-green-600',
            volume: '$38.2B',
            marketCap: '$1.26T',
            chart: (
                <svg width="80" height="32" viewBox="0 0 80 32"><polyline fill="none" stroke="#7fffaf" strokeWidth="2" points="0,20 10,18 20,10 30,12 40,8 50,14 60,6 70,10 80,2"/></svg>
            ),
        },
        {
            icon: faEthereum,
            color: 'bg-purple-400',
            name: 'Ethereum',
            symbol: 'ETH',
            price: '$3,452.12',
            change: '+1.18%',
            changeColor: 'text-green-600',
            volume: '$15.7B',
            marketCap: '$415.2B',
            chart: (
                <svg width="80" height="32" viewBox="0 0 80 32"><polyline fill="none" stroke="#7fffaf" strokeWidth="2" points="0,24 10,20 20,18 30,16 40,20 50,14 60,18 70,12 80,16"/></svg>
            ),
        },
        {
            icon: faDollarSign,
            color: 'bg-green-300',
            name: 'Solana',
            symbol: 'SOL',
            price: '$145.67',
            change: '-3.12%',
            changeColor: 'text-red-500',
            volume: '$4.2B',
            marketCap: '$64.8B',
            chart: (
                <svg width="80" height="32" viewBox="0 0 80 32"><polyline fill="none" stroke="#ffbfbf" strokeWidth="2" points="0,12 10,16 20,18 30,20 40,18 50,22 60,28 70,24 80,26"/></svg>
            ),
        },
    ];
    return (
        <>
            <Header />
            <div className="mt-30 flex gap-10 justify-center align-items-center">
                <div className="w-150 flex flex-col justify-center">
                    <h2 className="uppercase text-center">Next-Gen Trading Engine</h2>
                    <p className="px-2 py-4">Precision in Every Trade</p>
                    <p>Execute high-frequency strategies with sub-millisecond latency. Experience obsidian clarity and elite performance in the world of crypto assets.</p>
                    <div className="mt-10 flex gap-10">
                        <button className="cursor-pointer">Start Trading Now <FontAwesomeIcon icon={faArrowTrendUp} /></button>
                        <button className="cursor-pointer">View Documentation <FontAwesomeIcon icon={faBook} /></button>
                    </div>
                    <div className="flex mt-10 items-center">
                        <div className="flex relative w-20 h-8">
                            <div className="absolute top-0">
                                <img className="w-8 h-8 border-white border-2" style={{ borderRadius: "50%" }} src={chartImg} />
                            </div>
                            <div className="absolute top-0 left-5">
                                <img className="w-8 h-8 border-white border-2" style={{ borderRadius: "50%" }} src={chartImg} />
                            </div>
                            <div className="absolute top-0 left-10 ">
                                <img className="w-8 h-8 border-white border-2" style={{ borderRadius: "50%" }} src={chartImg} />
                            </div>
                        </div>
                        <div>
                            <p><strong>12k+</strong>Trusted by institutional traders</p>
                        </div>
                    </div>
                </div>
                <div>
                    <img className="h-80 w-190" src={chartImg} />
                </div>
            </div>

            {/* Crypto Market Table Section */}
            <div className="my-40">
                <div className="text-center">
                    <p>Live Markets</p>
                    <p>Real-time precision pricing across golbal liquidity pools</p>
                </div>
                <div className="flex mt-5 flex-col justify-center items-center">
                    <table className="text-left w-7xl">
                            <thead>
                                <tr className="">
                                    <th className="py-2 px-2 text-xs font-semibold text-gray-500">ASSET</th>
                                    <th className="py-2 px-2 text-xs font-semibold text-gray-500">PRICE</th>
                                    <th className="py-2 px-2 text-xs font-semibold text-gray-500">24H CHANGE</th>
                                    <th className="py-2 px-2 text-xs font-semibold text-gray-500">VOLUME (24H)</th>
                                    <th className="py-2 px-2 text-xs font-semibold text-gray-500">MARKET CAP</th>
                                    <th className="py-2 px-2 text-xs font-semibold text-gray-500">LAST 7 DAYS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {coins.map((coin) => (
                                    <tr key={coin.name} className="hover:bg-blue-100 transition">
                                        <td className="py-3 px-2 flex items-center gap-3 min-w-[180px]">
                                            <span className={`w-8 h-8 flex items-center justify-center rounded-full ${coin.color}`}>
                                                <FontAwesomeIcon icon={coin.icon} className="text-white text-lg" />
                                            </span>
                                            <div>
                                                <div className="font-semibold text-base leading-tight">{coin.name}</div>
                                                <div className="text-xs text-gray-500 font-mono">{coin.symbol}</div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-2 font-semibold">{coin.price}</td>
                                        <td className={`py-3 px-2 font-semibold ${coin.changeColor}`}>{coin.change}</td>
                                        <td className="py-3 px-2">{coin.volume}</td>
                                        <td className="py-3 px-2">{coin.marketCap}</td>
                                        <td className="py-3 px-2">{coin.chart}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="flex justify-center mt-2">
                            <a href="#" className="text-sm font-semibold text-black hover:underline flex items-center gap-1">
                                View all instruments <span className="text-lg">→</span>
                            </a>
                        </div>
                </div>
            </div>
            {/* Feature Section */}
            <section className="w-full flex flex-col place-items-center mt-20 mb-10">
                <div className="text-center mb-6">
                    <div className="text-md font-medium mb-2">Advanced Tooling for Pro Traders</div>
                    <div className="text-sm text-gray-600">Built by high-frequency traders for retail power users. Access the same tools used by the biggest desks on Wall Street.</div>
                </div>
                <div className="w-full grid grid-cols-1 md:grid-cols-3 place-items-center mb-12">
                    {/* Left: Technical Analysis */}
                    <div className="flex w-64 rounded-xl p-4 shadow-sm flex-col justify-center items-center gap-2">
                        <div className="flex items-center gap-2 text-xl font-bold">
                            <FontAwesomeIcon icon={faChartLine} className="text-gray-700" />
                            Professional Technical Analysis
                        </div>
                        <div className="text-gray-600 text-sm">
                            Our charting engine is built on standard industry protocols, offering over 100 indicators and drawing tools with ultra-low latency updates.
                        </div>
                    </div>
                    {/* Center: Chart Image */}
                    <div className="flex w-full max-w-xl justify-center items-center">
                        <img src={chartImg} alt="Charting" className="rounded-xl shadow max-h-56 w-full h-auto object-cover aspect-video" style={{minWidth: '180px'}} />
                    </div>
                    {/* Right: Instant Stop Loss */}
                    <div className="flex rounded-xl p-4 shadow-sm w-64 flex-col gap-2">
                        <div className="flex items-center justify-center gap-2 text-xl font-bold">
                            <FontAwesomeIcon icon={faBolt} className="text-gray-700" />
                            Instant Stop Loss
                        </div>
                        <div className="text-gray-600 text-sm">
                            Automated protection that triggers at the speed of the network. Never miss an exit during high volatility events again.<br />
                            <span className="block mt-2 text-xs text-gray-500">EXECUTION SPEED</span>
                            <span className="block text-xs">Standard: 200ms &nbsp; <span className="font-bold text-blue-700">Cobalt: &lt; 1ms</span></span>
                        </div>
                    </div>
                </div>
                <div className="w-full grid grid-cols-1 place-items-center md:grid-cols-3 mt-8">
                    {/* Institutional Security */}
                    <div className="flex w-64 rounded-xl shadow-sm p-4 justify-center items-center flex-col gap-2">
                        <div className="flex items-center gap-2 text-xl font-bold">
                            <FontAwesomeIcon icon={faShieldAlt} className="text-gray-700" />
                            Institutional Security
                        </div>
                        <div className="text-gray-600 text-sm">
                            Multi-signature cold storage for all assets. Every withdrawal requires a 24-hour verification window for maximum safety.
                        </div>
                    </div>
                    {/* High-Frequency API */}
                    <div className="flex flex-col w-64 rounded-xl p-4 shadow-sm gap-2">
                        <div className="flex items-center justify-center gap-2 text-xl font-bold">
                            <FontAwesomeIcon icon={faCrosshairs} className="text-gray-700" />
                            High-Frequency API
                        </div>
                        <div className="text-gray-600 text-sm">
                            Connect your custom bots and algorithms directly to our order book. Full documentation for Python, Rust, and Go provided.<br />
                            <span className="block mt-2 font-semibold text-blue-700 cursor-pointer">Get API Keys &rarr;</span>
                        </div>
                    </div>
                    
                </div>
            </section>
            {/* CTA Section */}
            <section className="w-full flex flex-col items-center justify-center py-24">
                <h2 className="text-3xl md:text-4xl font-light text-center mb-4">Ready to scale your execution?</h2>
                <p className="text-center text-gray-700 mb-8 max-w-xl">Join 12,000+ elite traders and start operating at the speed of the network with COBALT.TRADER.</p>
                <div className="flex gap-12 flex-wrap justify-center">
                    <button className="font-semibold text-black hover:underline bg-transparent border-0 p-0 m-0">Create Free Account</button>
                    <button className="font-semibold text-black hover:underline bg-transparent border-0 p-0 m-0">Contact Sales</button>
                </div>
            </section>
            <Footer />
        </>
    );
}