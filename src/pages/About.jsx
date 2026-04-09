import outsideStore from "../assets/outside store.jpg";
import storeInside from "../assets/store inside.jpg";
import customerServer from "../assets/custmer and server at counter.jpg";
import coffeeImg from "../assets/cofee.jpg";

const About = () => {
  return (
    <div className="overflow-x-hidden pt-16 paper-texture">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 px-6 lg:px-24">
        {/* Background doodle circles */}
        <div className="absolute top-10 left-10 w-64 h-64 opacity-[0.03] pointer-events-none">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#000" strokeWidth="0.5" className="sketch-path" />
            <circle cx="52" cy="48" r="40" fill="none" stroke="#000" strokeWidth="0.5" className="sketch-path" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
          <div className="relative">
            <span className="font-handwritten text-tertiary text-2xl block mb-2 -rotate-3 wiggle-element">
              The Story of Freshly Ground
            </span>
            <h2 className="font-headline text-5xl md:text-7xl font-black text-on-surface leading-tight tracking-tighter mb-6 relative">
              Brewing Joy <br /> <span className="text-primary italic">In the Village.</span>
              <svg className="absolute -bottom-4 left-0 w-48 h-4 opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M 0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="#825500" strokeWidth="2" className="sketch-path" />
              </svg>
            </h2>
            <p className="font-body text-lg text-on-surface-variant max-w-md leading-relaxed mt-8">
              From our first pour in Sam Levy Village, we’ve stayed true to the art of the perfect cup and the warmth of community.
            </p>
            <div className="absolute -top-10 -left-10 opacity-10 pointer-events-none wiggle-element">
              <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                local_cafe
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 p-4 bg-white rounded-lg shadow-2xl -rotate-2 sketch-border wiggle-element group">
              <img
                className="w-full aspect-[4/5] object-cover grayscale brightness-90 contrast-125 group-hover:grayscale-0 transition-all duration-700"
                alt="outside store"
                src={outsideStore}
              />
              <div className="absolute -bottom-4 -right-4 bg-[#ffb954] text-[#442a22] font-handwritten px-6 py-2 text-xl rotate-3 shadow-lg wiggle-element">
                Come say hi!
              </div>
            </div>
            {/* Doodles */}
            <svg className="absolute -top-12 -right-12 w-32 h-32 text-primary/30 pointer-events-none overflow-visible" viewBox="0 0 100 100">
              <path className="sketch-path is-visible" d="M10,50 Q25,10 50,50 T90,50 M20,60 Q35,20 60,60 T100,60" fill="none" stroke="currentColor" strokeWidth="1.5"></path>
              <path className="sketch-path is-visible" d="M10,10 L15,20 L5,20 Z" fill="currentColor" opacity="0.5"></path>
              <circle className="sketch-path is-visible" cx="80" cy="20" fill="none" r="5" stroke="currentColor" strokeWidth="1"></circle>
            </svg>
          </div>
        </div>
      </section>

      {/* Our Roots Section */}
      <section className="bg-[#f7efed] py-24 px-6 lg:px-24 relative">
        {/* Connector from hero */}
        <div className="absolute -top-12 right-1/4 w-32 h-24 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path d="M 100 0 Q 50 50 0 100" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
          </svg>
        </div>

        <div className="absolute left-10 top-20 w-40 h-40 text-tertiary/20 pointer-events-none opacity-50">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path className="sketch-path is-visible" d="M10,10 C40,40 10,80 90,90 M20,20 C50,50 20,90 80,80" fill="none" stroke="currentColor" strokeWidth="0.5"></path>
          </svg>
        </div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse gap-16 items-center relative z-10">
          <div className="md:w-1/2">
            <h3 className="font-headline text-4xl font-bold mb-8 text-on-surface flex items-center gap-4 relative">
              Our Vibe
              <span className="h-px flex-1 bg-outline-variant/50"></span>
              <svg className="absolute -right-4 top-0 w-8 h-8 text-primary opacity-20" viewBox="0 0 100 100">
                <path d="M 10 10 Q 50 90 90 10" fill="none" stroke="currentColor" strokeWidth="5" className="sketch-path" />
              </svg>
            </h3>
            <div className="space-y-6 text-on-surface-variant font-body text-lg leading-relaxed">
              <p>Freshly Ground was born from a simple desire: to create a space where coffee is more than just a drink—it's an experience.</p>
              <p>We've meticulously curated every detail of our Sam Levy Village location, from the eclectic decor to the vintage-inspired furniture, to ensure you feel right at home.</p>
              <div className="bg-white p-6 rounded-lg relative overflow-hidden wiggle-element shadow-sm group">
                <span className="font-handwritten text-tertiary text-xl italic relative z-10">
                  "The heart of our bar is the sound of conversation and the aroma of heaven."
                </span>
                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="material-symbols-outlined text-6xl">house</span>
                </div>
                {/* Highlight box */}
                <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 2 2 L 98 2 L 98 98 L 2 98 Z" fill="none" stroke="#825500" strokeWidth="1" className="sketch-path" />
                </svg>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4 relative">
            <div className="pt-12">
              <img
                className="w-full h-64 object-cover rounded-lg rotate-1 shadow-md sketch-border hover:rotate-0 transition-transform duration-500"
                alt="store inside"
                src={storeInside}
              />
            </div>
            <div>
              <img
                className="w-full h-80 object-cover rounded-lg -rotate-2 shadow-md sketch-border hover:rotate-0 transition-transform duration-500"
                alt="customer and server"
                src={customerServer}
              />
            </div>
            {/* Expressive Pen Sketches */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 pointer-events-none">
              <svg className="w-full h-full text-primary/40" viewBox="0 0 100 100">
                <path className="sketch-path is-visible" d="M10,90 Q30,70 50,90 T90,90" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2"></path>
                <circle className="sketch-path is-visible" cx="20" cy="80" fill="currentColor" r="3"></circle>
                <circle className="sketch-path is-visible" cx="80" cy="80" fill="currentColor" r="3"></circle>
              </svg>
            </div>
            {/* Hand drawn arrows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 pointer-events-none wiggle-element">
              <svg className="w-full h-full text-tertiary/50" viewBox="0 0 100 100">
                <path className="sketch-path is-visible" d="M10,10 Q50,50 90,90" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3"></path>
                <path className="sketch-path is-visible" d="M75,90 L90,90 L90,75" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3"></path>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* The Craft Section */}
      <section className="py-24 px-6 lg:px-24 relative overflow-visible bg-white">
        {/* Floating doodles */}
        <div className="absolute right-10 top-10 w-16 h-16 opacity-10 animate-bounce">
          <span className="material-symbols-outlined text-4xl text-primary">magic_button</span>
        </div>

        <div className="max-w-4xl mx-auto text-center mb-16 relative">
          <span className="font-handwritten text-2xl text-tertiary wiggle-element inline-block">The Perfect Pour</span>
          <h3 className="font-headline text-5xl font-black mb-6">The Ritual</h3>
          <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto relative inline-block">
            We treat every cup as a ritual. From the selection of the beans to the final flourish of latte art, we're dedicated to the craft of coffee.
            <svg className="absolute -bottom-2 left-0 w-full h-2 opacity-20" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M 0 5 L 100 5" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
            </svg>
          </p>
          <svg className="w-48 h-4 mx-auto mt-8 text-tertiary/30" viewBox="0 0 100 10">
            <path className="sketch-path is-visible" d="M0,5 Q25,0 50,5 T100,5" fill="none" stroke="currentColor" strokeWidth="2"></path>
          </svg>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-surface-container-low p-8 rounded-xl border-b-4 border-primary/10 relative group overflow-hidden wiggle-element shadow-sm hover:translate-y-[-4px] transition-transform">
            <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center mb-6 relative">
              <span className="material-symbols-outlined text-primary">local_fire_department</span>
              <svg className="absolute inset-[-4px] w-[calc(100%+8px)] h-[calc(100%+8px)] opacity-30" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
              </svg>
            </div>
            <h4 className="font-headline text-xl font-bold mb-4">Precision Brewing</h4>
            <p className="text-on-surface-variant font-body leading-relaxed">
              Every shot is dialed in to perfection, ensuring a consistent and flavorful experience every time.
            </p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-xl border-b-4 border-tertiary/10 relative group overflow-hidden wiggle-element shadow-sm hover:translate-y-[-4px] transition-transform" style={{ animationDelay: "-0.5s" }}>
            <div className="w-12 h-12 bg-tertiary-container rounded-full flex items-center justify-center mb-6 relative">
              <span className="material-symbols-outlined text-tertiary">timer</span>
              <svg className="absolute inset-[-4px] w-[calc(100%+8px)] h-[calc(100%+8px)] opacity-30" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="none" stroke="#825500" strokeWidth="2" className="sketch-path" />
              </svg>
            </div>
            <h4 className="font-headline text-xl font-bold mb-4">Slow Extraction</h4>
            <p className="text-on-surface-variant font-body leading-relaxed">
              We take our time to coax out the most delicate flavor profiles from our specialty beans.
            </p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-xl border-b-4 border-outline/10 relative group overflow-hidden wiggle-element shadow-sm hover:translate-y-[-4px] transition-transform" style={{ animationDelay: "-1s" }}>
            <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center mb-6 relative">
              <span className="material-symbols-outlined text-on-surface-variant">psychology</span>
              <svg className="absolute inset-[-4px] w-[calc(100%+8px)] h-[calc(100%+8px)] opacity-30" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="none" stroke="#857370" strokeWidth="2" className="sketch-path" />
              </svg>
            </div>
            <h4 className="font-headline text-xl font-bold mb-4">Sensory Focus</h4>
            <p className="text-on-surface-variant font-body leading-relaxed">
              Our baristas use their senses to ensure that every drink meets our high standards of quality.
            </p>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="bg-[#40261e] py-24 px-6 lg:px-24 overflow-hidden relative text-[#fadcd5]">
        {/* Mountain/Hill doodles */}
        <div className="absolute bottom-0 left-0 w-full h-24 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1000 100" preserveAspectRatio="none">
            <path d="M 0 100 Q 100 20 200 80 T 400 40 T 600 90 T 800 30 T 1000 100" fill="none" stroke="#fadcd5" strokeWidth="2" className="sketch-path" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div className="relative order-2 md:order-1">
            <div className="relative z-10 rounded-2xl overflow-hidden sketch-border border-4 border-[#2c1c18] shadow-2xl wiggle-element group">
              <img
                className="w-full aspect-video object-cover group-hover:scale-110 transition-transform duration-1000"
                alt="coffee beans"
                src={coffeeImg}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e100c]/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-label text-xs uppercase tracking-[0.3em] text-[#ffb954] mb-2 block">Directly Sourced</span>
                <h4 className="font-headline text-2xl font-bold">Premium Quality</h4>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h3 className="font-headline text-4xl font-black mb-8 text-[#e7bdb1] relative inline-block">
              Our Beans
              <svg className="absolute -right-8 -top-4 w-12 h-12 text-[#ffb954] opacity-20" viewBox="0 0 100 100">
                <path d="M 10 90 L 50 10 L 90 90" fill="none" stroke="currentColor" strokeWidth="5" className="sketch-path" />
              </svg>
            </h3>
            <div className="space-y-6">
              <p className="font-body text-lg text-[#fadcd5]/80 leading-relaxed">
                We believe in quality without compromise. That's why we source only the finest specialty beans, ensuring that every cup you drink is heaven-sent.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 group">
                  <span className="material-symbols-outlined text-[#ffb954] mt-1 wiggle-element group-hover:scale-125 transition-transform">check_circle</span>
                  <div>
                    <span className="font-bold block">Small-Batch Roasted</span>
                    <span className="text-[#fadcd5]/70">Roasted in small batches to preserve the unique flavor profile of every bean.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4 group">
                  <span className="material-symbols-outlined text-[#ffb954] mt-1 wiggle-element group-hover:scale-125 transition-transform">check_circle</span>
                  <div>
                    <span className="font-bold block">Ethical Sourcing</span>
                    <span className="text-[#fadcd5]/70">Working closely with farmers to ensure fair practices and sustainable growth.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center bg-white relative">
        {/* Connector from sustainability */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-16 bg-[#8f4c38] opacity-10"></div>

        <div className="max-w-2xl mx-auto p-12 bg-[#fcf8f7] rounded-3xl relative overflow-visible border border-on-surface/5 group">
          <span className="font-handwritten text-3xl text-tertiary mb-4 block wiggle-element">Join the conversation?</span>
          <h3 className="font-headline text-4xl font-bold mb-8">Follow Our Daily Rituals</h3>
          <p className="font-body text-on-surface-variant mb-8 max-w-sm mx-auto">
             Sign up to receive updates on our latest blends and special treats.
          </p>
          <form className="flex flex-col md:flex-row gap-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <input
              className="flex-1 bg-white border border-on-surface/10 focus:ring-2 focus:ring-tertiary rounded-lg px-6 py-4 placeholder:text-on-surface-variant/40 outline-none transition-all"
              placeholder="Your email address"
              type="email"
            />
            <button className="bg-[#8c5e14] text-white px-8 py-4 rounded-lg font-bold font-headline uppercase tracking-wider hover:bg-[#633f00] transition-colors wiggle-element shadow-lg active:scale-95">
              Subscribe
            </button>
          </form>
          {/* Envelope doodle */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 opacity-[0.05] pointer-events-none group-hover:opacity-10 transition-opacity">
            <svg viewBox="0 0 100 100">
              <path d="M 10 30 L 90 30 L 90 70 L 10 70 Z M 10 30 L 50 50 L 90 30" fill="none" stroke="#000" strokeWidth="2" className="sketch-path" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
