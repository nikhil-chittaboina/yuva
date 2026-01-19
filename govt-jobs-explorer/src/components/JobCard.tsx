import { Calendar, MapPin, Users, GraduationCap, Building2, ExternalLink, Clock } from "lucide-react";
import { Job } from "@/data/mockJobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

interface JobCardProps {
  job: Job;
  onViewDetails: (job: Job) => void;
}

const JobCard = ({ job, onViewDetails }: JobCardProps) => {
  const getStateColor = (state: string) => {
    switch (state) {
      case "Telangana":
        return "bg-telangana/10 text-telangana border-telangana/20";
      case "Andhra Pradesh":
        return "bg-andhra/10 text-andhra border-andhra/20";
      default:
        return "bg-both-states/10 text-both-states border-both-states/20";
    }
  };

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case "Police":
        return "bg-police/10 text-police";
      case "Education":
        return "bg-education/10 text-education";
      case "Health":
        return "bg-health/10 text-health";
      case "Engineering":
        return "bg-engineering/10 text-engineering";
      case "Central Govt":
        return "bg-central/10 text-central";
      default:
        return "bg-state/10 text-state";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-success text-success-foreground";
      case "Upcoming":
        return "bg-warning text-warning-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const formatDate = (dateStr: string) => {
    if (dateStr === "NOT AVAILABLE") return "TBA";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getDaysRemaining = () => {
    if (job.important_dates.application_end === "NOT AVAILABLE") return null;
    const endDate = new Date(job.important_dates.application_end);
    const today = new Date();
    const diff = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return null;
    if (diff === 0) return "Last day!";
    if (diff === 1) return "1 day left";
    return `${diff} days left`;
  };

  const daysRemaining = getDaysRemaining();

  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
      {/* Status Badge */}
      <div className="absolute top-4 right-4 z-10">
        <Badge className={`${getStatusBadge(job.job_status)} font-semibold`}>
          {job.job_status}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        {/* Department & Type Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="outline" className={getStateColor(job.state)}>
            <MapPin className="h-3 w-3 mr-1" />
            {job.state}
          </Badge>
          <Badge variant="secondary" className={getJobTypeColor(job.job_type)}>
            {job.job_type}
          </Badge>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-bold text-foreground leading-tight pr-16 group-hover:text-primary transition-colors">
          {job.title}
        </h3>

        {/* Department */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
          <Building2 className="h-4 w-4 shrink-0" />
          <span className="truncate">{job.department}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Key Info Grid */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4 text-primary" />
            <span>
              <strong className="text-foreground">{job.total_vacancies}</strong> vacancies
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <GraduationCap className="h-4 w-4 text-primary" />
            <span className="truncate">{job.qualification_required[0]}</span>
          </div>
        </div>

        {/* Salary */}
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground mb-1">Salary Range</p>
          <p className="text-sm font-semibold text-foreground">{job.salary_details}</p>
        </div>

        {/* Important Dates */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Apply by
            </span>
            <span className="font-medium text-foreground">
              {formatDate(job.important_dates.application_end)}
            </span>
          </div>
          {daysRemaining && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-warning" />
              <span className="text-sm font-medium text-warning">{daysRemaining}</span>
            </div>
          )}
        </div>

        {/* Summary */}
        <p className="text-sm text-muted-foreground line-clamp-2">{job.summary}</p>
      </CardContent>

      <CardFooter className="flex gap-2 pt-0">
        <Button
          variant="default"
          className="flex-1"
          onClick={() => onViewDetails(job)}
        >
          View Details
        </Button>
        <Button
          variant="outline"
          size="icon"
          asChild
        >
          <a
            href={job.official_application_link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Apply on official website"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default JobCard;
