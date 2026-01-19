import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Job } from "@/data/mockJobs";
import {
  MapPin,
  Building2,
  Users,
  GraduationCap,
  Calendar,
  IndianRupee,
  FileText,
  ExternalLink,
  CheckCircle2,
  Clock,
  Shield,
} from "lucide-react";

interface JobDetailModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
}

const JobDetailModal = ({ job, isOpen, onClose }: JobDetailModalProps) => {
  if (!job) return null;

  const formatDate = (dateStr: string) => {
    if (dateStr === "NOT AVAILABLE") return "To be announced";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className={getStateColor(job.state)}>
              <MapPin className="h-3 w-3 mr-1" />
              {job.state}
            </Badge>
            <Badge className={getStatusBadge(job.job_status)}>{job.job_status}</Badge>
          </div>
          <DialogTitle className="font-display text-2xl leading-tight">
            {job.title}
          </DialogTitle>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Building2 className="h-4 w-4" />
            <span>{job.department}</span>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Summary */}
          <p className="text-muted-foreground">{job.summary}</p>

          <Separator />

          {/* Key Information Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4 text-primary" />
                Total Vacancies
              </div>
              <p className="font-semibold text-lg">{job.total_vacancies}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <GraduationCap className="h-4 w-4 text-primary" />
                Qualification
              </div>
              <p className="font-medium">{job.qualification_required.join(", ")}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                Age Limit
              </div>
              <p className="font-medium">
                {job.age_limit.minimum} - {job.age_limit.maximum} years
              </p>
              <p className="text-xs text-muted-foreground">{job.age_limit.relaxation}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <IndianRupee className="h-4 w-4 text-primary" />
                Salary
              </div>
              <p className="font-medium">{job.salary_details}</p>
            </div>
          </div>

          <Separator />

          {/* Application Fee */}
          <div className="rounded-lg bg-muted/50 p-4">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <IndianRupee className="h-4 w-4" />
              Application Fee
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">General/OBC:</span>
                <span className="ml-2 font-medium">{job.application_fee.general}</span>
              </div>
              <div>
                <span className="text-muted-foreground">SC/ST/PWD:</span>
                <span className="ml-2 font-medium">{job.application_fee.reserved}</span>
              </div>
            </div>
          </div>

          {/* Important Dates */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Important Dates
            </h4>
            <div className="space-y-3">
              {[
                { label: "Notification Release", date: job.important_dates.notification_release },
                { label: "Application Start", date: job.important_dates.application_start },
                { label: "Application End", date: job.important_dates.application_end },
                { label: "Exam Date", date: job.important_dates.exam_date },
                { label: "Result Date", date: job.important_dates.result_date },
              ].map((item, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium">{formatDate(item.date)}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Selection Process */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Selection Process
            </h4>
            <div className="flex flex-wrap gap-2">
              {job.selection_process.map((step, index) => (
                <Badge key={index} variant="outline" className="bg-card">
                  {index + 1}. {step}
                </Badge>
              ))}
            </div>
          </div>

          {/* Verification Badge */}
          {job.source_verification.verified && (
            <div className="flex items-center gap-2 text-sm text-success bg-success/10 rounded-lg p-3">
              <Shield className="h-4 w-4" />
              <span>
                Verified from official source:{" "}
                <span className="font-medium">{job.source_verification.source_domain}</span>
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button asChild className="flex-1">
              <a
                href={job.official_application_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Apply Now
              </a>
            </Button>
            <Button variant="outline" asChild className="flex-1">
              <a
                href={job.official_notification_pdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-4 w-4 mr-2" />
                Download Notification
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobDetailModal;
