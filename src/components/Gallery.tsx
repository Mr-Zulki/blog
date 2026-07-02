export default function Gallery() {
  return (
    <section id="studio" className="relative z-10 w-full bg-background py-32 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl text-foreground text-center mb-16 tracking-tight animate-fade-rise">
          Glimpses of Nature Kindom
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 relative aspect-[16/9] md:aspect-auto md:h-[500px] overflow-hidden rounded-2xl animate-fade-rise">
            <img 
              src="https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?q=80&w=2000&auto=format&fit=crop" 
              alt="Forest path" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/800x600/e2e8f0/1e293b?text=Nature+Kindom"; }}
            />
          </div>
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="relative aspect-square md:aspect-auto md:h-[238px] overflow-hidden rounded-2xl animate-fade-rise-delay">
              <img 
                src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2000&auto=format&fit=crop" 
                alt="Misty mountain" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                onError={(e) => { e.currentTarget.src = "https://placehold.co/800x600/e2e8f0/1e293b?text=Nature+Kindom"; }}
              />
            </div>
            <div className="relative aspect-square md:aspect-auto md:h-[238px] overflow-hidden rounded-2xl animate-fade-rise-delay-2">
              <img 
                src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2000&auto=format&fit=crop" 
                alt="Nature details" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                onError={(e) => { e.currentTarget.src = "https://placehold.co/800x600/e2e8f0/1e293b?text=Nature+Kindom"; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
