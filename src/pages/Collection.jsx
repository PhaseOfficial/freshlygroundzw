import takeawayCoffee from "../assets/takeaway coffe.jpg";
import waiterPresenting from "../assets/waiter presenting coffee.jpg";
import omeletCoffee from "../assets/ommelet and coffee.jpg";
import breakfastPlate from "../assets/breakfast plate.jpg";

const Collection = () => {
  return (
    <div className="overflow-x-hidden pt-16">
      {/* Hero Section: The Menu Header */}
      <section className="px-6 py-12 bg-surface-container-low text-center overflow-hidden border-b border-outline-variant/20">
        <div className="inline-block mb-2 px-4 py-1 border border-primary/30 rounded-full">
          <span className="text-primary font-label text-[10px] tracking-[0.2em] uppercase">Sam Levy Village // Harare</span>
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
      <section className="bg-background text-on-surface py-12 px-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-headline font-bold text-3xl tracking-tight uppercase border-b-2 border-primary/20">
            Coffee Bar
          </h3>
          <span className="font-script text-on-surface-variant text-sm">Freshly Ground</span>
        </div>
        <div className="space-y-12">
          {/* Menu Item 1 */}
          <div className="group">
            <div className="taped-photo mb-4 aspect-[4/3] overflow-hidden rounded-lg shadow-md rotate-1">
              <img
                className="w-full h-full object-cover grayscale-[10%]"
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
          <div className="group">
            <div className="taped-photo mb-4 aspect-[4/3] overflow-hidden rounded-lg shadow-md -rotate-2">
              <img
                className="w-full h-full object-cover grayscale-[10%]"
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
              <span className="font-script text-sm text-on-surface-variant">Popular Choice</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category: Brew Bar */}
      <section className="bg-inverse-surface text-inverse-on-surface py-12 px-6 relative overflow-hidden">
        <div className="absolute -right-4 top-10 text-primary/20 rotate-12 pointer-events-none">
          <span className="material-symbols-outlined text-9xl">water_drop</span>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col mb-10">
            <h3 className="font-headline font-bold text-3xl tracking-tight uppercase text-primary-fixed">Specialty Brews</h3>
            <p className="font-label text-[10px] uppercase tracking-widest text-primary-fixed-dim/70">Crafted with Care</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="flex items-center gap-6 p-4 bg-on-surface/5 rounded-xl border border-primary-fixed/10">
              <div className="w-16 h-16 bg-primary-fixed-dim/20 rounded-full flex items-center justify-center text-primary-fixed-dim shrink-0">
                <span className="material-symbols-outlined text-2xl">coffee_maker</span>
              </div>
              <div className="flex-1">
                <h5 className="font-bold uppercase text-lg">Aeropress</h5>
                <p className="text-xs text-primary-fixed-dim/80">Concentrated, smooth, and nuanced flavor profile.</p>
              </div>
            </div>
            {/* Item 2 */}
            <div className="flex items-center gap-6 p-4 bg-on-surface/5 rounded-xl border border-primary-fixed/10">
              <div className="w-16 h-16 bg-primary-fixed-dim/20 rounded-full flex items-center justify-center text-primary-fixed-dim shrink-0">
                <span className="material-symbols-outlined text-2xl">potted_plant</span>
              </div>
              <div className="flex-1">
                <h5 className="font-bold uppercase text-lg">V60 Pour Over</h5>
                <p className="text-xs text-primary-fixed-dim/80">Clean finish. Perfect for our floral light roasts.</p>
              </div>
            </div>
            {/* Item 3 */}
            <div className="flex items-center gap-6 p-4 bg-on-surface/5 rounded-xl border border-primary-fixed/10">
              <div className="w-16 h-16 bg-primary-fixed-dim/20 rounded-full flex items-center justify-center text-primary-fixed-dim shrink-0">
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
      <section className="bg-surface-container-high text-on-surface py-12 px-6">
        <div className="text-center mb-12">
          <span className="font-script text-primary text-xl block mb-2">Tasty Treats</span>
          <h3 className="font-headline font-bold text-3xl tracking-tight uppercase">From the Kitchen</h3>
        </div>
        <div className="space-y-16 max-w-4xl mx-auto">
          {/* Food Item 1 */}
          <div className="relative">
            <div className="taped-photo aspect-video rounded-lg overflow-hidden mb-6 shadow-md rotate-1">
              <img
                className="w-full h-full object-cover"
                alt="omelet and coffee"
                src={omeletCoffee}
              />
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <h4 className="font-headline font-bold text-2xl uppercase mb-2 text-primary">Gourmet Breakfast</h4>
              <p className="text-sm text-on-surface-variant mb-4">
                Freshly prepared omelets and artisan toast, served with our signature coffee.
              </p>
            </div>
          </div>
          {/* Food Item 2 */}
          <div className="relative pt-12">
            <div className="taped-photo aspect-video rounded-lg overflow-hidden mb-6 shadow-md -rotate-1">
              <img
                className="w-full h-full object-cover"
                alt="breakfast plate"
                src={breakfastPlate}
              />
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <h4 className="font-headline font-bold text-2xl uppercase mb-2 text-primary">Fresh Pastry Plate</h4>
              <p className="text-sm text-on-surface-variant mb-4">
                Seasonal berries, buttery croissants, and freshly baked delights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Story */}
      <section className="bg-background py-20 px-10 text-center border-t border-outline-variant/30">
        <div className="max-w-xs mx-auto">
          <span className="material-symbols-outlined text-primary mb-6">schedule</span>
          <h4 className="font-headline font-bold text-xl uppercase mb-4">Open 7 Days</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
            Monday - Sunday <br/>
            7:30 AM - 6:00 PM
          </p>
          <div className="font-script text-primary text-xl">See you soon!</div>
        </div>
      </section>
    </div>
  );
};

export default Collection;
