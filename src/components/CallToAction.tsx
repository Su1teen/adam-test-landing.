import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const CallToAction = () => {
  const benefits = [
    "30-day free trial",
    "Professional installation included", 
    "24/7 customer support",
    "Money-back guarantee"
  ];

  return (
    <section className="py-20 sm:py-28 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main CTA */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-6 sm:mb-8">
            Ready to Live <span className="text-gradient">Smarter</span>?
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-foreground-muted max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-12">
            Join over 50,000 households already experiencing the future of home automation.
          </p>
          
          <div className="glass-strong rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
              {/* Left: Benefits */}
              <div className="space-y-4 sm:space-y-6 order-2 md:order-1">
                <h3 className="text-2xl sm:text-3xl font-light mb-6 sm:mb-8">What you get:</h3>
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 sm:gap-4">
                    <CheckCircle className="w-5 sm:w-6 h-5 sm:h-6 text-accent-blue flex-shrink-0" />
                    <span className="text-base sm:text-lg text-foreground-muted">{benefit}</span>
                  </div>
                ))}
                
                <div className="pt-4 sm:pt-6">
                  <div className="text-3xl sm:text-4xl font-light text-gradient mb-2">$99/month</div>
                  <div className="text-sm sm:text-base text-foreground-muted">
                    Start your smart home transformation today
                  </div>
                </div>
              </div>
              
              {/* Right: Action */}
              <div className="space-y-4 sm:space-y-6 order-1 md:order-2">
                <Button variant="gradient" size="lg" className="w-full group text-base sm:text-lg h-14 sm:h-16">
                  Start Free Trial
                  <ArrowRight className="w-5 sm:w-6 h-5 sm:h-6 ml-2 sm:ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button variant="hero" size="lg" className="w-full h-12 sm:h-14 text-sm sm:text-base">
                  Schedule Demo Call
                </Button>
                
                <div className="text-center text-xs sm:text-sm text-foreground-muted">
                  No credit card required • Cancel anytime • Setup in under 24 hours
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center">
          <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              <div>
                <div className="text-2xl sm:text-3xl font-light text-gradient mb-1 sm:mb-2">50K+</div>
                <div className="text-xs sm:text-sm text-foreground-muted">Happy Homes</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-light text-gradient mb-1 sm:mb-2">4.9★</div>
                <div className="text-xs sm:text-sm text-foreground-muted">App Store Rating</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-light text-gradient mb-1 sm:mb-2">99.9%</div>
                <div className="text-xs sm:text-sm text-foreground-muted">Uptime</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-light text-gradient mb-1 sm:mb-2">24/7</div>
                <div className="text-xs sm:text-sm text-foreground-muted">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;