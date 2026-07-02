export default function Navbar() {
  return (
    <nav className="relative z-10 w-full bg-background/30 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">
        {/* Logo */}
        <a href="/" className="font-display text-foreground text-3xl tracking-tight">
          Nature Kindom<sup className="text-xl align-super">®</sup>
        </a>

        {/* Menu Items */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-sm text-foreground transition-colors hover:text-foreground">Home</a>
          <a href="#studio" className="text-sm text-muted transition-colors hover:text-foreground">Studio</a>
          <a href="#about" className="text-sm text-muted transition-colors hover:text-foreground">About</a>
          <a href="#journal" className="text-sm text-muted transition-colors hover:text-foreground">Journal</a>
          <a href="#reach-us" className="text-sm text-muted transition-colors hover:text-foreground">Reach Us</a>
        </div>

        {/* CTA Button */}
        <button className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer">
          Begin Journey
        </button>
      </div>
    </nav>
  );
}
