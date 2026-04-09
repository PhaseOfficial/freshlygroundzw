import takeawayCoffee from "../assets/takeaway coffe.jpg";
import waiterPresenting from "../assets/waiter presenting coffee.jpg";
import omeletCoffee from "../assets/ommelet and coffee.jpg";
import breakfastPlate from "../assets/breakfast plate.jpg";

const Collection = () => {
  return (
    <div className="overflow-x-hidden pt-16">
      {/* Hero Section: The Menu Header */}
      <section className="px-6 py-12 bg-surface-container-low text-center overflow-hidden border-b border-outline-variant/20 relative">
        {/* Corner doodle */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path d="M 100 0 Q 50 50 0 0" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
            <circle cx="80" cy="20" r="5" fill="none" stroke="#8f4c38" strokeWidth="1" className="sketch-path" />
          </svg>
        </div>

        <div className="inline-block mb-2 px-4 py-1 border border-primary/30 rounded-full relative">
          <span className="text-primary font-label text-[10px] tracking-[0.2em] uppercase">Sam Levy Village // Harare</span>
          <svg className="absolute inset-[-2px] w-[calc(100%+4px)] h-[calc(100%+4px)] opacity-20" viewBox="0 0 100 40" preserveAspectRatio="none">
            <rect x="1" y="1" width="98" height="38" rx="20" fill="none" stroke="#825500" strokeWidth="1" className="sketch-path" />
          </svg>
        </div>
        <h2 className="font-headline font-black text-5xl text-on-surface mb-4 leading-none tracking-tighter">
          Our Daily<br />Menu
        </h2>
        <p className="font-script text-primary text-xl -rotate-2 mb-8">Caffeine Cravings & Tasty Treats</p>
        <div className="flex justify-center items-center gap-4 opacity-30">
          <div className="h-[1px] w-12 bg-on-surface"></div>
          <span className="material-symbols-outlined text-primary">coffee</span>
          <div className="h-[1px] w-12 bg-on-surface"></div>
        </div>
      </section>

      {/* Category: Coffee & Drinks */}
      <section className="bg-site-background text-on-surface py-12 px-6 max-w-4xl mx-auto relative">
        {/* Connector from header */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-px h-12 bg-[#8f4c38] opacity-10"></div>

        <div className="flex items-center justify-between mb-8">
          <h3 className="font-headline font-bold text-3xl tracking-tight uppercase border-b-2 border-primary/20 relative">
            Coffee Bar
            <svg className="absolute -bottom-1 left-0 w-full h-1 opacity-40" viewBox="0 0 100 5" preserveAspectRatio="none">
              <path d="M 0 2 Q 50 0 100 2" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
            </svg>
          </h3>
          <span className="font-script text-on-surface-variant text-sm">Freshly Ground</span>
        </div>
        <div className="space-y-12">
          {/* Menu Item 1 */}
          <div className="group relative">
            {/* Annotation arrow */}
            <div className="absolute -left-12 top-1/2 w-10 h-10 opacity-20 hidden lg:block">
              <svg viewBox="0 0 100 100">
                <path d="M 10 50 Q 50 10 90 50 L 75 45 M 90 50 L 75 55" fill="none" stroke="#8f4c38" strokeWidth="4" className="sketch-path" />
              </svg>
            </div>

            <div className="taped-photo mb-4 aspect-[4/3] overflow-hidden rounded-lg shadow-md rotate-1 group-hover:rotate-0 transition-transform duration-500">
              <img
                className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                alt="takeaway coffee"
                src={takeawayCoffee}
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-headline font-bold text-xl uppercase text-primary">Signature Blend</h4>
                <p className="text-sm opacity-80 mt-1 font-body text-on-surface-variant">
                  Deep notes of dark chocolate and toasted walnut. Our house favorite.
                </p>
              </div>
            </div>
          </div>
          {/* Menu Item 2 */}
          <div className="group relative">
            <div className="taped-photo mb-4 aspect-[4/3] overflow-hidden rounded-lg shadow-md -rotate-2 group-hover:rotate-0 transition-transform duration-500">
              <img
                className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                alt="specialty pour"
                src={waiterPresenting}
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-headline font-bold text-xl uppercase text-primary">Artisan Pour</h4>
                <p className="text-sm opacity-80 mt-1 font-body text-on-surface-variant">
                  Light and floral with a distinct sweetness. Hand-crafted at your table.
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="font-script text-sm text-on-surface-variant relative inline-block">
                Popular Choice
                <svg className="absolute -bottom-1 left-0 w-full h-1 opacity-30" viewBox="0 0 100 5" preserveAspectRatio="none">
                  <path d="M 0 4 Q 50 1 100 4" fill="none" stroke="#825500" strokeWidth="2" className="sketch-path" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Category: Brew Bar */}
      <section className="bg-inverse-surface text-inverse-on-surface py-12 px-6 relative overflow-hidden">
        {/* Hand drawn drip doodles */}
        <div className="absolute top-0 left-1/4 w-px h-24 bg-primary-fixed opacity-10"></div>
        <div className="absolute top-0 left-1/2 w-px h-16 bg-primary-fixed opacity-10"></div>
        <div className="absolute top-0 left-3/4 w-px h-32 bg-primary-fixed opacity-10"></div>

        <div className="absolute -right-4 top-10 text-primary/20 rotate-12 pointer-events-none">
          <span className="material-symbols-outlined text-9xl">water_drop</span>
        </div>
        <div className="max-w-4xl mx-auto relative">
          <div className="flex flex-col mb-10">
            <h3 className="font-headline font-bold text-3xl tracking-tight uppercase text-primary-fixed">Specialty Brews</h3>
            <p className="font-label text-[10px] uppercase tracking-widest text-primary-fixed-dim/70">Crafted with Care</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="flex items-center gap-6 p-4 bg-on-surface/5 rounded-xl border border-primary-fixed/10 hover:bg-on-surface/10 transition-colors group">
              <div className="w-16 h-16 bg-primary-fixed-dim/20 rounded-full flex items-center justify-center text-primary-fixed-dim shrink-0 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">coffee_maker</span>
              </div>
              <div className="flex-1">
                <h5 className="font-bold uppercase text-lg">Aeropress</h5>
                <p className="text-xs text-primary-fixed-dim/80">Concentrated, smooth, and nuanced flavor profile.</p>
              </div>
            </div>
            {/* Item 2 */}
            <div className="flex items-center gap-6 p-4 bg-on-surface/5 rounded-xl border border-primary-fixed/10 hover:bg-on-surface/10 transition-colors group">
              <div className="w-16 h-16 bg-primary-fixed-dim/20 rounded-full flex items-center justify-center text-primary-fixed-dim shrink-0 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">potted_plant</span>
              </div>
              <div className="flex-1">
                <h5 className="font-bold uppercase text-lg">V60 Pour Over</h5>
                <p className="text-xs text-primary-fixed-dim/80">Clean finish. Perfect for our floral light roasts.</p>
              </div>
            </div>
            {/* Item 3 */}
            <div className="flex items-center gap-6 p-4 bg-on-surface/5 rounded-xl border border-primary-fixed/10 hover:bg-on-surface/10 transition-colors group">
              <div className="w-16 h-16 bg-primary-fixed-dim/20 rounded-full flex items-center justify-center text-primary-fixed-dim shrink-0 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">icecream</span>
              </div>
              <div className="flex-1">
                <h5 className="font-bold uppercase text-lg">Nitro Cold Brew</h5>
                <p className="text-xs text-primary-fixed-dim/80">Creamy texture, naturally sweet, 18-hour steep.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category: From the Kitchen */}
      <section className="bg-surface-container-high text-on-surface py-12 px-6 relative">
        {/* Connector from brew bar */}
        <div className="absolute -top-8 left-1/3 w-32 h-16 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 50">
            <path d="M 0 0 Q 50 50 100 0" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
          </svg>
        </div>

        <div className="text-center mb-12">
          <span className="font-script text-primary text-xl block mb-2">Tasty Treats</span>
          <h3 className="font-headline font-bold text-3xl tracking-tight uppercase relative inline-block">
            From the Kitchen
            <svg className="absolute -right-8 top-0 w-6 h-6 text-tertiary opacity-40 rotate-45" viewBox="0 0 100 100">
              <path d="M 10 10 L 90 90 M 10 90 L 90 10" stroke="currentColor" strokeWidth="10" className="sketch-path" />
            </svg>
          </h3>
        </div>
        <div className="space-y-16 max-w-4xl mx-auto">
          {/* Food Item 1 */}
          <div className="relative group">
            <div className="taped-photo aspect-video rounded-lg overflow-hidden mb-6 shadow-md rotate-1 group-hover:rotate-0 transition-transform duration-500">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="omelet and coffee"
                src={omeletCoffee}
              />
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <h4 className="font-headline font-bold text-2xl uppercase mb-2 text-primary">Gourmet Breakfast</h4>
              <p className="text-sm text-on-surface-variant mb-4 max-w-xs">
                Freshly prepared omelets and artisan toast, served with our signature coffee.
              </p>
              <svg className="w-32 h-2 opacity-20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M 0 5 Q 50 0 100 5" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
              </svg>
            </div>
          </div>
          {/* Food Item 2 */}
          <div className="relative pt-12 group">
            <div className="taped-photo aspect-video rounded-lg overflow-hidden mb-6 shadow-md -rotate-1 group-hover:rotate-0 transition-transform duration-500">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="breakfast plate"
                src={breakfastPlate}
              />
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <h4 className="font-headline font-bold text-2xl uppercase mb-2 text-primary">Fresh Pastry Plate</h4>
              <p className="text-sm text-on-surface-variant mb-4 max-w-xs">
                Seasonal berries, buttery croissants, and freshly baked delights.
              </p>
              <div className="font-handwritten text-tertiary text-lg rotate-[-4deg] wiggle-element">Baked at 5am!</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Story */}
      <section className="bg-site-background py-20 px-10 text-center border-t border-outline-variant/30 relative overflow-hidden">
        {/* Background scribble */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 0 0 L 100 100 M 100 0 L 0 100" stroke="#000" strokeWidth="0.1" />
          </svg>
        </div>

        <div className="max-w-xs mx-auto relative">
          <span className="material-symbols-outlined text-primary mb-6 animate-spin-slow">schedule</span>
          <h4 className="font-headline font-bold text-xl uppercase mb-4">Open 7 Days</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
            Monday - Sunday <br/>
            7:30 AM - 6:00 PM
          </p>
          <div className="font-script text-primary text-2xl -rotate-3 relative inline-block">
            See you soon!
            <svg className="absolute -bottom-2 left-0 w-full h-2 opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M 0 5 Q 25 9 50 5 T 100 5" fill="none" stroke="#825500" strokeWidth="2" className="sketch-path" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collection;
