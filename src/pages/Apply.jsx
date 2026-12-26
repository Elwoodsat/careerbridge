import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { jobs } from "../data/jobs";

export default function Apply() {
  const { id } = useParams();
  const job = jobs.find(item => item.id === Number(id));

  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    coverLetter: ""
  });

  if (!job) {
    return <p className="p-8">Job not found.</p>;
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const previous = JSON.parse(
      localStorage.getItem("careerApplications") || "[]"
    );

    const application = {
      ...form,
      jobId: job.id,
      jobTitle: job.title,
      date: new Date().toISOString()
    };

    localStorage.setItem(
      "careerApplications",
      JSON.stringify([...previous, application])
    );

    setSubmitted(true);
  }

  return (
    <main className="max-w-2xl mx-auto px-5 py-12">
      <Link
        to={`/jobs/${job.id}`}
        className="inline-flex items-center gap-2 text-blue-700 font-semibold"
      >
        <ArrowLeft size={18} />
        Back to Job Details
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10 mt-6">
        {submitted ? (
          <div className="text-center py-8">
            <CheckCircle
              size={64}
              className="text-emerald-600 mx-auto mb-4"
            />

            <h1 className="text-3xl font-bold text-slate-900">
              Application Saved!
            </h1>

            <p className="text-slate-600 mt-3">
              Your application for {job.title} has been
              saved in this browser.
            </p>

            <Link
              to="/"
              className="inline-block bg-blue-700 text-white rounded-xl px-6 py-3 mt-6"
            >
              Browse More Jobs
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-slate-900">
              Job Application
            </h1>

            <p className="text-slate-500 mt-2 mb-6">
              Applying for {job.title} at {job.company}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { label: "Full Name", name: "name", type: "text" },
                { label: "Email Address", name: "email", type: "email" },
                { label: "Phone Number", name: "phone", type: "tel" }
              ].map(field => (
                <label
                  key={field.name}
                  className="block font-medium text-slate-700"
                >
                  {field.label}

                  <input
                    required
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="block w-full border border-slate-300 rounded-xl px-4 py-3 mt-2 focus:outline-blue-700"
                  />
                </label>
              ))}

              <label className="block font-medium text-slate-700">
                Cover Letter

                <textarea
                  required
                  name="coverLetter"
                  value={form.coverLetter}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us why you are suitable for this role."
                  className="block w-full border border-slate-300 rounded-xl px-4 py-3 mt-2 focus:outline-blue-700"
                />
              </label>

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-xl py-3 font-semibold transition"
              >
                Submit Application
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}