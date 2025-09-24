import { Shield, Cloud, Cpu, Globe, CheckCircle } from "lucide-react";

const Technology = () => {
  return (
    <section className="py-20 sm:py-28 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 bg-background-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 sm:mb-24 md:mb-32">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-6 sm:mb-8">
            Built for the <span className="text-gradient">Future</span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-foreground-muted max-w-4xl mx-auto mb-12 sm:mb-16">
            Advanced AI architecture designed for security, reliability, and seamless integration 
            with your existing smart home ecosystem.
          </p>
          
          {/* Trust Indicators - Responsive grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto mb-12 sm:mb-16 md:mb-20">
            <div className="text-center">
              <div className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <CheckCircle className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 text-white" />
              </div>
              <div className="text-xs sm:text-sm text-foreground-muted">Enterprise Grade</div>
            </div>
            <div className="text-center">
              <div className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <CheckCircle className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 text-white" />
              </div>
              <div className="text-xs sm:text-sm text-foreground-muted">SOC 2 Compliant</div>
            </div>
            <div className="text-center">
              <div className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <CheckCircle className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 text-white" />
              </div>
              <div className="text-xs sm:text-sm text-foreground-muted">GDPR Ready</div>
            </div>
            <div className="text-center">
              <div className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <CheckCircle className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 text-white" />
              </div>
              <div className="text-xs sm:text-sm text-foreground-muted">24/7 Monitoring</div>
            </div>
          </div>
        </div>

        {/* Technology Deep Dive */}
        <div className="space-y-16 sm:space-y-24 md:space-y-32">
          {/* Security */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-20 items-center">
            <div className="space-y-6 sm:space-y-8">
              <div className="w-16 sm:w-18 md:w-20 h-16 sm:h-18 md:h-20 bg-gradient-to-r from-accent-blue to-accent-cyan rounded-2xl p-4 sm:p-5 mb-6 sm:mb-8">
                <Shield className="w-full h-full text-white" />
              </div>
              
              <div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6">
                  <span className="text-gradient">Fortress-Level</span><br />Security
                </h3>
                <p className="text-lg sm:text-xl text-foreground-muted leading-relaxed mb-6 sm:mb-8">
                  Your privacy and security aren't just features—they're fundamental to everything ADAM does. 
                  Every data point is encrypted, every connection is secured, and your personal information 
                  never leaves your control.
                </p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan mt-2 sm:mt-3 flex-shrink-0" />
                  <div>
                    <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">End-to-End Encryption</div>
                    <div className="text-sm sm:text-base text-foreground-muted">Military-grade AES-256 encryption protects all data in transit and at rest</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan mt-2 sm:mt-3 flex-shrink-0" />
                  <div>
                    <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">Local Data Processing</div>
                    <div className="text-sm sm:text-base text-foreground-muted">Sensitive data stays on your devices, never transmitted to external servers</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan mt-2 sm:mt-3 flex-shrink-0" />
                  <div>
                    <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">Zero-Trust Architecture</div>
                    <div className="text-sm sm:text-base text-foreground-muted">Every device and connection is verified before access is granted</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-strong rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 relative overflow-hidden mt-8 lg:mt-0">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-6 sm:top-10 right-6 sm:right-10 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full blur-2xl sm:blur-3xl animate-pulse" />
                <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-r from-accent-cyan to-accent-blue rounded-full blur-2xl sm:blur-3xl animate-pulse delay-1000" />
              </div>
              
              <div className="relative z-10 text-center">
                <Shield className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 text-primary mx-auto mb-6 sm:mb-8" />
                <h4 className="text-xl sm:text-2xl font-light mb-4 sm:mb-6">Security Dashboard</h4>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <div className="glass rounded-lg sm:rounded-xl p-3 sm:p-4">
                    <div className="text-xl sm:text-2xl font-light text-gradient mb-1">256-bit</div>
                    <div className="text-xs text-foreground-muted">Encryption</div>
                  </div>
                  <div className="glass rounded-lg sm:rounded-xl p-3 sm:p-4">
                    <div className="text-xl sm:text-2xl font-light text-gradient mb-1">0</div>
                    <div className="text-xs text-foreground-muted">Breaches</div>
                  </div>
                  <div className="glass rounded-lg sm:rounded-xl p-3 sm:p-4">
                    <div className="text-xl sm:text-2xl font-light text-gradient mb-1">99.99%</div>
                    <div className="text-xs text-foreground-muted">Uptime</div>
                  </div>
                  <div className="glass rounded-lg sm:rounded-xl p-3 sm:p-4">
                    <div className="text-xl sm:text-2xl font-light text-gradient mb-1">24/7</div>
                    <div className="text-xs text-foreground-muted">Monitoring</div>
                  </div>
                </div>
                
                <div className="glass rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-xs sm:text-sm">Threat Detection</span>
                    <span className="text-xs text-accent-blue">Active</span>
                  </div>
                  <div className="w-full bg-glass-bg rounded-full h-2">
                    <div className="bg-gradient-to-r from-accent-blue to-accent-cyan h-2 rounded-full w-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Processing */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-20 items-center lg:grid-flow-col-dense">
            <div className="lg:col-start-2 space-y-6 sm:space-y-8">
              <div className="w-16 sm:w-18 md:w-20 h-16 sm:h-18 md:h-20 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-2xl p-4 sm:p-5 mb-6 sm:mb-8">
                <Cpu className="w-full h-full text-white" />
              </div>
              
              <div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6">
                  <span className="text-gradient">Hybrid AI</span><br />Processing
                </h3>
                <p className="text-lg sm:text-xl text-foreground-muted leading-relaxed mb-6 sm:mb-8">
                  The perfect balance of cloud intelligence and edge computing. Get instant responses 
                  for critical actions while leveraging massive computational power for complex learning 
                  and optimization tasks.
                </p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan mt-2 sm:mt-3 flex-shrink-0" />
                  <div>
                    <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">Edge Processing</div>
                    <div className="text-sm sm:text-base text-foreground-muted">Critical decisions happen locally in under 50ms</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan mt-2 sm:mt-3 flex-shrink-0" />
                  <div>
                    <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">Cloud Intelligence</div>
                    <div className="text-sm sm:text-base text-foreground-muted">Complex learning algorithms run on powerful cloud infrastructure</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan mt-2 sm:mt-3 flex-shrink-0" />
                  <div>
                    <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">Offline Resilience</div>
                    <div className="text-sm sm:text-base text-foreground-muted">Core functions work even when internet is unavailable</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-start-1 glass-strong rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 relative overflow-hidden mt-8 lg:mt-0">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-6 sm:top-10 left-6 sm:left-10 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full blur-2xl sm:blur-3xl animate-pulse delay-500" />
                <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full blur-2xl sm:blur-3xl animate-pulse delay-1500" />
              </div>
              
              <div className="relative z-10 text-center">
                <div className="flex items-center justify-center w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full mx-auto mb-6 sm:mb-8 animate-glow-pulse">
                  <Cpu className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-white" />
                </div>
                <h4 className="text-xl sm:text-2xl font-light mb-4 sm:mb-6">AI Performance</h4>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="glass rounded-lg sm:rounded-xl p-3 sm:p-4 text-left">
                    <div className="flex justify-between items-center mb-1 sm:mb-2">
                      <span className="text-xs sm:text-sm">Edge Processing Speed</span>
                      <span className="text-accent-purple text-xs sm:text-sm">47ms avg</span>
                    </div>
                    <div className="w-full bg-glass-bg rounded-full h-2">
                      <div className="bg-gradient-to-r from-accent-purple to-accent-cyan h-2 rounded-full w-5/6"></div>
                    </div>
                  </div>
                  
                  <div className="glass rounded-lg sm:rounded-xl p-3 sm:p-4 text-left">
                    <div className="flex justify-between items-center mb-1 sm:mb-2">
                      <span className="text-xs sm:text-sm">Cloud Sync</span>
                      <span className="text-accent-cyan text-xs sm:text-sm">Real-time</span>
                    </div>
                    <div className="w-full bg-glass-bg rounded-full h-2">
                      <div className="bg-gradient-to-r from-accent-cyan to-accent-purple h-2 rounded-full w-full animate-pulse"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-light text-gradient">8K+</div>
                      <div className="text-xs text-foreground-muted">Decisions/sec</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-light text-gradient">99.9%</div>
                      <div className="text-xs text-foreground-muted">Accuracy</div>
                    </div>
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

export default Technology;