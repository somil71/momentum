export default function Sponsors() {
  const tiers = [
    { name: "Title Partner", price: "₹2,00,000", benefits: "One Major Strategic Brand. Highest Recall. Main-stage verbal association, naming association." },
    { name: "Powered By Partner", price: "₹1,00,000", benefits: "Large Consumer/Youth Brand. Very High Recall. Stage/zone association, host mentions." },
    { name: "Category/Experience Partner", price: "₹30,000", benefits: "Ideal for Food, Beverage, Fintech. High brand value, premium 6x6 stall." },
    { name: "Activity Partner", price: "₹20,000", benefits: "Ideal for Challenges, Competitions. Branded activity zone, small signage." },
    { name: "Experience/Gold Stall", price: "₹12,000 per day", benefits: "Ideal for Emerging Brands. 6x6 stall, 2 display tables, electricity." },
    { name: "Standard/Silver Stall", price: "₹7,000 per day", benefits: "Ideal for First-Time Exhibitors. 6x6 stall, 1 display table." },
    { name: "General Stall", price: "₹5,000 per day", benefits: "Ideal for Local/Student-Led Brands. 6x6 stall with common tent." },
  ];

  return (
    <div className="pt-40 pb-24 bg-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sponsorship & Collaboration</h2>
          <div className="h-1 w-20 bg-red-600 mx-auto rounded mb-8"></div>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            MOMENTUM offers flexible partnership models designed around different brand objectives — from high-recall title association to targeted category activations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <div key={idx} className="bg-slate-800 rounded-xl p-8 border border-slate-700 flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
              <div className="text-3xl font-extrabold text-red-500 mb-6">{tier.price}</div>
              <p className="text-slate-400 flex-grow">{tier.benefits}</p>
              <button className="mt-8 w-full bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-4 rounded transition-colors">
                Contact Us
              </button>
            </div>
          ))}
          
          <div className="bg-gradient-to-br from-red-600 to-red-900 rounded-xl p-8 border border-red-500 flex flex-col h-full text-white md:col-span-2 lg:col-span-1 lg:col-start-2">
            <h3 className="text-xl font-bold mb-2">In-Kind Partner</h3>
            <div className="text-2xl font-bold mb-4 opacity-90">Value-Based</div>
            <p className="opacity-90 flex-grow">Ideal for Food, Beverages, Prizes, Merchandise, Services. Relevant placement and distribution depending on contribution.</p>
            <button className="mt-8 w-full bg-white text-red-700 hover:bg-slate-100 font-bold py-3 px-4 rounded transition-colors">
              Custom Collaboration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
