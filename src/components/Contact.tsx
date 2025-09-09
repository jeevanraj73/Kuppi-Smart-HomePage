import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-primary/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-primary rounded-2xl p-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
              Get In Touch with Us!
            </h2>
            <p className="text-primary-foreground/90 mb-8">
              Have a question or need a tailored IoT solution? Fill out the form, and our team will reach out to you soon!
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Name"
                  className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/70"
                />
                <Input
                  type="email"
                  placeholder="Email"
                  className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/70"
                />
              </div>
              
              <Input
                placeholder="Subject" 
                className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/70"
              />
              
              <Textarea
                placeholder="Message"
                rows={4}
                className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/70"
              />
              
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full">
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="text-2xl font-bold text-card-foreground mb-8">
              Contact Details
            </h3>

            <div className="space-y-8">
              <div>
                <h4 className="font-semibold text-card-foreground mb-3">Address</h4>
                <div className="flex items-start space-x-3">
                  <span className="text-secondary mt-1">📍</span>
                  <p className="text-muted-foreground">
                    {/* TODO: Replace with actual address */}
                    T-Hub Phase 2, Hyderabad
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-card-foreground mb-3">Phone</h4>
                <div className="flex items-center space-x-3">
                  <span className="text-secondary">📞</span>
                  <p className="text-muted-foreground">
                    {/* TODO: Replace with actual phone number */}
                    +91-8688484493
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-card-foreground mb-3">Email</h4>
                <div className="flex items-center space-x-3">
                  <span className="text-secondary">✉️</span>
                  <p className="text-muted-foreground">
                    {/* TODO: Replace with actual email */}
                    akhilreddy@livestockify.com
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-card-foreground mb-6">Follow us on</h4>
                <div className="flex space-x-4">
                  {/* TODO: Replace with actual social media links */}
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-secondary/20 transition-colors">
                    <span>📘</span>
                  </div>
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-secondary/20 transition-colors">
                    <span>🐦</span>
                  </div>
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-secondary/20 transition-colors">
                    <span>💼</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;