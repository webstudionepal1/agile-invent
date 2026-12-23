"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { Search, Briefcase, MapPin, Mail, ArrowRight } from "lucide-react";
import type { JobPosting } from "@/types";
import { careersConfig } from "@/config/careers";
import { formatDate } from "@/lib/utils";

interface JobListingsSectionProps {
  jobs: JobPosting[];
}

export function JobListingsSection({ jobs }: JobListingsSectionProps) {
  const [keyword, setKeyword] = useState("");
  const [department, setDepartment] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [experience, setExperience] = useState("All");
  const [location, setLocation] = useState("All");
  const [arrangement, setArrangement] = useState("All");
  const [sortBy, setSortBy] = useState<"latest" | "oldest" | "title">("latest");
  const [visibleCount, setVisibleCount] = useState(6);

  const departments = useMemo(
    () => ["All", ...Array.from(new Set(jobs.map((j) => j.department)))],
    [jobs]
  );
  const locations = useMemo(
    () => ["All", ...Array.from(new Set(jobs.map((j) => j.location)))],
    [jobs]
  );
  const experiences = useMemo(
    () => ["All", ...Array.from(new Set(jobs.map((j) => j.experience)))],
    [jobs]
  );

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = jobs.filter((job) => {
      if (department !== "All" && job.department !== department) return false;
      if (jobType !== "All" && job.employmentType !== jobType) return false;
      if (experience !== "All" && job.experience !== experience) return false;
      if (location !== "All" && job.location !== location) return false;
      if (arrangement !== "All" && job.workArrangement !== arrangement) return false;
      if (
        q &&
        !job.title.toLowerCase().includes(q) &&
        !job.shortDescription.toLowerCase().includes(q) &&
        !job.department.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      const timeA = new Date(a.datePosted).getTime();
      const timeB = new Date(b.datePosted).getTime();
      return sortBy === "latest" ? timeB - timeA : timeA - timeB;
    });
  }, [jobs, keyword, department, jobType, experience, location, arrangement, sortBy]);

  if (jobs.length === 0) {
    return (
      <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-blue-500/12 border border-blue-500/25 flex items-center justify-center mx-auto mb-5">
          <Briefcase className="w-6 h-6 text-[#60A5FA]" aria-hidden="true" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-[#F7F9FC]">
          No Current Job Openings
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#9BA6B8] leading-relaxed max-w-xl mx-auto">
          We don&apos;t have any active vacancies at the moment. However, we&apos;re always interested in connecting with talented professionals. You can share your resume with our recruitment team for future opportunities.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/careers/submit-resume"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all"
          >
            Submit Your Resume
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={careersConfig.recruitmentMailto}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
          >
            <Mail className="w-4 h-4 text-[#22D3EE]" />
            Email Our Careers Team
          </a>
        </div>
      </div>
    );
  }

  const visibleJobs = filtered.slice(0, visibleCount);

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="glass-panel rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 text-[#9BA6B8] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search job title or skill..."
            aria-label="Search jobs by keyword"
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0B101C] border border-white/10 text-sm text-[#F7F9FC]"
          />
        </div>

        <select
          aria-label="Filter by department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#0B101C] border border-white/10 text-sm text-[#F7F9FC]"
        >
          {departments.map((d) => (
            <option key={d} value={d}>
              {d === "All" ? "All Departments" : d}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by job type"
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#0B101C] border border-white/10 text-sm text-[#F7F9FC]"
        >
          <option value="All">All Job Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
        </select>

        <select
          aria-label="Filter by work arrangement"
          value={arrangement}
          onChange={(e) => setArrangement(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#0B101C] border border-white/10 text-sm text-[#F7F9FC]"
        >
          <option value="All">All Arrangements</option>
          <option value="On-site">On-site</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Remote">Remote</option>
        </select>

        <select
          aria-label="Sort jobs"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "latest" | "oldest" | "title")}
          className="px-3 py-2 rounded-lg bg-[#0B101C] border border-white/10 text-sm text-[#F7F9FC]"
        >
          <option value="latest">Sort: Latest</option>
          <option value="oldest">Sort: Oldest</option>
          <option value="title">Sort: Job Title</option>
        </select>

        {/* Secondary row for experience & location */}
        <select
          aria-label="Filter by experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#0B101C] border border-white/10 text-sm text-[#F7F9FC]"
        >
          {experiences.map((exp) => (
            <option key={exp} value={exp}>
              {exp === "All" ? "All Experience" : exp}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#0B101C] border border-white/10 text-sm text-[#F7F9FC]"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc === "All" ? "All Locations" : loc}
            </option>
          ))}
        </select>
      </div>

      {/* Job Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleJobs.map((job) => (
          <div key={job.slug} className="surface-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-[#22D3EE]">
                  {job.department}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/[0.05] text-[#9BA6B8]">
                  {job.workArrangement} • {job.employmentType}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#F7F9FC]">{job.title}</h3>
              <p className="mt-2 text-sm text-[#9BA6B8]">{job.shortDescription}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#9BA6B8]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.location}
                </span>
                <span>Exp: {job.experience}</span>
                <span>Posted: {formatDate(job.datePosted)}</span>
                {job.applicationDeadline && (
                  <span>Deadline: {formatDate(job.applicationDeadline)}</span>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-3">
              <Link
                href={`/careers/${job.slug}`}
                className="px-4 py-2 rounded-lg text-xs font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-[#F7F9FC]"
              >
                View Details
              </Link>
              <Link
                href={`/careers/apply/${job.slug}`}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white"
              >
                Apply Now
              </Link>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 6)}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-[#F7F9FC]"
          >
            Load More Positions
          </button>
        </div>
      )}
    </div>
  );
}
