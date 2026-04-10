'use client';

export default function Home() {
  return (
    <main className="min-h-screen font-sans bg-surface text-on-surface" style={{ fontFamily: '"Manrope", sans-serif' }}>

      {/* ── TOP NAVIGATION ── */}
      <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/10 shadow-[0px_1px_40px_rgba(15,17,42,0.04)]">
        <div className="flex justify-between items-center px-8 py-5 max-w-[1440px] mx-auto text-sm tracking-wide">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #131b2e, #2c3e5e)' }}>
              <span className="material-symbols-outlined text-sm" style={{ color: '#e2c380', fontSize: '16px' }}>spa</span>
            </div>
            <span className="text-xl font-bold tracking-tighter" style={{ color: '#131b2e' }}>ARCHITECTURAL CURATOR</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a className="nav-link" href="#process">Our Process</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#why-us">Why Us</a>
            <a className="nav-link" href="#case-studies">Case Studies</a>
          </div>
          <a
            className="px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: '#131b2e', color: '#ffffff' }}
            href="#"
          >
            Book a Free Strategy Call
          </a>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section className="pt-48 pb-32 px-8 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          {/* Label chip */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border" style={{ backgroundColor: '#e9e8e5', borderColor: 'rgba(198,198,205,0.15)' }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#e2c380' }}></span>
            <span className="text-xs uppercase tracking-[0.2em]" style={{ color: '#505f76' }}>Aesthetic Clinic Growth Niche</span>
          </div>

          {/* H1 */}
          <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.1] tracking-tight" style={{ color: '#131b2e', fontFamily: '"Manrope", sans-serif' }}>
            We Help Aesthetic Clinics Get{' '}
            <span style={{ color: '#C6A969' }}>More Booked</span>{' '}
            Consultations.
          </h1>

          <p className="text-xl leading-relaxed max-w-xl" style={{ color: '#505f76' }}>
            The Architectural Curator of clinic growth. We architect high-performance Meta and Google Ad systems that turn passive scrollers into confirmed patient arrivals.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              className="px-8 py-5 rounded-xl font-bold text-lg transition-all hover:opacity-90"
              style={{ backgroundColor: '#e2c380', color: '#251a00', boxShadow: '0 10px 30px rgba(226,195,128,0.25)' }}
            >
              Book a Free Strategy Call
            </button>
            <button
              className="px-8 py-5 rounded-xl font-bold text-lg transition-all hover:opacity-90 border"
              style={{ backgroundColor: '#ffffff', color: '#131b2e', borderColor: 'rgba(198,198,205,0.3)' }}
            >
              Get Free Audit
            </button>
          </div>
        </div>

        {/* Hero card widget */}
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-64 h-64 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(226,195,128,0.10)' }}></div>
          <div className="relative rounded-2xl p-6 border tonal-elevation" style={{ backgroundColor: '#ffffff', borderColor: 'rgba(198,198,205,0.10)' }}>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-5 rounded-xl" style={{ backgroundColor: '#f4f3f0' }}>
                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#505f76' }}>New Leads</p>
                <p className="text-3xl font-bold" style={{ color: '#131b2e' }}>+142%</p>
              </div>
              <div className="p-5 rounded-xl" style={{ backgroundColor: '#f4f3f0' }}>
                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#505f76' }}>CPA</p>
                <p className="text-3xl font-bold" style={{ color: '#C6A969' }}>-38%</p>
              </div>
            </div>
            <img
              className="w-full h-64 object-cover rounded-xl mb-4"
              alt="Modern high-end medical clinic interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1wEG1is2aNsRWmxNGk6jqSKkOqfsFy67O_uHMRQORaQtLExHh7FO0-mv9hiwDrh0yb0E0__rphWxgH_SPyoBQLUlHkQsqSAMynKAYMrtTlp_LDTXBNKgLlmlOUUWaiyJBofMA_NKHi1otvuTWUIBPm8Xqs2k3A_IqKWHJ70nDdMtJNrBZCR0IzeY5WgNHk7F4_0DrRBMowkjNyBMYgBxDVoqQETrcuEWGidpSdRcjmUl9O1vz3olPXtFEpy7wy-0mWwP_a-ib-QEU"
            />
            <div className="flex items-center justify-between p-4 rounded-xl text-white" style={{ backgroundColor: '#131b2e' }}>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined" style={{ color: '#e2c380' }}>analytics</span>
                <span className="font-medium">Live Lead Tracking</span>
              </div>
              <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}>Active Now</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM SECTION ── */}
      <section className="py-32" style={{ backgroundColor: '#f4f3f0' }}>
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-6" style={{ color: '#C6A969' }}>The Content Trap</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight" style={{ color: '#131b2e', fontFamily: '"Manrope", sans-serif' }}>
              Most Clinics Don&apos;t Need More Content. <br />
              They Need More <em>Qualified Patients.</em>
            </h3>
            <p className="text-lg leading-relaxed" style={{ color: '#505f76' }}>
              Posting every day won&apos;t fill your calendar. Inconsistent bookings and wasted ad spend are the results of a fragmented patient journey. We solve the math, so you can focus on the medicine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'leak_remove', title: 'Leaky Funnels', desc: "Stop losing potential patients to competitors because your landing page is too slow or confusing." },
              { icon: 'payments', title: 'Wasted Ad Spend', desc: 'Stop throwing money at "Boost Post" buttons that bring likes but zero consultation bookings.' },
              { icon: 'person_off', title: 'No-Show Epidemic', desc: "Tired of empty seats? Our automated follow-up systems ensure patients actually walk through your door." },
            ].map((item) => (
              <div
                key={item.title}
                className="problem-card p-8 rounded-xl border transition-all cursor-default"
                style={{ backgroundColor: '#ffffff' }}
              >
                <span className="material-symbols-outlined text-4xl mb-6 block" style={{ color: '#ba1a1a' }}>{item.icon}</span>
                <h4 className="text-xl font-bold mb-4" style={{ color: '#131b2e' }}>{item.title}</h4>
                <p className="leading-relaxed" style={{ color: '#505f76' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES SECTION ── */}
      <section className="py-32 px-8 max-w-[1440px] mx-auto" id="services">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-6" style={{ color: '#C6A969' }}>Our Services</h2>
            <h3 className="text-5xl font-bold leading-tight" style={{ color: '#131b2e', fontFamily: '"Manrope", sans-serif' }}>Precision Growth Architecture</h3>
          </div>
          <p className="max-w-sm" style={{ color: '#505f76' }}>
            Everything we do is designed with one goal: filling your aesthetic clinic&apos;s consultation calendar.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Service 1 — dark hero card */}
          <div className="group relative overflow-hidden rounded-2xl p-8 text-white min-h-[400px] flex flex-col justify-end" style={{ backgroundColor: '#131b2e' }}>
            <img
              className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform duration-700 group-hover:scale-110"
              alt="High-end skincare products"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2ZY8yPWrKzENNIe6GKVpXmcl3B17OnFZQb14jnma807V-8aYZvfOVXhU6fqoA0RLWErnzqRs1rybi8g6lyLRqGdBazU8tXbSKCCUwIUjPB30SoAkzcr1iE91U7A72LR4pG3p3IF685f64ATM5It-VNJK0PGJYV0MwBem6izCu9hFmGc8Pg8fPoJ6HgWZFE1EUYNn6T76CLTy5W6Glf2bQkcHVL1jSjvs24VY0nqGfsiIez3Z8of3PZ71g-2JZf9ueIBjAO0u8IAOM"
            />
            <div className="relative z-10">
              <span className="material-symbols-outlined text-4xl mb-6 block" style={{ color: '#e2c380' }}>ads_click</span>
              <h4 className="text-2xl font-bold mb-4">Meta &amp; Google Ads</h4>
              <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>
                Surgical targeting of local high-intent patients looking for Botox, fillers, and advanced aesthetics.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="group relative overflow-hidden rounded-2xl p-8 min-h-[400px] flex flex-col justify-end border" style={{ backgroundColor: '#f4f3f0', borderColor: 'rgba(198,198,205,0.10)' }}>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-4xl mb-6 block" style={{ color: '#131b2e' }}>web</span>
              <h4 className="text-2xl font-bold mb-4" style={{ color: '#131b2e' }}>High-Conversion Landers</h4>
              <p className="text-sm leading-relaxed" style={{ color: '#505f76' }}>
                Bespoke landing pages that build trust instantly and make booking a consultation effortless.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="group relative overflow-hidden rounded-2xl p-8 min-h-[400px] flex flex-col justify-end border" style={{ backgroundColor: '#f4f3f0', borderColor: 'rgba(198,198,205,0.10)' }}>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-4xl mb-6 block" style={{ color: '#131b2e' }}>query_stats</span>
              <h4 className="text-2xl font-bold mb-4" style={{ color: '#131b2e' }}>Lead Tracking</h4>
              <p className="text-sm leading-relaxed" style={{ color: '#505f76' }}>
                Full transparency into which ads are generating revenue, not just vanity metrics.
              </p>
            </div>
          </div>

          {/* Service 4 — gold card */}
          <div className="group relative overflow-hidden rounded-2xl p-8 min-h-[400px] flex flex-col justify-end" style={{ backgroundColor: '#e2c380' }}>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-4xl mb-6 block" style={{ color: '#251a00' }}>filter_alt</span>
              <h4 className="text-2xl font-bold mb-4" style={{ color: '#251a00' }}>Automated Funnels</h4>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(37,26,0,0.70)' }}>
                Automated SMS and email reminders to maximize show-up rates and lifetime value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS SECTION ── */}
      <section className="py-32 text-white" id="process" style={{ backgroundColor: '#131b2e' }}>
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-6" style={{ color: '#e2c380' }}>The Framework</h2>
            <h3 className="text-5xl font-bold" style={{ fontFamily: '"Manrope", sans-serif' }}>Our Growth System</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {/* Decorative line */}
            <div className="hidden md:block absolute top-10 left-0 w-full h-px z-0" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}></div>
            {[
              { num: '01', title: 'Audit', desc: 'We analyze your current digital presence and identify bottlenecks in your booking flow.', gold: true },
              { num: '02', title: 'Build', desc: 'Custom creation of your ad creative, landing pages, and automated tracking systems.', gold: false },
              { num: '03', title: 'Launch', desc: 'Deploying the system across Meta and Google to start capturing high-intent traffic.', gold: false },
              { num: '04', title: 'Optimize', desc: 'Daily adjustments and scaling to drive the cost per booking down and volume up.', gold: false },
            ].map((step) => (
              <div key={step.num} className="relative z-10 text-center md:text-left">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto md:mx-0 mb-8 border-4"
                  style={{
                    backgroundColor: step.gold ? '#e2c380' : '#e3e2df',
                    color: step.gold ? '#251a00' : '#131b2e',
                    borderColor: '#131b2e',
                  }}
                >
                  {step.num}
                </div>
                <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                <p className="leading-relaxed" style={{ color: '#94a3b8' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US SECTION ── */}
      <section className="py-32 px-8 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center" id="why-us">
        <div>
          <img
            className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full"
            alt="Medical professional reviewing growth charts"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_FrjcuYOD4_vVs8GYc37Zc9KmSb6AMwqvkPj8J3LHiTWHsO-_PVvWmGGExFPFdqMFdhm-t-wqjbp9gaC0MibNpvkUucdXiX3dZnIBdHAArpp7_dlhd1KUTchsghh1aM72VWhMH54rk-3EtUEQ-863jvaeZ6anBa_p3ssYdNuiWoDVKAXLD95HbyXJf-IxaaxB0WtvRm1DsWNS8tIiIbenEKzpASkjmMBEMcGM_750pN4t8ths7hpMnooP19FdSZKdt1t0A3-fByvc"
          />
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-6" style={{ color: '#C6A969' }}>The Advantage</h2>
          <h3 className="text-5xl font-bold mb-8 leading-tight" style={{ color: '#131b2e', fontFamily: '"Manrope", sans-serif' }}>
            Why Clinics Choose DermaXo
          </h3>
          <div className="space-y-8">
            {[
              { icon: 'biotech', title: 'Niche Mastery', desc: "We don't work with gyms or dentists. We only work with aesthetic clinics. We know what your patients are looking for." },
              { icon: 'assignment_turned_in', title: 'Performance Driven', desc: 'We care about booked consultations and actual revenue, not "impressions" or "reach".' },
              { icon: 'handshake', title: 'Exclusive Partnerships', desc: "We only partner with one clinic per geographic area to ensure we never compete against our own results." },
            ].map((item) => (
              <div key={item.title} className="flex gap-6">
                <div className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#e9e8e5' }}>
                  <span className="material-symbols-outlined" style={{ color: '#C6A969' }}>{item.icon}</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2" style={{ color: '#131b2e' }}>{item.title}</h4>
                  <p className="leading-relaxed" style={{ color: '#505f76' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES SECTION ── */}
      <section className="py-32" id="case-studies" style={{ backgroundColor: '#e9e8e5' }}>
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-6" style={{ color: '#C6A969' }}>Proven Results</h2>
            <h3 className="text-5xl font-bold" style={{ color: '#131b2e', fontFamily: '"Manrope", sans-serif' }}>What Growth Can Look Like</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5rOWujWs2zSJDWTCrCsuCxrPq_IKsO4Pni2GI_j9pslu5UFK-NzH9AGkd2Q861U0TxkUh7-_xxHpJr7TnJgm-7DEwThovKusTaB7En7ZZNjq9Q6XQVWD7ZOnaNqrBXFtriNgtBC4kV-PWpyQnKf64YyRe_gHJMFHVOvXFJytb-iN4IjAMy7Ny89W0ifMm_rPBIxaLr9Kjy36z5D6QxHa5HkB2pSrfmMWd6ylgun2d17DFY7CWzSDF22Ey4_mv4ZKYl03rcNxGD_03',
                stat: '3.2x', label: 'Increase in Monthly Leads',
                quote: '"Our calendar has never been this full. We had to hire two more clinicians just to keep up."',
              },
              {
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBC0LcygTq3BXfBuer_SY8UGxX0u-oBjIYMuHQhqmfjVhB7edt0PrHl2KA9B3YOSOYrOBbl282hcz4MS_aeLpOB9W3lcZ49kjIrJt6w3upuUH1vaktDI7H5CYSji8sGM2oOi47JbuYh7IJ9qT-5ujE9ZPfZPbam7UcaaZEnhQLdTGBhNYFf2HE0UY-RyA-CwR7Bpyq8IJYkGyQucl1BC7cR4u6HNCp6n81UBUAO7lslfBGbjoPGCFfskCHuWcq7sYMKPmwGAAUXsNgL',
                stat: '-42%', label: 'Decrease in Acquisition Cost',
                quote: '"Finally, an agency that understands that profit is more important than volume."',
              },
            ].map((cs) => (
              <div key={cs.stat} className="p-10 rounded-2xl flex flex-col md:flex-row gap-8 items-center border" style={{ backgroundColor: '#ffffff', borderColor: 'rgba(198,198,205,0.10)' }}>
                <div className="w-full md:w-1/2">
                  <img className="rounded-xl h-48 w-full object-cover" alt="Case study" src={cs.img} />
                </div>
                <div className="w-full md:w-1/2">
                  <p className="font-bold text-5xl mb-2" style={{ color: '#C6A969' }}>{cs.stat}</p>
                  <p className="font-bold text-lg mb-4" style={{ color: '#131b2e' }}>{cs.label}</p>
                  <p className="text-sm leading-relaxed italic" style={{ color: '#505f76' }}>{cs.quote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA SECTION ── */}
      <section className="py-32 px-8">
        <div className="max-w-[1100px] mx-auto rounded-[2.5rem] p-16 md:p-24 text-center relative overflow-hidden" style={{ backgroundColor: '#131b2e' }}>
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px]" style={{ backgroundColor: 'rgba(198,169,105,0.10)' }}></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8" style={{ fontFamily: '"Manrope", sans-serif' }}>
              Ready to Grow Your Clinic?
            </h2>
            <p className="text-xl max-w-2xl mx-auto mb-12" style={{ color: '#94a3b8' }}>
              Stop guessing and start growing. Book your free strategy call today and we&apos;ll audit your current ad performance for free.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <button
                className="px-10 py-5 rounded-xl font-bold text-lg transition-all hover:opacity-90 flex items-center justify-center gap-2"
                style={{ backgroundColor: '#e2c380', color: '#251a00' }}
              >
                Book a Free Strategy Call
                <span className="material-symbols-outlined">calendar_today</span>
              </button>
              <button
                className="px-10 py-5 rounded-xl font-bold text-lg transition-all hover:opacity-[0.15] flex items-center justify-center gap-2 border text-white"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.10)' }}
              >
                WhatsApp Us
                <span className="material-symbols-outlined">chat</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="w-full py-16 px-8 border-t text-xs tracking-widest uppercase" style={{ backgroundColor: '#faf9f6', borderColor: 'rgba(100,116,139,0.15)' }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-[1440px] mx-auto">
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #131b2e, #2c3e5e)' }}>
                <span className="material-symbols-outlined" style={{ color: '#e2c380', fontSize: '12px' }}>spa</span>
              </div>
              <span className="text-lg font-bold" style={{ color: '#131b2e' }}>ARCHITECTURAL CURATOR</span>
            </div>
            <p className="normal-case tracking-normal text-sm leading-relaxed" style={{ color: '#505f76' }}>
              The premium growth partner for aesthetic clinics. Precision advertising and high-conversion engineering.
            </p>
          </div>
          {[
            { title: 'Solutions', links: ['Meta Ads', 'Google Search', 'Landing Pages'] },
            { title: 'Connect',   links: ['Instagram', 'WhatsApp', 'Email'] },
            { title: 'Legal',     links: ['Privacy Policy', 'Terms of Service'] },
          ].map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h5 className="font-bold mb-4" style={{ color: '#131b2e' }}>{col.title}</h5>
              {col.links.map((link) => (
                <a
                  key={link}
                  className="footer-link"
                  href="#"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="max-w-[1440px] mx-auto mt-20 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: 'rgba(198,198,205,0.10)' }}>
          <p style={{ color: '#64748B' }}>© 2024 Architectural Curator. All rights reserved.</p>
          <div className="flex gap-8">
            <span style={{ color: '#64748B' }}>Based in London</span>
            <span style={{ color: '#64748B' }}>Global Reach</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
