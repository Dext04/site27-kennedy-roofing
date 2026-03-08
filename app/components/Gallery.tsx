const projects = [
  {
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    title: "Complete Re-Roof",
    location: "Salford",
    description: "Full slate roof replacement on a Victorian terrace",
  },
  {
    image:
      "https://images.unsplash.com/photo-1632759145351-1d592919f522?w=600&q=80",
    title: "Flat Roof Replacement",
    location: "Trafford",
    description: "GRP fibreglass flat roof on a rear extension",
  },
  {
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    title: "Chimney Repointing",
    location: "Stockport",
    description: "Full chimney stack repoint and new lead flashing",
  },
  {
    image:
      "https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?w=600&q=80",
    title: "Slate Roof Repair",
    location: "Didsbury",
    description: "Emergency slate repair after storm damage",
  },
];

export default function Gallery() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-warm font-semibold text-sm uppercase tracking-wider mb-3">
            Recent Work
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-navy mb-4">
            Projects Across Manchester
          </h2>
          <p className="text-slate-mid text-lg">
            A selection of recent roofing projects completed for homeowners in
            the Greater Manchester area.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} in ${project.location}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-navy/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
                  {project.location}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg text-navy mb-1">
                  {project.title}
                </h3>
                <p className="text-slate-mid text-sm">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
