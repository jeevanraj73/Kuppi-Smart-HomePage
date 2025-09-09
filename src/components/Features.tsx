const Features = () => {
  const features = [
    {
      title: "Energy Efficiency",
      description: "Optimize energy consumption with smart monitoring and automated controls",
      icon: "⚡"
    },
    {
      title: "Precision Monitoring", 
      description: "Real-time data collection and analysis for informed decision making",
      icon: "📊"
    },
    {
      title: "Automated Systems",
      description: "Reduce manual labor with intelligent automation solutions",
      icon: "🤖"
    },
    {
      title: "AI-Driven Insights",
      description: "Advanced analytics and machine learning for predictive maintenance",
      icon: "🧠"
    },
    {
      title: "Remote Support",
      description: "24/7 monitoring and remote troubleshooting capabilities",
      icon: "📱"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">
            Unique Selling Points
          </h2>
          <p className="text-muted-foreground text-lg">(USP)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.slice(0, 3).map((feature, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {features.slice(3).map((feature, index) => (
            <div key={index + 3} className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;