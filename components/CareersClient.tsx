"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Briefcase,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  Upload,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { FormField, inputBaseClass } from "@/components/FormField";
import {
  careerSchema,
  submitForm,
  type CareerValues,
} from "@/src/lib/forms";
import type { JobPosition } from "@/src/lib/types";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface CareersClientProps {
  departments: string[];
  types: string[];
  jobs: JobPosition[];
  applicationNote: string;
}

const EXPERIENCE_OPTIONS = [
  "0–1 years",
  "1–3 years",
  "2–5 years",
  "5+ years",
];

export function CareersClient({
  departments,
  types,
  jobs,
  applicationNote,
}: CareersClientProps) {
  const [dept, setDept] = useState(departments[0] ?? "All");
  const [jobType, setJobType] = useState(types[0] ?? "All");
  const [activeJob, setActiveJob] = useState<JobPosition | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const deptMatch = dept === "All" || job.department === dept;
      const typeMatch = jobType === "All" || job.type === jobType;
      return deptMatch && typeMatch;
    });
  }, [jobs, dept, jobType]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CareerValues>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: jobs[0]?.title ?? "",
      experience: EXPERIENCE_OPTIONS[1],
      coverNote: "",
    },
  });

  const resumeFiles = watch("resume") as FileList | undefined;
  const resumeFileName = resumeFiles?.[0]?.name;

  const handleApplyForRole = (roleTitle: string) => {
    setActiveJob(null);
    setValue("role", roleTitle);
    const el = document.getElementById("apply");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const onSubmit = async (values: CareerValues) => {
    const payload = {
      ...values,
      resumeFileName: values.resume?.[0]?.name ?? "resume",
    };
    const res = await submitForm("career", payload);
    if (res.ok) {
      setSubmitted(true);
      reset();
      toast({
        title: "Application received!",
        description: "We respond to every candidate within five working days.",
      });
    } else {
      toast({
        title: "Submission failed",
        description: res.error,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-16">
      {/* Filters + Open Positions */}
      <div id="openings" className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-navy/55 block">
              Department
            </span>
            <div
              role="tablist"
              aria-label="Filter jobs by department"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-navy/5 p-1"
            >
              {departments.map((d) => (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={dept === d}
                  onClick={() => setDept(d)}
                  className={cn(
                    "px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring",
                    dept === d
                      ? "bg-white text-navy shadow-sm"
                      : "text-navy/65 hover:text-navy",
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-navy/55 block">
              Employment Type
            </span>
            <div
              role="tablist"
              aria-label="Filter jobs by employment type"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-navy/5 p-1"
            >
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={jobType === t}
                  onClick={() => setJobType(t)}
                  className={cn(
                    "px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring",
                    jobType === t
                      ? "bg-white text-navy shadow-sm"
                      : "text-navy/65 hover:text-navy",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <GlassCard hover={false} className="text-center py-10">
            <p className="font-display text-lg font-bold text-navy">
              No roles match those filters
            </p>
            <p className="mt-2 text-sm text-navy/70">{applicationNote}</p>
          </GlassCard>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredJobs.map((job) => (
              <GlassCard
                key={job.id}
                className="flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-navy/60 tabular-nums">
                    <span className="text-teal font-semibold">
                      {job.department}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{job.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.experience}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-navy">
                    {job.title}
                  </h2>
                  <p className="mt-2 text-sm text-navy/75 leading-relaxed">
                    {job.description}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-navy/60">
                    <MapPin className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    {job.location}
                  </p>
                </div>

                <div className="pt-4 border-t border-navy/10 flex flex-wrap items-center gap-3">
                  <NeoButton
                    variant="neo"
                    size="sm"
                    onClick={() => setActiveJob(job)}
                  >
                    View Details
                  </NeoButton>
                  <NeoButton
                    variant="gold"
                    size="sm"
                    onClick={() => handleApplyForRole(job.title)}
                  >
                    Apply Now
                  </NeoButton>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>

      {/* Application Form */}
      <div id="apply" className="max-w-3xl mx-auto">
        <GlassCard hover={false} className="p-6 sm:p-10">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-2">
              Apply Online
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              Submit your application
            </h2>
            <p className="mt-2 text-sm text-navy/70">{applicationNote}</p>
          </div>

          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/15 text-teal">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-navy">
                Application submitted!
              </h3>
              <p className="text-sm text-navy/70 max-w-md mx-auto">
                Thank you for applying to RX Square. Our hiring team reviews every resume personally and replies within five working days.
              </p>
              <NeoButton
                variant="neo"
                onClick={() => setSubmitted(false)}
              >
                Submit another application
              </NeoButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Full Name"
                  htmlFor="career-name"
                  required
                  error={errors.name?.message}
                >
                  <input
                    id="career-name"
                    type="text"
                    placeholder="Your full name"
                    className={inputBaseClass}
                    {...register("name")}
                  />
                </FormField>

                <FormField
                  label="Email Address"
                  htmlFor="career-email"
                  required
                  error={errors.email?.message}
                >
                  <input
                    id="career-email"
                    type="email"
                    placeholder="you@example.com"
                    className={inputBaseClass}
                    {...register("email")}
                  />
                </FormField>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Phone Number"
                  htmlFor="career-phone"
                  required
                  error={errors.phone?.message}
                >
                  <input
                    id="career-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className={inputBaseClass}
                    {...register("phone")}
                  />
                </FormField>

                <FormField
                  label="Role Applying For"
                  htmlFor="career-role"
                  required
                  error={errors.role?.message}
                >
                  <select
                    id="career-role"
                    className={inputBaseClass}
                    {...register("role")}
                  >
                    {jobs.map((j) => (
                      <option key={j.id} value={j.title}>
                        {j.title}
                      </option>
                    ))}
                    <option value="General / Open Application">
                      General / Open Application
                    </option>
                  </select>
                </FormField>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  label="Years of Experience"
                  htmlFor="career-exp"
                  required
                  error={errors.experience?.message}
                >
                  <select
                    id="career-exp"
                    className={inputBaseClass}
                    {...register("experience")}
                  >
                    {EXPERIENCE_OPTIONS.map((exp) => (
                      <option key={exp} value={exp}>
                        {exp}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  label="Resume (PDF / DOC, max 5 MB)"
                  htmlFor="career-resume"
                  required
                  error={errors.resume?.message as string | undefined}
                >
                  <label
                    htmlFor="career-resume"
                    className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-navy/25 bg-white/80 px-4 py-2.5 text-sm text-navy/75 cursor-pointer hover:border-gold transition-colors"
                  >
                    <span className="truncate">
                      {resumeFileName || "Choose resume file..."}
                    </span>
                    <Upload className="h-4 w-4 text-teal shrink-0" aria-hidden="true" />
                    <input
                      id="career-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      {...register("resume")}
                    />
                  </label>
                </FormField>
              </div>

              <FormField
                label="Cover Note"
                htmlFor="career-note"
                error={errors.coverNote?.message}
                hint="Optional — tell us briefly why you'd be a great fit."
              >
                <textarea
                  id="career-note"
                  rows={4}
                  placeholder="Share a quick note about your background..."
                  className={inputBaseClass}
                  {...register("coverNote")}
                />
              </FormField>

              <NeoButton
                type="submit"
                variant="gold"
                size="lg"
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Submitting Application...
                  </>
                ) : (
                  "Submit Application"
                )}
              </NeoButton>
            </form>
          )}
        </GlassCard>
      </div>

      {/* Job Detail Modal */}
      <Dialog
        open={Boolean(activeJob)}
        onOpenChange={(open) => !open && setActiveJob(null)}
      >
        <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white border-navy/10 p-6 sm:p-8">
          {activeJob && (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                  {activeJob.department} · {activeJob.type} · {activeJob.experience}
                </p>
                <DialogTitle className="font-display text-2xl font-bold text-navy mt-1">
                  {activeJob.title}
                </DialogTitle>
                <DialogDescription className="text-navy/70 flex items-center gap-2 pt-1">
                  <Briefcase className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>{activeJob.location}</span>
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4 text-sm text-navy/80">
                <p className="leading-relaxed">{activeJob.description}</p>

                <div>
                  <h3 className="font-display text-base font-bold text-navy mb-3">
                    Responsibilities
                  </h3>
                  <ul className="space-y-2">
                    {activeJob.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 text-teal shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-navy mb-3">
                    Requirements
                  </h3>
                  <ul className="space-y-2">
                    {activeJob.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 text-gold shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-navy/10 flex justify-end gap-3">
                  <NeoButton
                    variant="outline"
                    onClick={() => setActiveJob(null)}
                  >
                    Close
                  </NeoButton>
                  <NeoButton
                    variant="gold"
                    onClick={() => handleApplyForRole(activeJob.title)}
                  >
                    Apply for this role
                  </NeoButton>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
