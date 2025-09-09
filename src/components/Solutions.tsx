const Solutions = () => {
  const solutions = [
    {
      title: "Smart IoT Solutions for Efficient Sewage Water Treatment",
      image: "🏭",
      description: "Advanced monitoring and control systems for water treatment facilities"
    },
    {
      title: "IoT Smart Solutions for Shrimp & Aqua Farming", 
      image: "🦐",
      description: "Precision aquaculture management with real-time water quality monitoring"
    },
    {
      title: "IoT-Powered Smart Solutions for Efficient Poultry Farming",
      image: "🐔", 
      description: "Automated climate control and health monitoring for poultry operations"
    },
    {
      title: "IoT Smart Solutions for Hydroponic & Controlled Farming",
      image: "🌱",
      description: "Precise nutrient delivery and environmental control for optimal crop growth"
    },
    {
      title: "IoT-Driven Smart Automation for Industrial Efficiency", 
      image: "🏭",
      description: "Comprehensive industrial automation and monitoring solutions"
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">
            Innovative Solutions We Offer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className="group bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
              {/* TODO: Replace with actual solution images */}
              <div className="h-48 bg-muted flex items-center justify-center text-6xl">
                {solution.image}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;