import React from 'react';

const Lotus = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2 C12 2 10 7 12 12 C14 7 12 2 12 2Z" stroke="#A8926E" strokeWidth="0.8" fill="none" opacity="0.5"/>
    <path d="M22 12 C22 12 17 10 12 12 C17 14 22 12 22 12Z" stroke="#A8926E" strokeWidth="0.8" fill="none" opacity="0.5"/>
    <path d="M12 22 C12 22 14 17 12 12 C10 17 12 22 12 22Z" stroke="#A8926E" strokeWidth="0.8" fill="none" opacity="0.5"/>
    <path d="M2 12 C2 12 7 14 12 12 C7 10 2 12 2 12Z" stroke="#A8926E" strokeWidth="0.8" fill="none" opacity="0.5"/>
    <circle cx="12" cy="12" r="1.5" stroke="#A8926E" strokeWidth="0.8" fill="none" opacity="0.5"/>
  </svg>
);

const Stars = ({ n = 5 }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: n }).map((_, i) => (
      <span key={i} className="text-[#E8C84A] text-sm">★</span>
    ))}
  </div>
);

export default function NanaThai() {
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });
  const [sent, setSent] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = ['Menu', 'Over ons', 'Openingsuren', 'Contact'];
  const navIds = ['menu', 'about', 'hours', 'contact'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const today = new Date().getDay();
  const hours = [
    { day: 'Maandag', time: 'Gesloten', idx: 1 },
    { day: 'Dinsdag', time: '11:30 – 14:30 / 17:30 – 21:30', idx: 2 },
    { day: 'Woensdag', time: '11:30 – 14:30 / 17:30 – 21:30', idx: 3 },
    { day: 'Donderdag', time: '11:30 – 14:30 / 17:30 – 21:30', idx: 4 },
    { day: 'Vrijdag', time: '11:30 – 14:30 / 17:30 – 22:00', idx: 5 },
    { day: 'Zaterdag', time: '12:00 – 22:00', idx: 6 },
    { day: 'Zondag', time: '12:00 – 21:00', idx: 0 },
  ];

  return (
    <div className="bg-[#1A1208] text-[#F5EDD8] font-sans" style={{ fontFamily: "'Nunito', sans-serif" }}>
      {/* NAV */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#1A1208]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="text-2xl text-[#D4813A]" style={{ fontFamily: "'Playfair Display', serif" }}>Nana Thai</a>
          <div className="hidden md:flex gap-8">
            {nav.map((item, i) => (
              <a key={item} href={`#${navIds[i]}`} className="text-[#A8926E] hover:text-[#F5EDD8] text-sm tracking-wide transition-colors duration-200">{item}</a>
            ))}
          </div>
          <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            <span className={`block w-6 h-0.5 bg-[#F5EDD8] transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}/>
            <span className={`block w-6 h-0.5 bg-[#F5EDD8] transition-all duration-300 ${open ? 'opacity-0' : ''}`}/>
            <span className={`block w-6 h-0.5 bg-[#F5EDD8] transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}/>
          </button>
        </div>
        {open && (
          <div className="md:hidden bg-[#1A1208]/98 backdrop-blur-md px-6 py-8 flex flex-col gap-6 border-t border-[#A8926E]/20">
            {nav.map((item, i) => (
              <a key={item} href={`#${navIds[i]}`} onClick={() => setOpen(false)} className="text-[#F5EDD8] text-lg">{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center py-32 px-6">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1920&q=85" alt="Nana Thai Cafe" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#1A1208]"/>
        </div>
        <div className="relative max-w-6xl mx-auto w-full text-center md:text-left">
          <h1 className="text-6xl md:text-8xl font-bold text-[#F5EDD8] mb-6 leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>Thailand aan zee</h1>
          <p className="text-lg md:text-xl text-[#A8926E] max-w-xl mb-10 mx-auto md:mx-0">Huisgemaakt Thais eten, een warm welkom en altijd gezelschap — midden in Oostende.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#menu" className="bg-[#D4813A] hover:bg-[#C07030] text-[#1A1208] font-semibold text-sm tracking-wide py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#D4813A]/30 hover:scale-105 text-center">Bekijk het menu</a>
            <a href="#contact" className="border border-[#D4813A] text-[#D4813A] hover:bg-[#D4813A]/10 font-semibold text-sm tracking-wide py-4 px-8 rounded-full transition-all duration-300 text-center">Kom langs</a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-xs text-[#A8926E] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#A8926E] to-transparent animate-pulse"/>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=900&q=85" alt="Nana's keuken" className="rounded-2xl object-cover w-full h-[500px]"/>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Lotus size={20}/>
              <span className="text-[#A8926E] text-sm tracking-widest uppercase">Over Nana</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-normal italic text-[#F5EDD8] mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>Een plek waar iedereen welkom is</h2>
            <p className="text-[#A8926E] leading-relaxed mb-6">Nana Thai is geen keten en geen concept — het is gewoon mijn keuken, open voor iedereen. Ik kook zoals ik thuis ook kook: vers van de pan, met kruiden die ik zelf gebruik en smaken die echt zijn. Geen pakjes, geen shortcuts.</p>
            <p className="text-[#A8926E] leading-relaxed mb-8">Of je nu alleen langskomt voor een kom soep of met een tafel vol vrienden aanschuift — je bent welkom. En als je hulp nodig hebt met het menu, vraag maar, ik sta er voor je.</p>
            <blockquote className="border-l-2 border-[#D4813A] pl-6 bg-[#2C1F0E] rounded-r-2xl py-5 pr-6">
              <div className="flex items-center gap-2 mb-3"><Lotus size={16}/></div>
              <p className="text-[#F5EDD8] italic text-lg leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }}>"Kook ik voor jou zoals ik voor mijn familie kook — dat is de enige manier die ik ken."</p>
              <cite className="text-[#A8926E] text-sm mt-3 block not-italic">— Nana</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6 bg-[#2C1F0E]/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4"><Lotus size={20}/></div>
            <h2 className="text-4xl font-normal text-[#F5EDD8]" style={{ fontFamily: "'Playfair Display', serif" }}>Altijd een reden om langs te komen</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🍜', title: 'Eten ter plaatse', desc: 'Gezellig aanschuiven in een warm, sfeervol hoekje van Oostende. Lunch of diner — je bent welkom.' },
              { icon: '📦', title: 'Meenemen', desc: 'Vers van de pan, rechtstreeks in je tas. Bestel op voorhand of kom gewoon binnen.' },
              { icon: '☕', title: 'Koffie & dranken', desc: 'Thaise ijskoffie, frisse drankjes of gewoon een glas water — ook als je even wil bijkomen.' },
            ].map(s => (
              <div key={s.title} className="bg-[#2C1F0E] rounded-2xl p-8 border border-[#A8926E]/20 hover:border-[#D4813A]/40 transition-all duration-300 shadow-md hover:shadow-xl">
                <span className="text-4xl mb-5 block">{s.icon}</span>
                <h3 className="text-xl font-bold text-[#F5EDD8] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{s.title}</h3>
                <p className="text-[#A8926E] leading-relaxed text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU HIGHLIGHT */}
      <section id="menu" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4"><Lotus size={20}/></div>
            <h2 className="text-4xl font-normal text-[#F5EDD8]" style={{ fontFamily: "'Playfair Display', serif" }}>Vers, echt, thuis</h2>
            <p className="text-[#A8926E] mt-3">Wat er uit mijn keuken komt</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'Streetfood', name: 'Pad Thai', desc: 'Rijstnoedels gebakken met garnalen of tofu, tamarinde, ei en geroosterde pinda\'s. Zoals het hoort.' },
              { label: 'Soepen', name: 'Tom Yum', desc: 'Pittige citroengrassoep met champignons en garnalen — warm van binnen, ook op een koude Oostendse dag.' },
              { label: "Curry's", name: 'Groene curry', desc: 'Romige kokosmelk, verse groene chilipasta en seizoensgroenten. Pittig of mild — jij kiest.' },
            ].map(m => (
              <div key={m.name} className="bg-[#2C1F0E] rounded-2xl p-8 border border-[#A8926E]/20 hover:border-[#D4813A]/40 transition-all duration-300 shadow-md hover:shadow-xl">
                <span className="text-xs text-[#D4813A] tracking-widest uppercase font-semibold mb-3 block">{m.label}</span>
                <h3 className="text-2xl font-bold text-[#E8C84A] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{m.name}</h3>
                <p className="text-[#A8926E] text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="#contact" className="bg-[#D4813A] hover:bg-[#C07030] text-[#1A1208] font-semibold text-sm tracking-wide py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#D4813A]/30 hover:scale-105 inline-block">Volledig menu bekijken</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-[#2C1F0E]/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-5xl font-bold text-[#E8C84A]" style={{ fontFamily: "'Playfair Display', serif" }}>4.4</span>
              <div className="flex flex-col items-start gap-1"><Stars/><span className="text-[#A8926E] text-xs">39 Google-reviews</span></div>
            </div>
            <h2 className="text-4xl font-normal text-[#F5EDD8] mt-4" style={{ fontFamily: "'Playfair Display', serif" }}>Wat mensen zeggen</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { text: 'Het lekkerste Thaise eten dat ik ooit heb gehad in België. Nana is super vriendelijk en de Tom Yum is verslavend goed.', name: 'Sarah' },
              { text: 'Klein, gezellig en echt. Je merkt meteen dat er met zorg wordt gekookt. Ik kom hier elke week terug.', name: 'Pieter' },
              { text: 'Eindelijk een Thais restaurant zonder neplachtigheid. Alles smaakt zoals het hoort. Een warm hoekje in Oostende.', name: 'Lena' },
            ].map(t => (
              <div key={t.name} className="bg-[#2C1F0E] rounded-2xl p-8 border border-[#A8926E]/20 hover:border-[#D4813A]/40 transition-all duration-300 shadow-md hover:shadow-xl">
                <Stars/><p className="text-[#F5EDD8] text-sm leading-relaxed mt-4 mb-6 italic">"{t.text}"</p>
                <span className="text-[#A8926E] text-sm font-semibold">— {t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPENING HOURS */}
      <section id="hours" className="py-24 px-6">
        <div className="max-w-lg mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><Lotus size={20}/></div>
          <h2 className="text-4xl font-normal text-[#F5EDD8] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Wanneer je langs kan komen</h2>
          <p className="text-[#A8926E] text-sm mb-10">Controleer altijd even de actuele uren — soms veranderen ze. Bel of stuur een berichtje bij twijfel.</p>
          <div className="bg-[#2C1F0E] rounded-2xl p-8 border border-[#A8926E]/20">
            {hours.map(h => (
              <div key={h.day} className={`flex justify-between items-center py-3 border-b border-[#A8926E]/10 last:border-0 ${h.idx === today ? 'text-[#E8C84A]' : 'text-[#A8926E]'}`}>
                <span className={`font-semibold text-sm ${h.idx === today ? 'text-[#E8C84A]' : 'text-[#F5EDD8]'}`}>{h.day}{h.idx === today && <span className="ml-2 text-xs bg-[#D4813A]/20 text-[#D4813A] px-2 py-0.5 rounded-full">Vandaag</span>}</span>
                <span className="text-sm">{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-[#2C1F0E]/40">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-4"><Lotus size={20}/></div>
            <h2 className="text-4xl font-normal text-[#F5EDD8] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Stuur een berichtje</h2>
            <p className="text-[#A8926E] mb-8 text-sm">Vragen over het menu, een tafel reserveren of gewoon gedag zeggen — ik lees alles.</p>
            {sent ? (
              <div className="bg-[#D4813A]/10 border border-[#D4813A]/30 rounded-2xl p-8 text-[#F5EDD8]">
                <span className="text-2xl mb-3 block">🙏</span>
                <p>Bedankt voor je berichtje! Ik kom zo snel mogelijk bij je terug.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input className="bg-[#2C1F0E] border border-[#A8926E]/30 focus:border-[#D4813A] text-[#F5EDD8] placeholder-[#A8926E] rounded-xl px-5 py-3 w-full outline-none transition-colors duration-200" placeholder="Jouw naam" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required/>
                <input type="email" className="bg-[#2C1F0E] border border-[#A8926E]/30 focus:border-[#D4813A] text-[#F5EDD8] placeholder-[#A8926E] rounded-xl px-5 py-3 w-full outline-none transition-colors duration-200" placeholder="E-mailadres" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required/>
                <textarea rows={5} className="bg-[#2C1F0E] border border-[#A8926E]/30 focus:border-[#D4813A] text-[#F5EDD8] placeholder-[#A8926E] rounded-xl px-5 py-3 w-full outline-none transition-colors duration-200 resize-none" placeholder="Je bericht..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} required/>
                <button type="submit" className="bg-[#D4813A] hover:bg-[#C07030] text-[#1A1208] font-semibold text-sm tracking-wide py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-[#D4813A]/30 hover:scale-105 w-fit">Verstuur</button>
              </form>
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#F5EDD8] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Hoe vind je ons</h3>
            <div className="bg-[#2C1F0E] rounded-2xl p-6 border border-[#A8926E]/20 mb-6">
              <p className="text-[#F5EDD8] font-semibold mb-1">Nana Thai Cafe</p>
              <p className="text-[#A8926E] text-sm">Sint-Franciscusstraat 2</p>
              <p className="text-[#A8926E] text-sm">8400 Oostende, België</p>
              <div className="flex items-center gap-1 mt-3"><Stars n={4}/><span className="text-[#A8926E] text-xs ml-1">4.4/5 · 39 reviews</span></div>
            </div>
            <div className="rounded-2xl overflow-hidden h-64 border border-[#A8926E]/20">
              <iframe title="Nana Thai locatie" width="100%" height="100%" loading="lazy" style={{ border: 0 }} src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU3Msc&q=Sint-Franciscusstraat+2,+8400+Oostende,+Belgium"/>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 bg-[#1A1208] border-t border-[#A8926E]/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-2xl text-[#D4813A]" style={{ fontFamily: "'Playfair Display', serif" }}>Nana Thai</span>
          <div className="flex gap-8">
            {nav.map((item, i) => (
              <a key={item} href={`#${navIds[i]}`} className="text-[#A8926E] hover:text-[#F5EDD8] text-sm transition-colors duration-200">{item}</a>
            ))}
          </div>
          <div className="text-right text-sm text-[#A8926E]">
            <p>Sint-Franciscusstraat 2, Oostende</p>
            <p className="mt-1">★ 4.4/5 op Google · 39 reviews</p>
            <p className="mt-1 text-xs opacity-60">© {new Date().getFullYear()} Nana Thai Cafe</p>
          </div>
        </div>
      </footer>
    </div>
  );
}