import { useEffect, useState } from "react";
import { ArrowUpRight, Briefcase, Building2, Clock, MapPin, Monitor } from "lucide-react";
import Papa from "papaparse";

// Paste the CSV link from: File > Share > Publish to web
const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vToZ4hsSlszzeRtxRrgUElVdWgPCGJZyw47Qt-Tj1fEtPMhtTg8SmV9TDSH4qiFy3yqhA0MPHeEQHxc/pub?output=csv";

// Finds a web or email address in any column, so the heading can be "link", "apply link" etc.
const getApplyLink = (job) =>
  [job.link, job["apply link"], ...Object.values(job)].find(
    (v) => typeof v === "string" && /^(https?:\/\/|mailto:)/i.test(v)
  );

const details = [
  ["department", Building2],
  ["mode", Monitor],
  ["location", MapPin],
  ["type", Clock],
  ["experience", Briefcase],
];

export default function Careers() {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("loading");
  const [team, setTeam] = useState("All");

  useEffect(() => {
    Papa.parse(SHEET_URL, {
      download: true,
      header: true,
      skipEmptyLines: "greedy",
      // " Title " and "title" both work as column names
      transformHeader: (h) => h.trim().toLowerCase(),
      transform: (v) => v.trim(),
      complete: ({ data, meta }) => {
        // A wrong link returns a web page, which has no "title" column
        if (!meta.fields?.includes("title")) return setStatus("error");
        setJobs(data.filter((job) => job.title && job.status?.toLowerCase() !== "closed"));
        setStatus("ready");
      },
      error: () => setStatus("error"),
    });
  }, []);

  // "sales" and "Sales" count as the same department
  const teamOf = (job) => job.department?.toLowerCase();
  const teams = [...new Map(jobs.filter(teamOf).map((job) => [teamOf(job), job.department])).entries()];
  const shown = team === "All" ? jobs : jobs.filter((job) => teamOf(job) === team);

  return (
    <section className="min-h-screen bg-neutral-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-[64rem]">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-6xl">Job openings</h1>
          {status === "ready" && jobs.length > 0 && (
            <p className="mt-3 text-lg text-neutral-600">
              {jobs.length} open {jobs.length === 1 ? "role" : "roles"}
            </p>
          )}
        </header>

        {teams.length > 1 && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {[["All", "All"], ...teams].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTeam(key)}
                aria-pressed={team === key}
                className={`rounded-full border px-5 py-2 text-sm font-semibold capitalize transition-colors ${
                  team === key
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-10" aria-live="polite">
          {status === "loading" && <p className="text-center text-neutral-600">Loading openings…</p>}
          {status === "error" && <p className="text-center text-neutral-600">We couldn’t load the openings. Please try again later.</p>}
          {status === "ready" && jobs.length === 0 && <p className="text-center text-neutral-600">There are no openings right now.</p>}

          <ul className="space-y-4">
            {shown.map((job, i) => {
              const link = getApplyLink(job);
              return (
                <li
                  key={job["job id"] || `${job.title}-${i}`}
                  className="flex flex-col gap-6 rounded-3xl border border-neutral-200 bg-white p-6 transition hover:border-red-200 hover:shadow-lg md:flex-row md:items-center md:justify-between md:p-8"
                >
                  <div className="min-w-0">
                    {job["job id"] && (
                      <p className="text-xs font-bold uppercase tracking-wider text-red-700">Job ID {job["job id"]}</p>
                    )}
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">{job.title}</h2>
                    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                      {details.map(
                        ([key, Icon]) =>
                          job[key] && (
                            <li key={key} className="flex items-center gap-2 text-sm text-neutral-600">
                              <Icon className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
                              {job[key]}
                            </li>
                          )
                      )}
                    </ul>
                  </div>

                  {link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Apply for ${job.title}`}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-red-700 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-neutral-900"
                    >
                      Apply now
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-sm text-neutral-500">Application link coming soon</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}