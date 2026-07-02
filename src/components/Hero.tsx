export default function Hero() {
  return (
    <section 
      id="home"
      className="relative z-10 w-full flex flex-col items-center justify-center text-center px-6 pb-40"
      style={{ paddingTop: 'calc(8rem - 75px)' }}
    >
      <h1 
        className="font-display font-normal text-foreground text-5xl sm:text-7xl md:text-8xl max-w-7xl animate-fade-rise"
        style={{ lineHeight: 0.95, letterSpacing: '-2.46px' }}
      >
        Beyond <span className="text-muted italic">silence,</span> we build <span className="text-muted italic">the eternal.</span>
      </h1>
      
      <p className="text-muted text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
        Building platforms for brilliant minds, fearless makers, and thoughtful souls. Through the noise, we craft digital havens for deep work and pure flows.
      </p>

      <button className="bg-foreground text-background rounded-full px-14 py-5 text-base mt-12 transition-transform hover:scale-[1.03] active:scale-95 animate-fade-rise-delay-2 cursor-pointer">
        Begin Journey
      </button>
    </section>
  );
}
