import { useState } from "react";
import { Search, BriefcaseBusiness, MapPin } from "lucide-react";
import { jobs } from "../data/jobs";
import JobCard from "../components/JobCard";

export default function Home() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");

  const roles = [...new Set(jobs.map(job => job.role))];
  const locations = [...new Set(jobs.map(job => job.location))];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = `${job.title} ${job.company} ${job.role}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesRole = !role || job.role === role;
    const matchesLocation = !location || job.location === location;

    return matchesSearch && matchesRole && matchesLocation;
  });

  function clearFilters() {
    setSearch("");
    setRole("");
    setLocation("");
  }

  return (
    <>
      {/* Hero section */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 text-white px-5 py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center">

          <p className="uppercase tracking-widest text-blue-200 text-sm font-semibold mb-4">
            Career Opportunities
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Find a job that moves your career forward.
          </h1>

          <p className="text-blue-100 mt-5 text-lg max-w-2xl mx-auto">
            Explore opportunities, discover companies and apply
            for roles that match your skills.
          </p>

          {/* Search bar */}
          <div className="mt-8 bg-white rounded-2xl p-3 flex flex-col sm:flex-row items-center gap-3 text-slate-900 shadow-xl">

            <Search
              size={22}
              className="hidden sm:block text-blue-700 ml-2"
            />

            <input
              type="text"
              aria-label="Search jobs"
              placeholder="Search job title or company"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full flex-1 p-3 outline-none"
            />

            <a
              href="#listings"
              className="w-full sm:w-auto text-center bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Search Jobs
            </a>
          </div>
        </div>
      </section>

      {/* Job listings */}
      <main
        id="listings"
        className="max-w-7xl mx-auto px-5 py-12 scroll-mt-24"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          Available Jobs
        </h2>

        <p className="text-slate-500 mt-2">
          Filter opportunities by role and location.
        </p>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 my-6">

          <label className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-4 py-3">
            <BriefcaseBusiness size={18} className="text-blue-700" />

            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="bg-transparent outline-none flex-1"
              aria-label="Filter by role"
            >
              <option value="">All Roles</option>

              {roles.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-4 py-3">
            <MapPin size={18} className="text-blue-700" />

            <select
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="bg-transparent outline-none flex-1"
              aria-label="Filter by location"
            >
              <option value="">All Locations</option>

              {locations.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={clearFilters}
            className="text-blue-700 font-semibold px-4 py-3 hover:bg-blue-50 rounded-xl transition"
          >
            Clear Filters
          </button>
        </div>

        <p className="text-sm text-slate-500 mb-5">
          {filteredJobs.length} jobs found
        </p>

        {/* Display job cards */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold">
              No jobs found
            </h3>

            <p className="text-slate-500 mt-2">
              Try changing your search or filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-4 text-blue-700 font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>
    </>
  );
}