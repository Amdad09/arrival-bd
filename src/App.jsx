import { useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import {
  ArrowRight, ArrowLeft, Check, ChevronDown, CircleHelp, Clock3, Compass,
  ExternalLink, Globe2, MapPin, Menu, Plane, ShieldCheck, Smartphone,
  WalletCards, X, Siren, CarFront, Hotel, Info, Sparkles
} from "lucide-react";

const transportOptions = [
  {
    id: "rideshare",
    title: "Ride-sharing",
    icon: CarFront,
    price: "Approximate — verify in app",
    time: "Varies with traffic",
    fit: "Good for most visitors",
    note: "Confirm the driver, vehicle and destination before getting in."
  },
  {
    id: "private",
    title: "Pre-arranged car",
    icon: ShieldCheck,
    price: "Varies by provider",
    time: "Depends on traffic",
    fit: "Best for a smoother arrival",
    note: "Use a provider you booked in advance and verify the pickup details."
  },
  {
    id: "taxi",
    title: "Airport taxi",
    icon: CarFront,
    price: "Confirm fare before travel",
    time: "Depends on traffic",
    fit: "Useful when arranged through an official channel",
    note: "Avoid accepting unsolicited offers. Confirm the fare and destination first."
  }
];

const sourceMeta = {
  airport: {
    name: "Hazrat Shahjalal International Airport",
    checked: "2026-08",
    href: "https://www.hsia.gov.bd/our-services"
  },
  emergency: {
    name: "Bangladesh National Portal",
    checked: "2026-08",
    href: "https://bangladesh.gov.bd/"
  }
};

const verifiedAirportFacts = [
  {
    title: "Free airport help desks",
    text: "HSIA says international arrival help desks provide information and guidance and operate 24/7.",
    source: "Hazrat Shahjalal International Airport",
    href: "https://www.hsia.gov.bd/our-services/free-help-desk-service-31"
  },
  {
    title: "Free Wi-Fi",
    text: "HSIA lists free Wi-Fi at designated locations in the airport.",
    source: "Hazrat Shahjalal International Airport",
    href: "https://www.hsia.gov.bd/our-services"
  },
  {
    title: "SIM cards after arrival",
    text: "HSIA says SIM counters for several operators are available after customs in the arrival concourse.",
    source: "Hazrat Shahjalal International Airport",
    href: "https://hsia.gov.bd/our-services/other-service-52"
  },
  {
    title: "Currency exchange",
    text: "HSIA lists authorized bank and money-exchange booths for arriving passengers.",
    source: "Hazrat Shahjalal International Airport",
    href: "https://www.hsia.gov.bd/our-services"
  },
  {
    title: "Airport car rental",
    text: "HSIA lists car-rental service outside the gate area for arriving passengers.",
    source: "Hazrat Shahjalal International Airport",
    href: "https://www.hsia.gov.bd/transport-and-parking"
  }
];

const helpItems = [
  { title: "Emergency", text: "Use verified local emergency services when you need immediate help.", icon: Siren },
  { title: "Airport assistance", text: "Ask official airport staff for help if you are unsure where to go.", icon: Plane },
  { title: "Medical help", text: "For medical needs, contact a verified hospital or emergency service.", icon: ShieldCheck },
  { title: "Lost passport", text: "Contact your embassy or consulate and follow its emergency guidance.", icon: Globe2 },
  { title: "Lost phone", text: "Secure your accounts and ask your accommodation or official staff for local assistance.", icon: Smartphone },
  { title: "Transport problem", text: "Move to a safe public place and contact the relevant provider or official help.", icon: CarFront }
];

function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const nav = [
    ["/before-you-fly", "Before you fly"],
    ["/planner", "Plan your arrival"],
    ["/transport", "Transport"],
    ["/help", "Help"],
    ["/airport", "Airport essentials"],
    ["/about", "How it works"]
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 py-4 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-950 text-white">
              <Compass size={19} />
            </span>
            <span className="font-semibold tracking-tight">Arrive<span className="text-emerald-600">BD</span></span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} className={({isActive}) => `text-sm font-medium transition ${isActive ? "text-slate-950" : "text-slate-500 hover:text-slate-900"}`}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link to="/planner" className="btn-primary">Plan my arrival <ArrowRight size={16}/></Link>
          </div>

          <button className="md:hidden rounded-xl p-2 hover:bg-slate-100" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X/> : <Menu/>}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
            {nav.map(([to, label]) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-medium hover:bg-slate-50">{label}</Link>
            ))}
            <Link to="/planner" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full justify-center">Plan my arrival <ArrowRight size={16}/></Link>
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>ArriveBD — a focused arrival assistant for Bangladesh.</p>
          <p className="flex items-center gap-2"><Info size={15}/> Travel information can change. Verify important details before acting.</p>
        </div>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <div>
      <section className="hero-grid relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-28">
          <div>
            <div className="eyebrow"><span className="dot"/> Built for first-time visitors</div>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-.045em] text-slate-950 sm:text-6xl lg:text-7xl">
              Your first hours in Bangladesh, made easier.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              A simple arrival plan for getting connected, finding your way, choosing transport and knowing where to get help.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/planner" className="btn-primary px-6 py-3.5">Plan my arrival <ArrowRight size={18}/></Link>
              <Link to="/before-you-fly" className="btn-secondary px-6 py-3.5"><Check size={17}/> Before I fly</Link>
              <Link to="/help" className="btn-secondary px-6 py-3.5"><Siren size={17}/> I just landed</Link>
              <Link to="/about" className="btn-secondary px-6 py-3.5">How it works</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><Check size={15} className="text-emerald-600"/> Mobile-first</span>
              <span className="inline-flex items-center gap-2"><Check size={15} className="text-emerald-600"/> English-first</span>
              <span className="inline-flex items-center gap-2"><Check size={15} className="text-emerald-600"/> Source-aware</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-emerald-100/70 blur-2xl"/>
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
              <div className="bg-slate-950 p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Arrival plan</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Dhaka</span>
                </div>
                <p className="mt-8 text-2xl font-semibold">Welcome to Bangladesh.</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">Here’s what to do next.</p>
              </div>
              <div className="p-5">
                {[
                  ["Get connected", Smartphone, "SIM / Wi-Fi"],
                  ["Get some cash", WalletCards, "Keep some BDT"],
                  ["Choose your ride", CarFront, "Verify before travel"],
                  ["Head to your destination", MapPin, "Follow your plan"]
                ].map(([title, Icon, sub], i) => (
                  <div key={title} className="flex gap-4 border-b border-slate-100 py-4 last:border-0">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100"><Icon size={18}/></div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-700">{i+1}</span>
                        <p className="font-medium">{title}</p>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">The first few hours matter</p>
          <h2 className="section-title">Less searching. More knowing what to do next.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [Compass, "Arrive with confidence", "Turn a confusing arrival into a short, practical checklist."],
            [MapPin, "Find your way", "Understand the main transport choices before you step outside."],
            [CircleHelp, "Know where to get help", "Keep important help categories easy to find when you need them."]
          ].map(([Icon, title, text]) => (
            <div className="card" key={title}>
              <div className="icon-box"><Icon size={20}/></div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 lg:px-8">
        <div className="rounded-[2rem] bg-slate-950 p-8 text-white sm:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-medium text-emerald-300">Ready when you land</p>
              <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight">Build your arrival plan before the flight.</h2>
              <p className="mt-3 max-w-xl leading-7 text-slate-400">Enter a few details and get a simple sequence to follow.</p>
            </div>
            <Link to="/planner" className="btn-light">Start planning <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
    </div>
  );
}


function BeforeYouFly() {
  const [checked, setChecked] = useState([]);
  const toggle = (id) => setChecked((items) => items.includes(id) ? items.filter((x) => x !== id) : [...items, id]);

  const items = [
    ["passport", "Passport", "Make sure your passport is valid for your trip and keep a digital/offline copy of the important pages."],
    ["visa", "Visa / entry permission", "Check the Bangladesh entry rules that apply to your nationality and purpose of travel. Do not assume Visa on Arrival applies to everyone."],
    ["return", "Onward / return ticket", "Keep your onward or return booking accessible. Some entry routes can require proof of onward travel."],
    ["destination", "Destination details", "Save your hotel, host or destination address and phone number offline before boarding."],
    ["money", "Payment backup", "Prepare a practical payment backup. If you rely on Visa on Arrival, check the official entry requirements for the payment/funds rules that apply to you."],
    ["offline", "Offline essentials", "Save your booking, passport copy, emergency information and important contact details so you can access them without mobile data."]
  ];

  const progress = Math.round((checked.length / items.length) * 100);

  return (
    <PageShell
      kicker="Before you fly"
      title="Remove the stressful unknowns before landing."
      subtitle="This is a preparation checklist—not a visa decision. Always use the relevant official authority for entry requirements."
    >
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-300">Readiness</p>
              <h2 className="mt-2 text-2xl font-semibold">{progress}% prepared</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">Tick the things you have already prepared. The checklist is saved only for this visit.</p>
            </div>
            <div className="w-full sm:w-48">
              <div className="h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-emerald-400 transition-all" style={{width: `${progress}%`}}/>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          {items.map(([id, title, text]) => {
            const active = checked.includes(id);
            return (
              <button
                type="button"
                key={id}
                onClick={() => toggle(id)}
                className={`w-full rounded-2xl border p-5 text-left transition ${active ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-white hover:border-slate-300"}`}
              >
                <div className="flex gap-4">
                  <div className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border ${active ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-transparent"}`}>
                    <Check size={15}/>
                  </div>
                  <div>
                    <h3 className={`font-semibold ${active ? "text-emerald-950" : "text-slate-900"}`}>{title}</h3>
                    <p className={`mt-1 text-sm leading-6 ${active ? "text-emerald-900/70" : "text-slate-500"}`}>{text}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex gap-3">
            <ShieldCheck size={19} className="mt-0.5 shrink-0 text-amber-700"/>
            <div>
              <h3 className="font-semibold text-amber-950">Entry rules need nationality-specific checking</h3>
              <p className="mt-2 text-sm leading-6 text-amber-900/75">
                Bangladesh's Special Branch publishes Visa on Arrival information and eligibility requirements. Those rules are not universal, so ArriveBD should ask nationality and trip purpose before giving a personalized visa result.
              </p>
              <a href="https://voa.specialbranch.gov.bd/public/voa-info.html" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-950 hover:underline">
                Official Visa on Arrival information <ExternalLink size={14}/>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/planner" className="btn-primary">I’m ready to plan arrival <ArrowRight size={17}/></Link>
          <Link to="/airport" className="btn-secondary">See airport essentials <Plane size={16}/></Link>
        </div>
      </div>
    </PageShell>
  );
}

function Planner() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    airport: "Hazrat Shahjalal International Airport (DAC)",
    date: "",
    time: "",
    destination: "",
    traveler: "first-time",
    arrivalStyle: "normal",
    notes: ""
  });

  const update = (key) => (e) => setForm({...form, [key]: e.target.value});
  const next = () => setStep((x) => Math.min(3, x + 1));
  const back = () => setStep((x) => Math.max(1, x - 1));

  const submit = (e) => {
    e.preventDefault();
    if (!form.date || !form.time || !form.destination) return;
    sessionStorage.setItem("arrivalPlan", JSON.stringify(form));
    navigate("/plan");
  };

  return (
    <PageShell
      kicker="Plan your arrival"
      title="Tell us what your arrival looks like."
      subtitle="A few details let ArriveBD prioritize the steps that matter most to you."
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-center gap-2">
          {[1,2,3].map((n) => (
            <div key={n} className={`h-1.5 flex-1 rounded-full ${n <= step ? "bg-slate-950" : "bg-slate-200"}`}/>
          ))}
        </div>

        <form onSubmit={submit} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-9">
          {step === 1 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-700">Step 1 of 3</p>
              <h2 className="mt-3 text-2xl font-semibold">When are you arriving?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">This helps us understand whether you may be arriving during a quieter or more demanding time.</p>
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <Field label="Arrival airport">
                  <select value={form.airport} onChange={update("airport")} className="input">
                    <option>Hazrat Shahjalal International Airport (DAC)</option>
                    <option>Shah Amanat International Airport (CGP)</option>
                    <option>Osmani International Airport (ZYL)</option>
                  </select>
                </Field>
                <Field label="Arrival date">
                  <input type="date" value={form.date} onChange={update("date")} className="input" required />
                </Field>
                <Field label="Arrival time">
                  <input type="time" value={form.time} onChange={update("time")} className="input" required />
                </Field>
                <Field label="Arrival situation">
                  <select value={form.arrivalStyle} onChange={update("arrivalStyle")} className="input">
                    <option value="normal">Normal arrival</option>
                    <option value="late">Late / tired arrival</option>
                    <option value="family">Travelling with family</option>
                  </select>
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-700">Step 2 of 3</p>
              <h2 className="mt-3 text-2xl font-semibold">Where are you going?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Use a hotel, neighborhood or city. We will keep the plan simple rather than pretending to know live route conditions.</p>
              <div className="mt-7 grid gap-6">
                <Field label="Destination" hint="Hotel, neighborhood or city">
                  <input value={form.destination} onChange={update("destination")} className="input" placeholder="e.g. Gulshan 2, Dhaka" required />
                </Field>
                <Field label="Is this your first visit?">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ["first-time", "Yes — first time", "Give me the basics."],
                      ["experienced", "No — I have visited", "Keep it more concise."]
                    ].map(([value, title, sub]) => (
                      <label key={value} className={`cursor-pointer rounded-2xl border p-4 transition ${form.traveler === value ? "border-slate-950 bg-slate-50" : "border-slate-200 hover:border-slate-300"}`}>
                        <input className="sr-only" type="radio" name="traveler" value={value} checked={form.traveler === value} onChange={update("traveler")} />
                        <span className="font-semibold text-sm">{title}</span>
                        <span className="mt-1 block text-xs text-slate-500">{sub}</span>
                      </label>
                    ))}
                  </div>
                </Field>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-700">Step 3 of 3</p>
              <h2 className="mt-3 text-2xl font-semibold">Anything we should know?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Optional context can help make the plan more useful.</p>
              <div className="mt-7">
                <Field label="Notes" hint="Optional">
                  <textarea value={form.notes} onChange={update("notes")} className="input min-h-32 resize-none" placeholder="e.g. I have a lot of luggage, I am travelling with children, or I need a simple plan..." />
                </Field>
              </div>
              <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                <strong className="text-slate-900">Your plan will prioritize:</strong> connectivity, cash/payment readiness, transport choice, verification and reaching your destination.
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            {step === 1 ? <Link to="/" className="btn-secondary">Back</Link> : <button type="button" onClick={back} className="btn-secondary"><ArrowLeft size={16}/> Back</button>}
            {step < 3 ? (
              <button type="button" onClick={next} className="btn-primary">Continue <ArrowRight size={17}/></button>
            ) : (
              <button className="btn-primary" disabled={!form.date || !form.time || !form.destination}>Create my plan <ArrowRight size={17}/></button>
            )}
          </div>
        </form>
      </div>
    </PageShell>
  );
}

function Plan() {
  const stored = sessionStorage.getItem("arrivalPlan");
  const data = stored ? JSON.parse(stored) : {
    destination: "your destination",
    airport: "Dhaka airport",
    time: "your arrival time",
    traveler: "first-time",
    arrivalStyle: "normal",
    notes: ""
  };

  const late = data.arrivalStyle === "late";
  const first = data.traveler === "first-time";

  const steps = [
    [Smartphone, "Get connected", "Make sure you have a way to get online before leaving the airport. Keep your accommodation details available offline too.", "Connectivity"],
    [WalletCards, "Get some Bangladeshi cash", "Keep some local cash available for situations where cards or apps may not work. Use authorized exchange facilities when available.", "Money"],
    [CarFront, late ? "Prioritize a clearly identified ride" : "Choose your ride", late ? "Because you are arriving late or tired, prioritize a clearly identified or pre-arranged option over a small saving." : "Compare your practical options and choose one you understand. Avoid accepting unsolicited transport offers.", "Transport"],
    [ShieldCheck, "Verify before you travel", "Check the vehicle and driver details against your booking or arranged pickup. If something feels wrong, step back and seek official help.", "Safety"],
    [MapPin, "Head to your destination", `Your destination is ${data.destination || "your chosen location"}. Keep the address and contact details accessible on your phone.`, "Destination"]
  ];

  return (
    <PageShell kicker="Your arrival plan" title={first ? "Welcome. Here’s your next move." : "Welcome back. Here’s the short version."} subtitle={`Arriving at ${data.airport} around ${data.time}.`}>
      <div className="mx-auto max-w-3xl">
        {late && (
          <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <div className="flex gap-3"><Clock3 size={18} className="mt-0.5 shrink-0"/><p><strong>Late arrival:</strong> we moved transport verification higher in priority. Keep your phone charged and your destination details ready.</p></div>
          </div>
        )}

        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <div className="flex gap-3"><Sparkles size={18} className="mt-0.5 shrink-0"/><p><strong>Keep it simple:</strong> follow these steps in order. Important information should always be verified before you act.</p></div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
          {steps.map(([Icon, title, text, tag], i) => (
            <div className="relative flex gap-5 border-b border-slate-100 p-6 last:border-0 sm:p-8" key={title}>
              <div className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-slate-950 text-white"><Icon size={19}/></div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Step {i+1}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">{tag}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link to="/transport" className="card group">
            <CarFront size={20}/>
            <h3 className="mt-4 font-semibold">View transport options</h3>
            <p className="mt-1 text-sm text-slate-500">See what to consider before choosing a ride.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Explore <ArrowRight size={15} className="transition group-hover:translate-x-1"/></span>
          </Link>
          <Link to="/help" className="card group">
            <CircleHelp size={20}/>
            <h3 className="mt-4 font-semibold">I need help</h3>
            <p className="mt-1 text-sm text-slate-500">Find the right help category quickly.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Open help center <ArrowRight size={15} className="transition group-hover:translate-x-1"/></span>
          </Link>
        </div>

        <div className="mt-6 text-xs text-slate-400">
          <a href={sourceMeta.airport.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-slate-600">
            Airport service source · checked {sourceMeta.airport.checked} <ExternalLink size={12}/>
          </a>
        </div>
      </div>
    </PageShell>
  );
}

function Transport() {
  const [destination, setDestination] = useState("");
  const [arrival, setArrival] = useState("first-time");

  const recommendation = destination
    ? "Start with a pre-arranged or clearly identified car option, then compare it with a ride-sharing option if you have reliable connectivity."
    : "Choose your destination first to get a more useful starting recommendation.";

  return (
    <PageShell
      kicker="Transport decision guide"
      title="Choose your ride with a simple decision."
      subtitle="We are not trying to sell you a ride. We help you understand the trade-offs before you leave the airport."
    >
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Where are you going?" hint="Optional">
              <input
                className="input"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Gulshan 2, Dhaka"
              />
            </Field>
            <Field label="What describes you best?">
              <select className="input" value={arrival} onChange={(e) => setArrival(e.target.value)}>
                <option value="first-time">First time in Bangladesh</option>
                <option value="experienced">I have visited before</option>
                <option value="late">I am arriving late / tired</option>
              </select>
            </Field>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-300">Starting recommendation</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{recommendation}</p>
            {arrival === "late" && (
              <p className="mt-3 text-xs leading-5 text-slate-400">
                If you are tired or arriving late, prioritize a clearly identified, pre-arranged option over saving a small amount of money.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-5">
          {transportOptions.map(({id, title, icon: Icon, price, time, fit, note}) => (
            <div className="card p-6 sm:p-7" key={id}>
              <div className="flex flex-col gap-6 sm:flex-row">
                <div className="icon-box shrink-0"><Icon size={21}/></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{title}</h3>
                      <p className="mt-1 text-sm text-slate-500">{fit}</p>
                    </div>
                    <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">Verify before travel</span>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <InfoRow icon={WalletCards} label="Cost" value={price}/>
                    <InfoRow icon={Clock3} label="Time" value={time}/>
                  </div>
                  <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                    <strong className="text-slate-900">Before you go:</strong> {note}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-emerald-200 bg-emerald-50 p-6">
          <div className="flex gap-3">
            <ShieldCheck className="shrink-0 text-emerald-700" size={20}/>
            <div>
              <h3 className="font-semibold text-emerald-950">One official option to know about</h3>
              <p className="mt-2 text-sm leading-6 text-emerald-900/75">
                HSIA says an airport car-rental service is available for arriving passengers and that fare information is based on time and distance.
                The airport also publishes information about a shuttle bus service.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a className="btn-secondary" href="https://www.hsia.gov.bd/our-services/car-rental-service-43" target="_blank" rel="noreferrer">
                  Airport car rental <ExternalLink size={14}/>
                </a>
                <a className="btn-secondary" href="https://www.hsia.gov.bd/our-services/shuttle-bus-51" target="_blank" rel="noreferrer">
                  Airport shuttle <ExternalLink size={14}/>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="font-semibold">Before you enter any vehicle</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Match the vehicle and driver with your booking or arranged pickup.",
              "Confirm the destination before starting.",
              "Keep your phone charged and destination details accessible.",
              "If the situation feels wrong, step away and seek official help."
            ].map((x) => (
              <div key={x} className="flex gap-2 text-sm leading-6 text-slate-600">
                <Check size={16} className="mt-1 shrink-0 text-emerald-600"/>{x}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-400">
          Source-backed airport details are linked to HSIA. This product does not present live fares, live availability or guaranteed travel times.
        </p>
      </div>
    </PageShell>
  );
}


const officialHelp = [
  {
    title: "National Emergency Service",
    number: "999",
    description: "Bangladesh’s national emergency service. The national portal says it can provide police, fire service and ambulance assistance or related information.",
    source: "Bangladesh National Portal",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e89"
  },
  {
    title: "Fire Service",
    number: "102",
    description: "Bangladesh Fire Service and Civil Defence emergency hotline listed by Bangladesh Police and the national portal.",
    source: "Bangladesh Police",
    href: "https://www.police.gov.bd/en/hot_line_number"
  },
  {
    title: "Government information",
    number: "333",
    description: "Government information and services. The national portal says the service operates 24 hours.",
    source: "Bangladesh National Portal",
    href: "https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e89"
  }
];

function Help() {
  return (
    <PageShell
      kicker="Help center"
      title="Need help? Start with the right resource."
      subtitle="For emergencies, use official local emergency services. For everything else, use the relevant category below."
    >
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft sm:p-8">
          <div className="flex gap-4">
            <Siren className="mt-0.5 shrink-0 text-emerald-300" size={26}/>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-300">Immediate danger</p>
              <h2 className="mt-2 text-2xl font-semibold">National Emergency Service</h2>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="tel:999" className="inline-flex w-fit items-center gap-3 rounded-2xl bg-white px-5 py-3 text-slate-950">
                  <span className="text-2xl font-bold tracking-tight">999</span>
                  <span className="text-xs font-medium text-slate-500">Call emergency services</span>
                </a>
                <p className="max-w-xl text-sm leading-6 text-slate-400">
                  The Bangladesh National Portal says 999 can provide police, fire service and ambulance assistance or related information, and is available 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {officialHelp.map((item) => (
            <div className="card" key={item.number}>
              <div className="flex items-start justify-between gap-3">
                <div className="icon-box"><Siren size={19}/></div>
                <span className="text-2xl font-bold tracking-tight">{item.number}</span>
              </div>
              <h3 className="mt-5 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
              <a href={item.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-700">
                {item.source} <ExternalLink size={13}/>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {helpItems.slice(1).map(({title, text, icon: Icon}) => (
            <div className="card" key={title}>
              <div className="icon-box"><Icon size={20}/></div>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              <Link to={title === "Airport assistance" ? "/airport" : "/about"} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-emerald-700">
                View guidance <ArrowRight size={14}/>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-400">
          <strong className="text-slate-600">Source policy:</strong> Official numbers and procedures can change. The production app should re-check authoritative sources and display the last verification date.
        </div>
      </div>
    </PageShell>
  );
}

function Airport() {
  return (
    <PageShell
      kicker="Airport essentials"
      title="Useful things you can rely on at Dhaka airport."
      subtitle="These facts are sourced from the official Hazrat Shahjalal International Airport website. Always re-check before travel."
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-emerald-950">
          <div className="flex gap-3">
            <ShieldCheck size={19} className="mt-0.5 shrink-0 text-emerald-700"/>
            <p><strong>Verified-source principle:</strong> ArriveBD should prefer official sources for airport procedures and services instead of copying uncertain travel advice.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {verifiedAirportFacts.map((item) => (
            <article className="card" key={item.title}>
              <div className="icon-box"><Check size={19}/></div>
              <h2 className="mt-5 font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-emerald-700"
              >
                Official source <ExternalLink size={13}/>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex gap-4">
            <Plane className="mt-0.5 shrink-0" size={21}/>
            <div>
              <h2 className="font-semibold">Arrival mindset</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                You do not need to solve everything at once. First get connected, keep your destination details available,
                then choose your transport. If you are unsure inside the airport, the official help desk is a sensible first stop.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-400">
          Source pages were checked during development. Production should store a verification timestamp and re-check
          source content regularly.
        </p>
      </div>
    </PageShell>
  );
}

function About() {
  return (
    <PageShell kicker="How it works" title="A calmer way to arrive." subtitle="ArriveBD is intentionally focused: help first-time visitors make better decisions during their first few hours in Bangladesh.">
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [1, "Tell us your arrival", "Airport, time and destination are enough to start."],
            [2, "Get a practical sequence", "The plan turns scattered travel advice into a small set of next steps."],
            [3, "Know where to look", "Transport and help resources stay one tap away."]
          ].map(([n,t,d]) => (
            <div className="card" key={n}>
              <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-sm font-semibold text-white">{n}</div>
              <h3 className="mt-6 font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft sm:p-9">
          <h2 className="text-xl font-semibold">Built around trust</h2>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            Travel information changes. A serious product should never hide uncertainty behind confident-looking numbers.
            The production version of ArriveBD should connect each important fact to an authoritative source, show when it was last verified,
            and make it clear when information is approximate.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {["Official sources first", "Clear verification dates", "No invented prices or phone numbers", "Mobile-first emergency access"].map(x => (
              <div className="flex items-center gap-2 text-sm font-medium" key={x}><Check size={16} className="text-emerald-600"/>{x}</div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function PageShell({kicker, title, subtitle, children}) {
  return (
    <section className="px-5 py-14 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="section-kicker">{kicker}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-.035em] sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

function Field({label, hint, children}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-sm font-semibold">
        {label}
        {hint && <span className="font-normal text-slate-400">{hint}</span>}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function InfoRow({icon: Icon, label, value}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">
      <Icon size={17} className="mt-0.5 text-slate-400"/>
      <div><p className="text-xs text-slate-400">{label}</p><p className="mt-0.5 text-sm font-medium">{value}</p></div>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/before-you-fly" element={<BeforeYouFly/>}/>
        <Route path="/planner" element={<Planner/>}/>
        <Route path="/plan" element={<Plan/>}/>
        <Route path="/transport" element={<Transport/>}/>
        <Route path="/help" element={<Help/>}/>
        <Route path="/airport" element={<Airport/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="*" element={<Home/>}/>
      </Routes>
    </Layout>
  );
}
