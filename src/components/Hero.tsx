import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              Smart IoT Solutions for a{' '}
              <span className="text-primary">Sustainable Future</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-lg">
              Harness the power of IoT to optimize productivity, enhance efficiency, and build a greener tomorrow
            </p>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-medium">
              📞 Contact Us
            </Button>
          </div>

          {/* IoT Devices Showcase */}
          <div className="relative">
            {/* TODO: Replace with actual IoT device images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                <div className="w-full h-32 bg-muted rounded flex items-center justify-center mb-3">
                  <span className="text-muted-foreground text-sm">IoT Device 1</span>
                </div>
                <p className="text-sm font-medium">Smart Monitor</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                <div className="w-full h-32 bg-muted rounded flex items-center justify-center mb-3">
                  <span className="text-muted-foreground text-sm">IoT Device 2</span>
                </div>
                <p className="text-sm font-medium">Control Unit</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                <div className="w-full h-32 bg-muted rounded flex items-center justify-center mb-3">
                  <span className="text-muted-foreground text-sm">IoT Device 3</span>
                </div>
                <p className="text-sm font-medium">Sensor Array</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                <div className="w-full h-32 bg-muted rounded flex items-center justify-center mb-3">
                  <span className="text-muted-foreground text-sm">IoT Device 4</span>
                </div>
                <p className="text-sm font-medium">Gateway Hub</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;