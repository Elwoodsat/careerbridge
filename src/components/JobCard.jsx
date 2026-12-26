import { Link } from "react-router-dom";
import { MapPin, Briefcase, ArrowRight } from "lucide-react";

export default function JobCard({ job }) {
  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col">

      {/* Company logo and employment type */}
      <div className="flex items-center justify-between mb-5">
        <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold">
          {job.company.charAt(0)}
        </div>

        <span className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-semibold">
          {job.type}
        </span>
      </div>

      {/* Job information */}
      <p className="text-sm text-slate-500 font-medium">
        {job.company}
      </p>

      <h2 className="text-xl font-bold text-slate-900 mt-1">
        {job.title}
      </h2>

      <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600">
        <span className="flex items-center gap-1.5">
          <MapPin size={16} className="text-blue-700" />
          {job.location}
        </span>

        <span className="flex items-center gap-1.5">
          <Briefcase size={16} className="text-blue-700" />
          {job.role}
        </span>
      </div>

      <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-5">
        {job.description}
      </p>

      {/* Salary and details button */}
      <div className="border-t border-slate-200 pt-4 mt-auto">
        <p className="text-lg font-bold text-slate-900 mb-4">
          {job.salary}
        </p>

        <Link
          to={`/jobs/${job.id}`}
          className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl py-3 font-semibold transition"
        >
          View Job Details
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}