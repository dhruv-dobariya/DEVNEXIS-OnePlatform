import dfd from '../../assets/img/dfd.webp';

const Hero = () => {
  return (
    <section className="bg-white py-10 px-5 sm:py-14 sm:px-8 lg:py-20 lg:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">
        {/* Left Column */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-50 text-emerald-800 text-xs sm:text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
            Enterprise &amp; Startup Software Partner
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.12] tracking-tight mb-5">
            We build modern software for growing businesses
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            DEVNEXIS partners with ambitious startups and enterprises to design,
            architect, and ship reliable web, mobile, and cloud software systems.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <button className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-blue-900 text-white border border-blue-900 hover:bg-blue-800 transition cursor-pointer">
              Get a Quote
            </button>
            <button className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-white text-slate-900 border border-slate-300 hover:bg-slate-50 transition cursor-pointer">
              Our Work
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex justify-center items-center w-full">
          <img
            src={dfd}
            alt="DEVNEXIS System Architecture"
            className="w-full max-w-lg h-auto rounded-2xl shadow-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;