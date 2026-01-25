import { useState, type FormEvent } from "react";

const safetySteps = [
  {
    title: "Verified profiles & vehicle checks",
    description:
      "Multi-step ID verification, driving license validation, and vehicle inspections help ensure every ride is trusted.",
  },
  {
    title: "Live ride tracking",
    description:
      "Share your live trip with emergency contacts and get ETA updates in real time.",
  },
  {
    title: "SOS & emergency support",
    description:
      "One-tap SOS triggers location sharing with emergency contacts and priority assistance.",
  },
  {
    title: "Secure payments & escrow",
    description:
      "Payments are held until the ride is complete, protecting both drivers and passengers.",
  },
];

const experienceFeatures = [
  {
    title: "Smart ride matching",
    description:
      "AI-powered matching connects riders going the same way, saving time and money.",
  },
  {
    title: "Flexible scheduling",
    description:
      "Plan single rides, recurring commutes, or last-minute trips with instant booking.",
  },
  {
    title: "In-app messaging",
    description:
      "Chat securely to coordinate pickup points and share ride updates.",
  },
  {
    title: "Ratings & rewards",
    description:
      "Build trust through ratings and unlock badges for consistent rides.",
  },
];

const metrics = [
  { label: "Active riders", value: "48K+" },
  { label: "Avg. savings per month", value: "$120" },
  { label: "Average rating", value: "4.9/5" },
];

const featureDemos = [
  {
    title: "Instant match",
    description:
      "Auto-suggests pickup points, verifies driver credentials, and confirms seats instantly.",
  },
  {
    title: "Live trip monitoring",
    description:
      "Real-time GPS tracking with automated check-ins and route deviation alerts.",
  },
  {
    title: "Secure payments",
    description:
      "Escrow releases funds after ride completion with dispute support available.",
  },
  {
    title: "In-app communication",
    description:
      "Masked calls and encrypted chat keep personal numbers private.",
  },
];

const paymentOptions = [
  "Google Pay",
  "Apple Pay",
  "UPI (BHIM, PhonePe, Paytm)",
  "Credit & debit cards (Visa, Mastercard, Amex)",
  "Netbanking",
  "International cards & multi-currency support",
];

const rideResults = [
  {
    driver: "Aarav K.",
    rating: "4.9",
    route: "City Center → Tech Park",
    price: "$6.50",
  },
  {
    driver: "Nora L.",
    rating: "5.0",
    route: "Market Street → Riverside",
    price: "$5.25",
  },
  {
    driver: "Diego M.",
    rating: "4.8",
    route: "Uptown → Airport",
    price: "$8.10",
  },
];

