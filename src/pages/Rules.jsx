export default function Rules() {
  return (
    <div className="pt-40 pb-24 bg-transparent min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Rules & Conduct</h2>
          <div className="h-1 w-20 bg-red-600 mx-auto rounded"></div>
        </div>

        <div className="space-y-12">
          <section>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <span className="bg-red-100 text-red-600 w-10 h-10 rounded-full flex items-center justify-center mr-4 text-sm">01</span>
              Eligibility & Registration
            </h3>
            <ul className="list-disc pl-14 text-slate-600 space-y-3">
              <li>Open to students of all recognised colleges and universities. A valid college photo ID is mandatory at reporting.</li>
              <li>Registration is online and, where slots remain, on-spot through the official Momentum platform.</li>
              <li>Registration fees are non-refundable after successful registration, except where the organising committee cancels or postpones an event.</li>
              <li>Team substitutions after the deadline require approval from the Event Head.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <span className="bg-red-100 text-red-600 w-10 h-10 rounded-full flex items-center justify-center mr-4 text-sm">02</span>
              Reporting & Timing
            </h3>
            <ul className="list-disc pl-14 text-slate-600 space-y-3">
              <li>Report at the venue at least 15-20 minutes before your event's scheduled start.</li>
              <li>Late entry may lead to disqualification from the relevant round.</li>
              <li>A participant may enter multiple events but is responsible for managing clashes.</li>
              <li>All submissions must be made within the stated time limit.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <span className="bg-red-100 text-red-600 w-10 h-10 rounded-full flex items-center justify-center mr-4 text-sm">03</span>
              Conduct During Events
            </h3>
            <ul className="list-disc pl-14 text-slate-600 space-y-3">
              <li>Internet search, external databases and generative AI tools are prohibited unless a specific event explicitly permits them.</li>
              <li>No communication with other teams, spectators, mentors, faculty or external persons during a round.</li>
              <li>Confidential case, evidence or twist material may not be photographed, recorded, copied or distributed.</li>
            </ul>
          </section>
        </div>
        
        <div className="mt-16 bg-slate-50 border border-slate-200 rounded-xl p-8">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Venues</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div><strong className="block text-slate-800">Seminar Hall</strong><span className="text-sm text-slate-500">7 events</span></div>
            <div><strong className="block text-slate-800">Auditorium</strong><span className="text-sm text-slate-500">6 events</span></div>
            <div><strong className="block text-slate-800">IGSM Room 101, 102</strong><span className="text-sm text-slate-500">3 events</span></div>
            <div><strong className="block text-slate-800">CET Ground</strong><span className="text-sm text-slate-500">2 events</span></div>
            <div><strong className="block text-slate-800">CMI Lab</strong><span className="text-sm text-slate-500">1 event</span></div>
            <div><strong className="block text-slate-800">IILM Campus</strong><span className="text-sm text-slate-500">1 event</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
