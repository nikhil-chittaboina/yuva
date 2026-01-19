import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import { mockJobs, Job } from "@/data/mockJobs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Shield,
  Bell,
  Calendar,
  Building2,
  GraduationCap,
  Stethoscope,
  Train,
  Zap,
  BadgeCheck,
} from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Get featured jobs (open status, sorted by vacancies)
  const featuredJobs = mockJobs
    .filter((job) => job.job_status === "Open")
    .sort((a, b) => {
      const aVac = parseInt(a.total_vacancies.replace(/,/g, "")) || 0;
      const bVac = parseInt(b.total_vacancies.replace(/,/g, "")) || 0;
      return bVac - aVac;
    })
    .slice(0, 6);

  const categories = [
    { icon: Building2, label: "State Govt", count: 4, color: "text-state" },
    { icon: Shield, label: "Police", count: 1, color: "text-police" },
    { icon: GraduationCap, label: "Education", count: 1, color: "text-education" },
    { icon: Stethoscope, label: "Health", count: 1, color: "text-health" },
    { icon: Train, label: "Railways", count: 1, color: "text-central" },
    { icon: Zap, label: "Engineering", count: 1, color: "text-engineering" },
  ];

  const features = [
    {
      icon: Shield,
      title: "100% Official Sources",
      description: "Every notification is verified from official government portals (.gov.in, .nic.in)",
    },
    {
      icon: Bell,
      title: "Real-time Updates",
      description: "Get instant notifications when new jobs are posted or deadlines change",
    },
    {
      icon: Calendar,
      title: "Exam Calendar",
      description: "Never miss an important date with our comprehensive exam schedule tracker",
    },
    {
      icon: BadgeCheck,
      title: "Smart Filtering",
      description: "Find jobs matching your qualification, location, and preferences instantly",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <section className="py-16 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              Browse by Category
            </h2>
            <p className="text-muted-foreground">
              Find opportunities across different government sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, index) => (
              <Card
                key={cat.label}
                className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary/30 animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => navigate(`/jobs?type=${encodeURIComponent(cat.label)}`)}
              >
                <CardContent className="flex flex-col items-center text-center p-6">
                  <div className={`mb-3 ${cat.color}`}>
                    <cat.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">{cat.count} jobs</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                Featured Opportunities
              </h2>
              <p className="text-muted-foreground">
                Top government jobs with the highest vacancies
              </p>
            </div>
            <Button variant="outline" onClick={() => navigate("/jobs")}>
              View All Jobs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job, index) => (
              <div
                key={job.job_id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <JobCard job={job} onViewDetails={setSelectedJob} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              Why Choose GovJobs TS/AP?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing accurate, timely, and verified government job information
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="border-0 bg-card shadow-md animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Never Miss a Government Job Notification
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Subscribe to receive instant alerts for new job postings matching your preferences.
            Stay ahead in your career journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Bell className="mr-2 h-5 w-5" />
              Subscribe for Alerts
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => navigate("/jobs")}
            >
              Browse All Jobs
            </Button>
          </div>
        </div>
      </section>

      <Footer />

      {/* Job Detail Modal */}
      <JobDetailModal
        job={selectedJob}
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
};

export default Index;
