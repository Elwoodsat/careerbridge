import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  Wallet,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { jobs } from "../data/jobs";

export default function JobDetails() {
  const { id } = useParams();

  const job = jobs.find(item => item.id === Number(id));

  if (!job) {
    return (
      <main className="max-w-4xl mx-auto px-5 py-16">
        <h1 className="text-3xl font-bold">Job not found</h1>

        <Link
          to="/"
          className="inline-block mt-5 text-blue-700"
        >
          Back to Jobs
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-5 py-12">

      <Link
        to="/#listings"
        className="inline-flex items-center gap-2 text-blue-700 font-semibold"
      >
        <ArrowLeft size={18} />
        Back to Jobs
      </Link>

      <article className="bg-white border border-slate-200 rounded-3xl shadow-sm mt-6 overflow-hidden">

        {/* Job header */}
        <div className="bg-gradient-to-r from-blue-950 to-blue-700 p-6 md:p-10 text-white">

          <div className="w-16 h-16 bg-white text-blue-700 rounded-2xl flex items-center justify-center text-3xl font-bold mb-5">
            {job.company.charAt(0)}
          </div>

          <p className="text-blue-200 font-medium">
            {job.company}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            {job.title}
          </h1>

          <span className="inline-block bg-white/15 rounded-full px-4 py-2 text-sm mt-4">
            {job.type}
          </span>
        </div>

        {/* Job information */}
        <div className="p-6 md:p-10">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div className="bg-slate-50 rounded-xl p-4">
              <MapPin className="text-blue-700 mb-2" />
              <p className="text-sm text-slate-500">Location</p>
              <p className="font-semibold">{job.location}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <Briefcase className="text-blue-700 mb-2" />
              <p className="text-sm text-slate-500">Role</p>
              <p className="font-semibold">{job.role}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <Wallet className="text-blue-700 mb-2" />
              <p className="text-sm text-slate-500">Salary</p>
              <p className="font-semibold">{job.salary}</p>
            </div>

          </div>

          <h2 className="text-2xl font-bold mt-8 mb-3">
            Job Description
          </h2>

          <p className="text-slate-600 leading-relaxed">
            {job.description}
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-3">
            Requirements
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-slate-600">
            {job.requirements.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <Link
            to={`/apply/${job.id}`}
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-semibold mt-8 transition"
          >
            Apply for Job
            <ArrowRight size={18} />
          </Link>

        </div>
      </article>
    </main>
  );
}