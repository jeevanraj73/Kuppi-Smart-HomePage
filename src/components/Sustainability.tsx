const Sustainability = () => {
  const sdgGoals = [
    { number: "2", title: "ZERO HUNGER", color: "bg-yellow-500" },
    { number: "3", title: "GOOD HEALTH AND WELL-BEING", color: "bg-green-500" }, 
    { number: "6", title: "CLEAN WATER AND SANITATION", color: "bg-blue-400" },
    { number: "7", title: "AFFORDABLE AND CLEAN ENERGY", color: "bg-yellow-400" },
    { number: "8", title: "DECENT WORK AND ECONOMIC GROWTH", color: "bg-red-600" },
    { number: "9", title: "INDUSTRY, INNOVATION AND INFRASTRUCTURE", color: "bg-orange-500" },
    { number: "12", title: "RESPONSIBLE CONSUMPTION AND PRODUCTION", color: "bg-yellow-700" },
    { number: "13", title: "CLIMATE ACTION", color: "bg-green-600" }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Sustainability Commitment */}
        <div className="text-center mb-20 relative">
          {/* TODO: Replace with actual sustainability image */}
          <div className="h-64 bg-muted rounded-2xl flex items-center justify-center mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
            <div className="text-6xl relative z-10">🤝</div>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Our Commitment to <span className="text-primary">Sustainability</span>
          </h2>
          
          <div className="w-32 h-2 bg-primary rounded-full mx-auto mb-2"></div>
          <div className="w-4 h-4 bg-primary rounded-full mx-auto"></div>
        </div>

        {/* Custom IoT Solutions */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="text-6xl mr-4">⚙️</div>
            <div className="text-6xl">💡</div>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Custom IoT Solutions for Your Business
          </h2>
        </div>

        {/* UN SDG Goals */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {sdgGoals.map((goal, index) => (
            <div key={index} className={`${goal.color} text-white p-4 rounded-lg aspect-square flex flex-col justify-center items-start text-left shadow-lg hover:shadow-xl transition-all duration-300`}>
              <div className="text-2xl font-bold mb-2">{goal.number}</div>
              <div className="text-sm font-semibold leading-tight">{goal.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sustainability;