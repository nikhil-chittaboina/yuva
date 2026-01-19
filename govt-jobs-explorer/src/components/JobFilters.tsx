import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { states, jobTypes, qualifications } from "@/data/mockJobs";

interface JobFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  stateFilter: string;
  onStateChange: (state: string) => void;
  jobTypeFilter: string;
  onJobTypeChange: (type: string) => void;
  qualificationFilter: string;
  onQualificationChange: (qual: string) => void;
  statusFilter: string;
  onStatusChange: (status: string) => void;
  onClearFilters: () => void;
}

const JobFilters = ({
  searchQuery,
  onSearchChange,
  stateFilter,
  onStateChange,
  jobTypeFilter,
  onJobTypeChange,
  qualificationFilter,
  onQualificationChange,
  statusFilter,
  onStatusChange,
  onClearFilters,
}: JobFiltersProps) => {
  const activeFilters = [
    stateFilter !== "all" && { label: stateFilter, clear: () => onStateChange("all") },
    jobTypeFilter !== "all" && { label: jobTypeFilter, clear: () => onJobTypeChange("all") },
    qualificationFilter !== "all" && { label: qualificationFilter, clear: () => onQualificationChange("all") },
    statusFilter !== "all" && { label: statusFilter, clear: () => onStatusChange("all") },
  ].filter(Boolean) as { label: string; clear: () => void }[];

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search jobs by title, department, or keyword..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-12 h-12 text-base bg-card border-border"
        />
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <SlidersHorizontal className="h-4 w-4" />
          <span className="hidden sm:inline">Filters:</span>
        </div>

        <Select value={stateFilter} onValueChange={onStateChange}>
          <SelectTrigger className="w-[140px] bg-card">
            <SelectValue placeholder="State" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All States</SelectItem>
            {states.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={jobTypeFilter} onValueChange={onJobTypeChange}>
          <SelectTrigger className="w-[140px] bg-card">
            <SelectValue placeholder="Job Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {jobTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={qualificationFilter} onValueChange={onQualificationChange}>
          <SelectTrigger className="w-[140px] bg-card">
            <SelectValue placeholder="Qualification" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Qualifications</SelectItem>
            {qualifications.map((qual) => (
              <SelectItem key={qual} value={qual}>
                {qual}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[120px] bg-card">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Open">Open</SelectItem>
            <SelectItem value="Upcoming">Upcoming</SelectItem>
            <SelectItem value="Closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Active:</span>
          {activeFilters.map((filter, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="gap-1 pr-1 cursor-pointer hover:bg-destructive/10"
              onClick={filter.clear}
            >
              {filter.label}
              <X className="h-3 w-3" />
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-destructive"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
};

export default JobFilters;
