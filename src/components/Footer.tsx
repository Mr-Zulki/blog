export default function Footer() {
  return (
    <footer id="reach-us" className="relative z-10 w-full bg-background border-t border-black/5 py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <a href="#home" className="font-display text-foreground text-3xl tracking-tight">
            Nature Kindom<sup className="text-xl align-super">®</sup>
          </a>
          <p className="text-muted text-sm">Beyond silence, we build the eternal.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted">
          <a href="#home" className="transition-colors hover:text-foreground">Home</a>
          <a href="#studio" className="transition-colors hover:text-foreground">Studio</a>
          <a href="#about" className="transition-colors hover:text-foreground">About</a>
          <a href="#journal" className="transition-colors hover:text-foreground">Journal</a>
          <a href="#reach-us" className="transition-colors hover:text-foreground">Reach Us</a>
        </div>
        
        <div className="text-muted text-sm text-center md:text-right">
          &copy; {new Date().getFullYear()} Nature Kindom. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
