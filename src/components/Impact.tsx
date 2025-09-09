const Impact = () => {
  const impactStats = [
    {
      number: "100+",
      description: "clients using smart IoT solutions",
      icon: "🏭"
    },
    {
      number: "25%", 
      description: "increase in productivity",
      icon: "📈"
    },
    {
      number: "40%",
      description: "Natural resource and water waste slashed by",
      icon: "🌱"
    }
  ];

  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
            Our Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {impactStats.map((stat, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="text-6xl mb-4">
                {stat.icon}
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-primary-foreground">
                {stat.number}
              </div>
              <p className="text-lg text-primary-foreground/90">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;