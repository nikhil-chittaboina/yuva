import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight, Shield, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(searchQuery)}`);
  };

  const stats = [
    { value: "8+", label: "Active Notifications" },
    { value: "85K+", label: "Total Vacancies" },
    { value: "100%", label: "Official Sources" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background/20 to-transparent" />

      <div className="container relative mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-6 animate-fade-up">
            <Shield className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-primary-foreground">
              Verified Official Government Sources Only
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Your Gateway to
            <span className="block mt-2">
              <span className="text-accent">Government Careers</span>
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Discover the latest job notifications from Telangana & Andhra Pradesh. 
            Never miss an opportunity with real-time updates from official sources.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-8 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search jobs, departments, exams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-base bg-card border-0 shadow-lg"
              />
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg">
              Search Jobs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {["TSPSC Group-I", "Police Constable", "DSC Teacher", "SSC CGL", "Railway NTPC"].map((tag) => (
              <Button
                key={tag}
                variant="ghost"
                size="sm"
                onClick={() => navigate(`/jobs?search=${encodeURIComponent(tag)}`)}
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/20"
              >
                {tag}
              </Button>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-up" style={{ animationDelay: "0.5s" }}>
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* State Pills */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
          <div className="flex items-center gap-2 bg-telangana/20 backdrop-blur-sm rounded-full px-4 py-2 border border-telangana/30">
            <MapPin className="h-4 w-4 text-telangana" />
            <span className="text-sm font-medium text-primary-foreground">Telangana</span>
          </div>
          <div className="flex items-center gap-2 bg-andhra/20 backdrop-blur-sm rounded-full px-4 py-2 border border-andhra/30">
            <MapPin className="h-4 w-4 text-andhra" />
            <span className="text-sm font-medium text-primary-foreground">Andhra Pradesh</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
