import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JobCard from "@/components/JobCard";
import JobFilters from "@/components/JobFilters";
import JobDetailModal from "@/components/JobDetailModal";
import { Job } from "@/data/mockJobs";
import { Briefcase } from "lucide-react";

const JobsPage = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [stateFilter, setStateFilter] = useState("all");
  const [jobTypeFilter, setJobTypeFilter] = useState("all");
  const [qualificationFilter, setQualificationFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch real jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3001/api/jobs');
        if (response.ok) {
          const data = await response.json();
          setJobs(data);
        } else {
          console.error('Failed to fetch jobs from backend');
          setJobs([]);
        }
      } catch (error) {
        console.error('Error fetching jobs:', error);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          job.title.toLowerCase().includes(query) ||
          job.department.toLowerCase().includes(query) ||
          (job.summary && job.summary.toLowerCase().includes(query)) ||
          (job.qualification_required && job.qualification_required.some((q: string) => q.toLowerCase().includes(query)));
        if (!matchesSearch) return false;
      }

      // State filter
      if (stateFilter !== "all") {
        if (job.state !== stateFilter && job.state !== "Both") return false;
      }

      // Job type filter
      if (jobTypeFilter !== "all" && job.job_type !== jobTypeFilter) return false;

      // Qualification filter
      if (qualificationFilter !== "all") {
        if (!job.qualification_required || !job.qualification_required.includes(qualificationFilter)) return false;
      }

      // Status filter
      if (statusFilter !== "all" && job.job_status !== statusFilter) return false;

      return true;
    });
  }, [searchQuery, stateFilter, jobTypeFilter, qualificationFilter, statusFilter, jobs]);

  const clearFilters = () => {
    setSearchQuery("");
    setStateFilter("all");
    setJobTypeFilter("all");
    setQualificationFilter("all");
    setStatusFilter("all");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Browse Government Jobs
          </h1>
          <p className="text-muted-foreground">
            Discover {filteredJobs.length} verified job notifications from official sources
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <JobFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            stateFilter={stateFilter}
            onStateChange={setStateFilter}
            jobTypeFilter={jobTypeFilter}
            onJobTypeChange={setJobTypeFilter}
            qualificationFilter={qualificationFilter}
            onQualificationChange={setQualificationFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            onClearFilters={clearFilters}
          />
        </div>

        {/* Job Grid */}
        {loading ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Loading jobs from backend...</p>
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job, index) => (
              <div
                key={job.job_id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <JobCard job={job} onViewDetails={setSelectedJob} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Briefcase className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No jobs found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filters to find more opportunities.
            </p>
            <button
              onClick={clearFilters}
              className="text-primary hover:underline font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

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

export default JobsPage;
