const Testimonials = () => {
  // TODO: Replace with actual client testimonials and photos
  const testimonials = [
    {
      name: "Ramulu",
      title: "Layer Poultry Farm, Telangana", 
      quote: "Kuppismart has been a game-changer for my poultry farm. Not only did it help me save on feed costs and reduce mortality, but it also gave me peace of mind knowing that my birds are in safe hands.",
      avatar: "👨‍🌾"
    },
    {
      name: "Murgan", 
      title: "EC Poultry Farm Tamil Nadu",
      quote: "Kuppismart has been a valuable asset in maintaining optimal environmental conditions for my EC poultry farm. It has helped me reduce utility costs, improve bird health, and increase overall farm efficiency.",
      avatar: "👨‍💼"
    },
    {
      name: "Senthivel",
      title: "Broiler Poultry Farm Tamil Nadu", 
      quote: "I'm amazed at how Kuppismart has improved the efficiency of my broiler farm. The automation features have saved me time and money, while the data insights have helped me optimize feed management and reduce waste.",
      avatar: "👨‍🌾"
    }
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            We let our <span className="text-primary">clients</span> be our speaker
          </h2>
          <p className="text-muted-foreground text-lg">
            See how KuppiSmart is transforming farms with smart IoT solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-2xl mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
              <p className="text-muted-foreground italic leading-relaxed">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;