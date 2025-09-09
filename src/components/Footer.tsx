const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">K</span>
              </div>
              <span className="text-xl font-bold">
                KUPPI<span className="text-primary">SMART</span>
              </span>
            </div>
            <p className="text-background/80 mb-4">
              Smarter Today, Sustainable Tomorrow
            </p>
            <p className="text-background/70 text-sm leading-relaxed">
              Transforming agriculture and industry through innovative IoT solutions 
              for enhanced productivity, efficiency, and environmental sustainability.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#solutions" className="text-background/70 hover:text-primary transition-colors">Solutions</a></li>
              <li><a href="#services" className="text-background/70 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#about" className="text-background/70 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-background/70 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-sm text-background/70">
              <p>📍 T-Hub Phase 2, Hyderabad</p>
              <p>📞 +91-8688484493</p>
              <p>✉️ akhilreddy@livestockify.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © 2024 KuppiSmart. All rights reserved. | Smarter Today, Sustainable Tomorrow
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;