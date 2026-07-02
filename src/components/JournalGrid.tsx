const posts = [
  {
    id: 1,
    title: "The Whispering Pines",
    date: "October 12, 2026",
    excerpt: "A reflection on the ancient trees that border our northern ridge, and the silence they keep.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Morning Mist in the Valley",
    date: "September 28, 2026",
    excerpt: "Watching the world wake up from the porch of the main lodge as the fog rolls down the mountainside.",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Gathering at the Hearth",
    date: "September 15, 2026",
    excerpt: "How our community comes together as the nights grow colder, sharing stories of the harvest.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEJAzu5aTrvg0yPTkww7slPkkHuIjxHKsxRnF6YOnvsQ&s=10"
  }
];

export default function JournalGrid() {
  return (
    <section id="journal" className="relative z-10 w-full bg-[#f9f9f9] py-32 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16 animate-fade-rise">
          <div>
            <h2 className="font-display text-5xl md:text-6xl text-foreground tracking-tight">
              Journal
            </h2>
            <p className="text-muted text-lg mt-4 max-w-lg">
              Notes, observations, and stories from our quiet corner of the world.
            </p>
          </div>
          <a href="#" className="hidden md:inline-block text-foreground font-medium border-b border-foreground pb-1 hover:text-muted hover:border-muted transition-colors">
            View All Entries
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className={`group cursor-pointer flex flex-col gap-6 ${index === 0 ? 'animate-fade-rise' : index === 1 ? 'animate-fade-rise-delay' : 'animate-fade-rise-delay-2'
                }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => { e.currentTarget.src = "https://placehold.co/800x600/e2e8f0/1e293b?text=Nature+Kindom"; }}
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-xl"></div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium text-muted uppercase tracking-wider">{post.date}</span>
                <h3 className="font-display text-2xl text-foreground">{post.title}</h3>
                <p className="text-muted leading-relaxed line-clamp-2">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a href="#" className="inline-block text-foreground font-medium border-b border-foreground pb-1 hover:text-muted hover:border-muted transition-colors">
            View All Entries
          </a>
        </div>
      </div>
    </section>
  );
}
