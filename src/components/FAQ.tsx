import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // TODO: Replace with actual FAQ content
  const faqs = [
    {
      question: "What sets Kuppismart apart from other livestock management tools?",
      answer: "Kuppismart offers comprehensive IoT solutions specifically designed for agricultural and farming applications, with real-time monitoring, automated controls, and AI-driven insights that are tailored to improve efficiency and sustainability."
    },
    {
      question: "What is Kuppismart and how does it work?", 
      answer: "Kuppismart is an IoT-based smart monitoring and automation platform that helps optimize farming operations through sensors, data analytics, and automated control systems for better productivity and resource management."
    },
    {
      question: "What features make Kuppismart stand out?",
      answer: "Key features include real-time monitoring, automated environmental controls, predictive analytics, remote management capabilities, energy efficiency optimization, and comprehensive data insights for informed decision-making."
    },
    {
      question: "Can Kuppismart devices be tailored to meet the specific needs of my practice?",
      answer: "Yes, Kuppismart solutions are highly customizable and can be tailored to meet the specific requirements of different farming practices, whether it's poultry, aquaculture, hydroponics, or industrial applications."
    },
    {
      question: "Is Kuppismart suitable for both small farms and large-scale operations?",
      answer: "Absolutely. Kuppismart solutions are scalable and can be adapted for small family farms as well as large commercial operations, providing cost-effective solutions for businesses of all sizes."
    }
  ];

  return (
    <section id="faqs" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-primary text-lg font-medium">(FAQs)</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-2 border-primary rounded-xl overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between bg-card hover:bg-muted/20 transition-colors"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="text-lg font-medium text-card-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-6 h-6 text-secondary transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="px-6 py-4 bg-muted/10 border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;