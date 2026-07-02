export default function AboutVillage() {
  return (
    <section id="about" className="relative z-10 w-full bg-background py-32 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2 animate-fade-rise">
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-8 tracking-tight">
            A sanctuary nestled in the <span className="italic text-muted">old woods.</span>
          </h2>
          <p className="text-muted text-lg leading-relaxed mb-6">
            Far from the relentless hum of modern cities, our village stands as a testament to deliberate living. Here, the rhythm of life is dictated by the seasons, the whispering pines, and the morning mist that settles in the valley.
          </p>
          <p className="text-muted text-lg leading-relaxed mb-10">
            We built this haven for those who seek to disconnect from the noise and reconnect with their purest creative instincts. Every stone and timber was laid with the intention of fostering deep work, profound rest, and a communion with nature.
          </p>
          <button className="bg-foreground text-background px-8 py-3 rounded-full text-sm font-medium transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer">
            Read Our History
          </button>
        </div>
        <div className="w-full lg:w-1/2 relative h-[600px] animate-fade-rise-delay">
          <img 
            src="https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2940&auto=format&fit=crop" 
            alt="Cabin in the misty woods" 
            className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl"
            onError={(e) => { e.currentTarget.src = "https://placehold.co/800x600/e2e8f0/1e293b?text=Nature+Kindom"; }}
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10"></div>
        </div>
      </div>
    </section>
  );
}
