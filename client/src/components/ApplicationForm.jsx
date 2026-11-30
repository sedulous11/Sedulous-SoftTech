import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { LuCircleCheck, LuFileUp, LuX } from "react-icons/lu";
import Button from "./Button";
import { jobs } from "../data/site";

/*
  General application form with resume upload.
  Sends multipart/form-data to POST {VITE_API_URL}/api/careers/apply
  (name, email, phone, role, link, message, resume). PDF or Word, up to 5 MB.
*/
const API = import.meta.env.VITE_API_URL ?? "";
const MAX = 5 * 1024 * 1024;
const OK_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

const input =
  "w-full rounded-xl border border-line bg-panel px-4 py-3.5 text-[16px] text-ink placeholder:text-slate/60 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-500";

function Field({ label, id, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-semibold text-ink">
        {label}
        {hint && <span className="ml-1 font-normal text-slate">{hint}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[14px] text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function ApplicationForm({ role = "" }) {
  const [status, setStatus] = useState("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [drag, setDrag] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { role } });

  // "Apply now" on a job fills in the role
  useEffect(() => {
    if (role) setValue("role", role);
  }, [role, setValue]);

  const pick = (f) => {
    if (!f) return;
    if (!OK_TYPES.includes(f.type)) return setFileError("Please choose a PDF or Word file.");
    if (f.size > MAX) return setFileError("Resume must be 5 MB or smaller.");
    setFileError("");
    setFile(f);
  };

  const onSubmit = async (data) => {
    if (data.website) return; // honeypot
    if (!file) return setFileError("Please attach your resume.");
    const fd = new FormData();
    ["name", "email", "phone", "role", "link", "message"].forEach((k) => data[k] && fd.append(k, data[k]));
    fd.append("resume", file);
    try {
      const res = await axios.post(`${API}/api/careers/apply`, fd);
      setServerMsg(res.data?.message ?? "");
      setStatus("sent");
      reset();
      setFile(null);
    } catch (err) {
      setServerMsg(err.response?.data?.message ?? "We couldn't send your application. Please try again or email your CV.");
      setStatus("error");
    }
  };

  if (status === "sent")
    return (
      <div className="card rounded-[20px] p-10 text-center">
        <LuCircleCheck aria-hidden="true" className="mx-auto size-12 text-brand-deep" />
        <h3 className="mt-5 text-2xl font-semibold text-ink">Application received</h3>
        <p className="mx-auto mt-3 max-w-sm text-slate">{serverMsg || "Thanks! We'll get back to you within a week."}</p>
        <Button variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
          Send another application
        </Button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card space-y-6 rounded-[20px] p-6 sm:p-9">
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" id="ap-name" error={errors.name?.message}>
          <input id="ap-name" autoComplete="name" className={input} aria-invalid={!!errors.name} {...register("name", { required: "Enter your name" })} />
        </Field>
        <Field label="Email" id="ap-email" error={errors.email?.message}>
          <input
            id="ap-email"
            type="email"
            autoComplete="email"
            className={input}
            aria-invalid={!!errors.email}
            {...register("email", { required: "Enter your email address", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter an email like name@company.com" } })}
          />
        </Field>
        <Field label="Phone" hint="(optional)" id="ap-phone" error={errors.phone?.message}>
          <input id="ap-phone" type="tel" autoComplete="tel" className={input} aria-invalid={!!errors.phone} {...register("phone", { pattern: { value: /^[+\d][\d\s-]{7,}$/, message: "Enter a valid phone number" } })} />
        </Field>
        <Field label="Role" id="ap-role">
          <select id="ap-role" className={input} {...register("role")}>
            <option value="">General application</option>
            {jobs.map((j) => (
              <option key={j.title}>{j.title}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Portfolio, GitHub or LinkedIn" hint="(optional)" id="ap-link" error={errors.link?.message}>
        <input id="ap-link" type="url" placeholder="https://" className={input} aria-invalid={!!errors.link} {...register("link", { pattern: { value: /^https?:\/\/\S+$/i, message: "Enter a full link starting with https://" } })} />
      </Field>

      {/* resume upload: drag and drop or browse */}
      <div>
        <p className="text-[15px] font-semibold text-ink">Resume</p>
        <label
          htmlFor="ap-resume"
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            pick(e.dataTransfer.files?.[0]);
          }}
          className={`mt-2 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition-all duration-300 ${
            drag ? "scale-[1.01] border-brand bg-brand/10" : fileError ? "border-red-500/60" : "border-line hover:border-brand/60 hover:bg-brand/5"
          }`}
        >
          <span className={`grid size-12 place-items-center rounded-2xl transition-all duration-300 ${drag ? "bg-brand text-white" : "bg-brand-soft text-brand-deep"}`}>
            <LuFileUp aria-hidden="true" className="size-6" />
          </span>
          {file ? (
            <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
              {file.name} <span className="font-normal text-slate">({(file.size / 1024 / 1024).toFixed(1)} MB)</span>
            </span>
          ) : (
            <span className="text-[15px] text-slate">
              <span className="font-semibold text-brand-deep">Choose a file</span> or drag it here
            </span>
          )}
          <span className="text-[13px] text-slate">PDF or Word, up to 5 MB</span>
          <input id="ap-resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        {file && (
          <button type="button" onClick={() => setFile(null)} className="mt-2 inline-flex items-center gap-1 text-[13.5px] font-semibold text-slate transition-colors hover:text-ink">
            <LuX aria-hidden="true" className="size-3.5" /> Remove file
          </button>
        )}
        {fileError && (
          <p role="alert" className="mt-1.5 text-[14px] text-red-500">
            {fileError}
          </p>
        )}
      </div>

      <Field label="Anything you'd like us to know" hint="(optional)" id="ap-msg">
        <textarea id="ap-msg" rows={4} className={input} placeholder="One thing you've built that you're proud of…" {...register("message", { maxLength: { value: 3000, message: "Please keep it under 3000 characters" } })} />
      </Field>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-[14.5px] text-red-500">
          {serverMsg}
        </p>
      )}
      <Button type="submit" arrow magnetic shine disabled={isSubmitting} className="w-full disabled:opacity-60 sm:w-auto">
        {isSubmitting ? "Sending…" : "Send application"}
      </Button>
    </form>
  );
}

export default ApplicationForm;