const Index = () => {
  const [activeFeature, setActiveFeature] = useState(featureDemos[0]);
  const [showResults, setShowResults] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);

  const toggleSafetyStep = (title: string) => {
    setCheckedSteps((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="px-6 py-6 lg:px-16">
        <nav className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400 text-slate-950 font-bold">
              CP
            </span>
            <div>
              <p className="text-lg font-semibold">CarPoolin</p>
              <p className="text-xs text-slate-400">Ride together. Ride safer.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <a className="hover:text-white" href="#features">
              Features
            </a>
            <a className="hover:text-white" href="#safety">
              Safety
            </a>
            <a className="hover:text-white" href="#payments">
              Payments
            </a>
            <a className="hover:text-white" href="#how-it-works">
              How it works
            </a>
            <a className="hover:text-white" href="#community">
              Community
            </a>
          </div>
          <div className="flex gap-3">
            <button className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-emerald-400 hover:text-white">
              Log in
            </button>
            <button className="rounded-full bg-emerald-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300">
              Get started
            </button>
          </div>
        </nav>
      </header>

      <main className="space-y-24">
        <section className="px-6 pt-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Safe, smart, and social commuting
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
                Find trusted rides, save money, and protect every journey.
              </h1>
              <p className="text-base text-slate-300 md:text-lg">
                CarPoolin connects verified drivers and passengers with real-time tracking,
                secure payments, and community-first safety tools.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-300">
                  Search rides
                </button>
                <button className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-white hover:border-emerald-400">
                  Offer a ride
                </button>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-slate-300">
                {metrics.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <p className="text-2xl font-semibold text-white">{metric.value}</p>
                    <p>{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-emerald-300">Ride dashboard</p>
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                    Live tracking
                  </span>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-300">Next ride</p>
                      <p className="text-lg font-semibold">Downtown → Tech Park</p>
                    </div>
                    <p className="text-sm text-emerald-200">ETA 18 mins</p>
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
                    <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-emerald-200">
                      Driver verified
                    </span>
                    <span>2 seats left</span>
                    <span>$6.50</span>
                  </div>
                </div>
                <div className="grid gap-3 text-sm text-slate-300">
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-200">
                      ✓
                    </span>
                    <div>
                      <p className="text-white">Safety check-in</p>
                      <p>Auto check-ins every 10 minutes for active rides.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-200">
                      ★
                    </span>
                    <div>
                      <p className="text-white">Top rated driver</p>
                      <p>4.9 star rating with 180 completed rides.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ride-search" className="px-6 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Find a ride
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Search and book in under a minute.
              </h2>
              <p className="text-slate-300">
                Submit your route, compare drivers, and confirm with protected payments.
              </p>
              <form
                className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6"
                onSubmit={handleSearchSubmit}
              >
                <label className="text-sm text-slate-300">
                  From
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                    placeholder="Enter pickup location"
                  />
                </label>
                <label className="text-sm text-slate-300">
                  To
                  <input
                    className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                    placeholder="Enter destination"
                  />
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="text-sm text-slate-300">
                    Date
                    <input
                      type="date"
                      className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                    />
                  </label>
                  <label className="text-sm text-slate-300">
                    Seats
                    <select className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none">
                      <option>1 seat</option>
                      <option>2 seats</option>
                      <option>3 seats</option>
                      <option>4 seats</option>
                    </select>
                  </label>
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
                >
                  Show available rides
                </button>
              </form>
            </div>
            <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-emerald-300">Available rides</p>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                  Live updates
                </span>
              </div>
              {showResults ? (
                <div className="space-y-3">
                  {rideResults.map((ride) => (
                    <div
                      key={ride.driver}
                      className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">{ride.driver}</p>
                        <span className="text-xs text-emerald-200">{ride.rating}★</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{ride.route}</p>
                      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                        <span>Verified driver</span>
                        <span className="text-emerald-200">{ride.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-800 p-6 text-sm text-slate-400">
                  Run a search to preview trusted drivers and pricing.
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="features" className="px-6 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Core experience
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Everything you need to plan, book, and manage a ride.
              </h2>
              <p className="text-slate-300">
                Create or join rides in seconds, manage payments, and stay connected with
                drivers and passengers from a single dashboard.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {experienceFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="feature-demo" className="px-6 lg:px-16">
          <div className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Feature in action
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Each feature is interactive and ready to plug into your backend.
              </h2>
              <p className="text-slate-300">
                Tap a capability to preview how it keeps riders safer and more connected.
              </p>
              <div className="flex flex-wrap gap-3">
                {featureDemos.map((feature) => (
                  <button
                    key={feature.title}
                    onClick={() => setActiveFeature(feature)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      activeFeature.title === feature.title
                        ? "bg-emerald-400 text-slate-950"
                        : "border border-slate-700 text-slate-200 hover:border-emerald-400"
                    }`}
                  >
                    {feature.title}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/70 p-6">
              <p className="text-sm text-emerald-200">Preview</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{activeFeature.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{activeFeature.description}</p>
              <div className="mt-6 grid gap-3 text-xs text-slate-400">
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <span className="text-emerald-200">Operational</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Privacy</span>
                  <span>Encrypted data</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Response time</span>
                  <span>Under 2 seconds</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="safety" className="px-6 lg:px-16">
          <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-slate-900/40 to-slate-950 p-8 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  Safety first
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  Built-in protections for every pool.
                </h2>
                <p className="text-slate-200">
                  Safety isn&apos;t optional. Our platform uses verification, monitoring, and
                  proactive support to keep riders secure.
                </p>
                <div className="space-y-4">
                  {safetySteps.map((step, index) => (
                    <button
                      key={step.title}
                      onClick={() => toggleSafetyStep(step.title)}
                      className="flex w-full items-start gap-4 rounded-2xl border border-emerald-500/20 bg-slate-950/40 p-4 text-left transition hover:border-emerald-400/60"
                    >
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm ${
                          checkedSteps.includes(step.title)
                            ? "border-emerald-400 bg-emerald-400/20 text-emerald-100"
                            : "border-emerald-400/40 text-emerald-100"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-base font-semibold text-white">{step.title}</p>
                        <p className="text-sm text-slate-200">{step.description}</p>
                        {checkedSteps.includes(step.title) && (
                          <p className="mt-2 text-xs text-emerald-100">
                            Added to your personal safety checklist.
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/70 p-6">
                  <p className="text-sm text-emerald-200">Safety tools available</p>
                  <p className="mt-2 text-2xl font-semibold text-white">24/7 Guardian Center</p>
                  <p className="mt-3 text-sm text-slate-300">
                    Our safety team monitors high-risk trips and supports riders with
                    instant response protocols.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
                  <p className="text-sm text-slate-300">Share with trusted contacts</p>
                  <div className="mt-4 flex items-center gap-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                      <span
                        key={`contact-${index}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/20 text-sm font-semibold text-emerald-100"
                      >
                        {index + 1}
                      </span>
                    ))}
                    <span className="text-xs text-slate-400">+ Add contact</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
                  <p className="text-sm text-slate-300">Ride check-ins</p>
                  <p className="mt-2 text-base font-semibold text-white">
                    Automated prompts every 10 minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="payments" className="px-6 lg:px-16">
          <div className="grid gap-10 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Payments that work everywhere
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Local and international payment options built in.
              </h2>
              <p className="text-slate-300">
                Accept Google Pay, UPI, cards, and global wallets with automatic tax
                invoicing and instant receipts.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {paymentOptions.map((option) => (
                  <div
                    key={option}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-200"
                  >
                    {option}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/70 p-6">
                <p className="text-sm text-emerald-200">Secure wallet</p>
                <p className="mt-2 text-2xl font-semibold text-white">Escrow protection</p>
                <p className="mt-3 text-sm text-slate-300">
                  Funds are released only when riders confirm the trip is complete.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
                <p className="text-sm text-slate-300">Fraud prevention</p>
                <p className="mt-2 text-base font-semibold text-white">
                  Real-time payment risk checks with chargeback protection.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
                <p className="text-sm text-slate-300">International compliance</p>
                <p className="mt-2 text-base font-semibold text-white">
                  Supports GST, VAT, and multi-currency settlement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="px-6 lg:px-16">
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Create your profile",
                description:
                  "Complete ID verification, add payment details, and set your preferences.",
              },
              {
                title: "Match with riders",
                description:
                  "Search or post rides. Our algorithm suggests optimal pickup points.",
              },
              {
                title: "Ride with confidence",
                description:
                  "Track your journey, use in-app chat, and earn ratings after every trip.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="community" className="px-6 pb-16 lg:px-16">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 lg:p-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  Community powered
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  Build safer commutes together.
                </h2>
                <p className="text-slate-300">
                  Join a trusted community with clear standards, safety onboarding, and
                  rewards for consistent, courteous riders.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-300">
                  Download app
                </button>
                <button className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-white hover:border-emerald-400">
                  Talk to sales
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
