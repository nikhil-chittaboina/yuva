import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Target, Users, MapPin } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              About GovJobs TS/AP
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Your trusted source for verified government job notifications from Telangana and Andhra Pradesh
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Our Mission
                </h2>
                <p className="text-muted-foreground mb-4">
                  We believe that access to accurate government job information should be simple, 
                  reliable, and free from misinformation. Our platform is dedicated to serving 
                  job aspirants in Telangana and Andhra Pradesh by providing verified notifications 
                  directly from official sources.
                </p>
                <p className="text-muted-foreground">
                  In a world where fake job notifications and misleading information are rampant, 
                  we stand as a beacon of trust. Every job listing on our platform is verified 
                  from official government websites, ensuring you never fall for fake notifications.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, label: "Verified Sources", value: "100%" },
                  { icon: Target, label: "Accuracy Rate", value: "99.9%" },
                  { icon: Users, label: "Job Seekers Helped", value: "50K+" },
                  { icon: MapPin, label: "States Covered", value: "2" },
                ].map((stat) => (
                  <Card key={stat.label} className="text-center">
                    <CardContent className="p-6">
                      <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                      <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
              How We Ensure Accuracy
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Official Source Monitoring",
                  description: "We continuously monitor official government portals like TSPSC, APPSC, SSC, and more for new notifications.",
                },
                {
                  step: "2",
                  title: "AI-Powered Verification",
                  description: "Our intelligent system extracts and validates data from official PDFs, ensuring accuracy of all details.",
                },
                {
                  step: "3",
                  title: "Human Review",
                  description: "Every notification undergoes a final human review before being published to our platform.",
                },
              ].map((item) => (
                <Card key={item.step}>
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Covered Sources */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-8">
              Official Sources We Monitor
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "TSPSC (tspsc.gov.in)",
                "APPSC (psc.ap.gov.in)",
                "TSLPRB (tslprb.in)",
                "SSC (ssc.nic.in)",
                "RRB Secunderabad",
                "TS GENCO",
                "AP Health Dept",
                "TS Education Dept",
              ].map((source) => (
                <div
                  key={source}
                  className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-foreground"
                >
                  {source}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
