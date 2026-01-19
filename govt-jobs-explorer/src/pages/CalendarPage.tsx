import { useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mockJobs } from "@/data/mockJobs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Clock, FileText } from "lucide-react";

interface CalendarEvent {
  date: string;
  title: string;
  type: "application_start" | "application_end" | "exam_date" | "result_date";
  jobId: string;
  state: string;
  department: string;
}

const CalendarPage = () => {
  const calendarEvents = useMemo(() => {
    const events: CalendarEvent[] = [];

    mockJobs.forEach((job) => {
      const dates = job.important_dates;

      if (dates.application_start !== "NOT AVAILABLE") {
        events.push({
          date: dates.application_start,
          title: `Applications Open: ${job.title}`,
          type: "application_start",
          jobId: job.job_id,
          state: job.state,
          department: job.department,
        });
      }

      if (dates.application_end !== "NOT AVAILABLE") {
        events.push({
          date: dates.application_end,
          title: `Last Date: ${job.title}`,
          type: "application_end",
          jobId: job.job_id,
          state: job.state,
          department: job.department,
        });
      }

      if (dates.exam_date !== "NOT AVAILABLE") {
        events.push({
          date: dates.exam_date,
          title: `Exam: ${job.title}`,
          type: "exam_date",
          jobId: job.job_id,
          state: job.state,
          department: job.department,
        });
      }

      if (dates.result_date !== "NOT AVAILABLE") {
        events.push({
          date: dates.result_date,
          title: `Results: ${job.title}`,
          type: "result_date",
          jobId: job.job_id,
          state: job.state,
          department: job.department,
        });
      }
    });

    // Sort by date
    events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return events;
  }, []);

  const groupedEvents = useMemo(() => {
    const groups: { [month: string]: CalendarEvent[] } = {};

    calendarEvents.forEach((event) => {
      const date = new Date(event.date);
      const monthKey = date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

      if (!groups[monthKey]) {
        groups[monthKey] = [];
      }
      groups[monthKey].push(event);
    });

    return groups;
  }, [calendarEvents]);

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "application_start":
        return "bg-success text-success-foreground";
      case "application_end":
        return "bg-destructive text-destructive-foreground";
      case "exam_date":
        return "bg-primary text-primary-foreground";
      case "result_date":
        return "bg-info text-info-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getEventTypeLabel = (type: string) => {
    switch (type) {
      case "application_start":
        return "Applications Open";
      case "application_end":
        return "Last Date";
      case "exam_date":
        return "Exam";
      case "result_date":
        return "Results";
      default:
        return type;
    }
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case "Telangana":
        return "border-telangana/50 bg-telangana/5";
      case "Andhra Pradesh":
        return "border-andhra/50 bg-andhra/5";
      default:
        return "border-both-states/50 bg-both-states/5";
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      day: date.getDate(),
      weekday: date.toLocaleDateString("en-IN", { weekday: "short" }),
      full: date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };
  };

  // Filter to show only future or today's events
  const upcomingEvents = calendarEvents.filter(
    (event) => new Date(event.date) >= new Date(new Date().setHours(0, 0, 0, 0))
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Calendar className="h-8 w-8 text-primary" />
            Exam Calendar
          </h1>
          <p className="text-muted-foreground">
            Track all important dates for upcoming government exams
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { type: "application_start", label: "Applications Open" },
            { type: "application_end", label: "Last Date" },
            { type: "exam_date", label: "Exam Date" },
            { type: "result_date", label: "Results" },
          ].map((item) => (
            <div key={item.type} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${getEventTypeColor(item.type)}`} />
              <span className="text-sm text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Calendar Timeline */}
        <div className="space-y-8">
          {Object.entries(groupedEvents).map(([month, events]) => {
            const futureEvents = events.filter(
              (e) => new Date(e.date) >= new Date(new Date().setHours(0, 0, 0, 0))
            );
            if (futureEvents.length === 0) return null;

            return (
              <Card key={month}>
                <CardHeader className="pb-4">
                  <CardTitle className="font-display text-xl">{month}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {futureEvents.map((event, index) => {
                    const dateInfo = formatDate(event.date);
                    return (
                      <div
                        key={`${event.jobId}-${event.type}-${index}`}
                        className={`flex gap-4 p-4 rounded-lg border ${getStateColor(event.state)} animate-fade-in`}
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        {/* Date Badge */}
                        <div className="flex flex-col items-center justify-center w-14 shrink-0">
                          <span className="text-2xl font-bold text-foreground">{dateInfo.day}</span>
                          <span className="text-xs text-muted-foreground uppercase">
                            {dateInfo.weekday}
                          </span>
                        </div>

                        {/* Event Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <Badge className={getEventTypeColor(event.type)}>
                              {getEventTypeLabel(event.type)}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              <MapPin className="h-3 w-3 mr-1" />
                              {event.state}
                            </Badge>
                          </div>
                          <h3 className="font-semibold text-foreground truncate">{event.title}</h3>
                          <p className="text-sm text-muted-foreground truncate">{event.department}</p>
                        </div>

                        {/* Date Display */}
                        <div className="hidden sm:flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          {dateInfo.full}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            );
          })}

          {upcomingEvents.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No upcoming events</h3>
              <p className="text-muted-foreground">
                Check back later for new exam dates and deadlines.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CalendarPage;
