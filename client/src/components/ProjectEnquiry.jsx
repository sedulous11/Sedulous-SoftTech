import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import axios from "axios";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuArrowLeft, LuArrowRight, LuCheck, LuPaperclip, LuPencil, LuSend, LuUpload, LuX, LuCircleHelp } from "react-icons/lu";
import CardArt from "./art/CardArt";
import ServiceIcon from "./ServiceIcon";
import { company, services } from "../data/site";
import { enquiryBudgets, enquiryTimelines } from "../data/extra";

/*
  Project enquiry in five steps: about you, service, budget and timeline, project
  details (with an optional file), then review and send. Each step has its own line
  drawing that draws itself in, and the progress line fills as you go.
  Sends to POST {VITE_API_URL}/api/contact — JSON, or multipart form data when a
  file is attached.
*/
const API = import.meta.env.VITE_API_URL ?? "";
const ease = [0.22, 1, 0.36, 1];
const MAX_FILE = 10 * 1024 * 1024;
const FILE_TYPES = ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg";

const STEPS = [
  { key: "you", label: "About you", title: "Tell us about yourself", art: "profile", fields: ["name", "email", "phone", "company"] },
  { key: "service", label: "Service", title: "What do you need?", art: "services", fields: ["service"] },
  { key: "budget", label: "Budget", title: "Budget and timeline", art: "budget", fields: ["budget", "timeline"] },
  { key: "project", label: "Project", title: "Describe your project", art: "brief", fields: ["message"] },
  { key: "review", label: "Review", title: "Review and send", art: "review", fields: [] },
];

const input =
  "w-full rounded-xl border border-line bg-panel px-4 py-3.5 text-[16px] text-ink placeholder:text-slate/60 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-500";

function Field({ label, hint, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-semibold text-ink">
        {label}
        {hint && <span className="ml-1 font-normal text-slate">{hint}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-[14px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* a pill you pick from a group (budget, timeline) */
function Chip({ name, value, register, label }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" value={value} className="peer sr-only" {...register(name)} />
      <span className="inline-flex items-center rounded-full border border-line bg-panel px-4 py-2.5 text-[14.5px] font-semibold text-slate transition-all duration-300 hover:border-brand/50 hover:text-ink peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-checked:shadow-[0_10px_22px_-10px_rgba(22,88,216,.9)] peer-focus-visible:ring-4 peer-focus-visible:ring-brand/25">
        {label}
      </span>
    </label>
  );
}

/* progress: numbered stops joined by a line that fills */
function Progress({ step }) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative flex justify-between" aria-label="Enquiry progress">
      <span aria-hidden="true" className="absolute inset-x-4 top-4 h-[2px] rounded-full bg-white/15" />
      <motion.span
        aria-hidden="true"
        className="absolute left-4 top-4 h-[2px] rounded-full bg-[#8db0f4]"
        initial={false}
        animate={{ width: `calc((100% - 2rem) * ${step / (STEPS.length - 1)})` }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, ease }}
      />
      {STEPS.map((s, i) => {
        const done = i < step;
        const now = i === step;
        return (
          <li key={s.key} className="relative z-10 flex w-8 flex-col items-center" aria-current={now ? "step" : undefined}>
            <span
              className={`grid size-8 place-items-center rounded-full text-[13px] font-bold transition-all duration-500 ${
                done ? "bg-[#8db0f4] text-[#0e1f3d]" : now ? "bg-white text-[#0e1f3d] ring-4 ring-white/20" : "bg-[#0e1f3d] text-white/60 ring-1 ring-white/25"
              }`}
            >
              {done ? <LuCheck aria-hidden="true" className="size-4" /> : i + 1}
            </span>
            <span className={`mt-2 hidden whitespace-nowrap text-[12px] font-semibold sm:block ${now ? "text-white" : "text-white/50"}`}>{s.label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function ProjectEnquiry() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [drag, setDrag] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sent | error
  const [serverMsg, setServerMsg] = useState("");
  const {
    register,
    trigger,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched", defaultValues: { service: "", budget: "", timeline: "" } });
  const values = useWatch({ control });

  const go = async (to) => {
    if (to > step) {
      const ok = await trigger(STEPS[step].fields);
      if (!ok) return;
    }
    setDir(to > step ? 1 : -1);
    setStep(to);
  };

  const pick = (f) => {
    setFileError("");
    if (!f) return;
    if (f.size > MAX_FILE) return setFileError("The file must be 10 MB or smaller.");
    setFile(f);
  };

  const onSubmit = async (data) => {
    try {
      if (file) {
        const fd = new FormData();
        Object.entries(data).forEach(([k, v]) => fd.append(k, v ?? ""));
        fd.append("attachment", file);
        await axios.post(`${API}/api/contact`, fd);
      } else {
        await axios.post(`${API}/api/contact`, data);
      }
      setStatus("sent");
    } catch (err) {
      setServerMsg(err.response?.data?.message || "");
      setStatus("error");
    }
  };

  const restart = () => {
    reset();
    setFile(null);
    setStep(0);
    setStatus("idle");
  };

  const S = STEPS[step];
  const slide = {
    enter: (d) => ({ opacity: 0, x: reduce ? 0 : d * 40 }),
    show: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: reduce ? 0 : d * -40 }),
  };

  const summary = [
    ["Name", values.name, 0],
    ["Email", values.email, 0],
    ["Phone", values.phone, 0],
    ["Company", values.company, 0],
    ["Service", values.service || "Not sure yet", 1],
    ["Budget", values.budget, 2],
    ["Timeline", values.timeline, 2],
    ["Project", values.message, 3],
    ["File", file?.name, 3],
  ];

  return (
    <div className="card overflow-hidden rounded-[28px] p-0 lg:grid lg:grid-cols-[340px_1fr]">
      {/* left: navy panel with progress, the step's drawing and a promise */}
      <aside className="theme-dark relative overflow-hidden bg-[#0e1f3d] p-6 text-white sm:p-8">
        <div aria-hidden="true" className="dots absolute inset-0 opacity-60 [mask-image:radial-gradient(80%_60%_at_50%_0%,#000,transparent)]" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-24 size-72 rounded-full bg-[#1658d8]/30 blur-3xl" />
        <div className="relative">
          <p className="text-[13px] font-semibold text-[#8db0f4]">Start your project</p>
          <div className="mt-6">
            <Progress step={status === "sent" ? STEPS.length - 1 : step} />
          </div>
          <div className="mt-8 hidden text-white/80 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={status === "sent" ? "sent" : S.art}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl bg-white/[.04] p-4 ring-1 ring-white/10 [--color-brand-soft:rgba(141,176,244,.14)] [--color-brand:#8db0f4]"
              >
                <CardArt name={status === "sent" ? "sent" : S.art} className="h-[150px] w-full" />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-6 hidden text-[14px] leading-6 text-white/65 lg:block">
            An engineer reads every enquiry. Expect questions, ideas and a rough estimate within one working day.
          </p>
        </div>
      </aside>

      {/* right: the step itself */}
      <div className="relative p-6 sm:p-9">
        {status === "sent" ? (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="py-6 text-center" role="status">
            <svg viewBox="0 0 80 80" className="mx-auto size-20" aria-hidden="true">
              <motion.circle cx="40" cy="40" r="34" fill="none" stroke="var(--color-brand)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease }} />
              <motion.path d="M26 41l10 10 19-21" fill="none" stroke="var(--color-brand)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.7, ease }} />
            </svg>
            <h3 className="mt-6 font-display text-[2rem] font-semibold text-ink">Project request sent</h3>
            <p className="mx-auto mt-3 max-w-md text-[16px] leading-7 text-slate">
              Thanks{values.name ? `, ${values.name.split(" ")[0]}` : ""}. An engineer will reply within one working day. For anything urgent, call {company.phones[1]}.
            </p>
            <button type="button" onClick={restart} className="mt-8 inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:border-brand">
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />
            <p className="text-[13px] font-semibold text-brand-deep">
              Step {step + 1} of {STEPS.length}
            </p>
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div key={S.key} custom={dir} variants={slide} initial="enter" animate="show" exit="exit" transition={{ duration: 0.4, ease }}>
                <h3 className="mt-1 font-display text-[1.75rem] font-semibold leading-tight text-ink sm:text-[2rem]">{S.title}</h3>

                {S.key === "you" && (
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" id="q-name" error={errors.name?.message}>
                      <input id="q-name" autoComplete="name" aria-invalid={!!errors.name} className={input} {...register("name", { required: "Enter your name" })} />
                    </Field>
                    <Field label="Email address" id="q-email" error={errors.email?.message}>
                      <input
                        id="q-email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        className={input}
                        {...register("email", { required: "Enter your email", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter an email like name@company.com" } })}
                      />
                    </Field>
                    <Field label="Phone number" hint="(optional)" id="q-phone" error={errors.phone?.message}>
                      <input
                        id="q-phone"
                        type="tel"
                        autoComplete="tel"
                        aria-invalid={!!errors.phone}
                        className={input}
                        {...register("phone", { pattern: { value: /^[+\d][\d\s-]{7,19}$/, message: "Enter a valid phone number" } })}
                      />
                    </Field>
                    <Field label="Company name" hint="(optional)" id="q-company">
                      <input id="q-company" autoComplete="organization" className={input} {...register("company")} />
                    </Field>
                  </div>
                )}

                {S.key === "service" && (
                  <fieldset className="mt-7">
                    <legend className="sr-only">Service required</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[...services.map((x) => ({ label: x.title, value: x.title, icon: x.icon, short: x.short })), { label: "Not sure yet", value: "", short: "Tell us the problem and we'll suggest the right mix." }].map((o) => (
                        <label key={o.label} className="cursor-pointer">
                          <input type="radio" value={o.value} className="peer sr-only" {...register("service")} />
                          <span className="group flex h-full items-start gap-3.5 rounded-2xl border border-line bg-panel p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 peer-checked:border-brand peer-checked:bg-brand-soft peer-checked:shadow-[0_14px_30px_-18px_rgba(22,88,216,.8)] peer-focus-visible:ring-4 peer-focus-visible:ring-brand/25">
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                              {o.icon ? <ServiceIcon name={o.icon} className="size-5" /> : <LuCircleHelp aria-hidden="true" className="size-5" />}
                            </span>
                            <span>
                              <span className="block text-[15.5px] font-semibold text-ink">{o.label}</span>
                              <span className="mt-0.5 block text-[13.5px] leading-5 text-slate">{o.short}</span>
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                {S.key === "budget" && (
                  <div className="mt-7 space-y-7">
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        Project budget <span className="font-normal text-slate">(optional)</span>
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {enquiryBudgets.map((b) => (
                          <Chip key={b} name="budget" value={b} label={b} register={register} />
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        When do you need it? <span className="font-normal text-slate">(optional)</span>
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {enquiryTimelines.map((t) => (
                          <Chip key={t} name="timeline" value={t} label={t} register={register} />
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                {S.key === "project" && (
                  <div className="mt-7 space-y-5">
                    <Field label="Message / project description" id="q-message" error={errors.message?.message}>
                      <textarea
                        id="q-message"
                        rows={6}
                        aria-invalid={!!errors.message}
                        placeholder="What are you building, who will use it, and what does a good result look like?"
                        className={`${input} resize-y`}
                        {...register("message", {
                          required: "Tell us a little about the project",
                          minLength: { value: 20, message: "A sentence or two more, please (20 characters minimum)" },
                          maxLength: { value: 3000, message: "Keep it under 3000 characters" },
                        })}
                      />
                    </Field>
                    <div>
                      <p className="text-[15px] font-semibold text-ink">
                        Attach a file <span className="font-normal text-slate">(optional: brief, spec or screenshots, up to 10 MB)</span>
                      </p>
                      {file ? (
                        <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-brand/40 bg-brand-soft px-4 py-3">
                          <span className="flex min-w-0 items-center gap-2.5 text-[14.5px] font-semibold text-ink">
                            <LuPaperclip aria-hidden="true" className="size-4 shrink-0 text-brand-deep" />
                            <span className="truncate">{file.name}</span>
                          </span>
                          <button type="button" aria-label="Remove file" onClick={() => setFile(null)} className="text-slate transition-colors hover:text-ink">
                            <LuX aria-hidden="true" className="size-4" />
                          </button>
                        </div>
                      ) : (
                        <label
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
                          className={`mt-2 flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${drag ? "border-brand bg-brand-soft" : "border-line hover:border-brand/50"}`}
                        >
                          <LuUpload aria-hidden="true" className="size-5 text-brand-deep" />
                          <span className="text-[14.5px] text-slate">
                            <span className="font-semibold text-ink">Choose a file</span> or drag it here
                          </span>
                          <input type="file" accept={FILE_TYPES} className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
                        </label>
                      )}
                      {fileError && (
                        <p role="alert" className="mt-1.5 text-[14px] text-red-600">
                          {fileError}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {S.key === "review" && (
                  <dl className="mt-7 divide-y divide-line rounded-2xl border border-line">
                    {summary.map(([k, v, at]) => (
                      <div key={k} className="flex items-start gap-4 px-5 py-3.5">
                        <dt className="w-24 shrink-0 text-[13.5px] font-semibold text-slate">{k}</dt>
                        <dd className="min-w-0 flex-1 whitespace-pre-line break-words text-[15px] text-ink">{v || <span className="text-slate/60">—</span>}</dd>
                        <button type="button" onClick={() => go(at)} aria-label={`Edit ${k}`} className="text-slate transition-colors hover:text-brand">
                          <LuPencil aria-hidden="true" className="size-4" />
                        </button>
                      </div>
                    ))}
                  </dl>
                )}
              </motion.div>
            </AnimatePresence>

            {status === "error" && (
              <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-[14.5px] text-red-700">
                {serverMsg || "Sorry, that didn't go through."} You can also email{" "}
                <a className="font-semibold underline" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
                .
              </p>
            )}

            <div className="mt-8 flex items-center justify-between gap-3">
              {step > 0 ? (
                <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-[15px] font-semibold text-slate transition-colors hover:text-ink">
                  <LuArrowLeft aria-hidden="true" className="size-4" /> Back
                </button>
              ) : (
                <span />
              )}
              {step < STEPS.length - 1 ? (
                <button type="button" onClick={() => go(step + 1)} className="btn-grad group inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-[15px] font-semibold text-white">
                  Next: {STEPS[step + 1].label}
                  <LuArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              ) : (
                <button type="submit" disabled={isSubmitting} className="btn-grad group inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-[15px] font-semibold text-white disabled:opacity-60">
                  {isSubmitting ? "Sending…" : "Submit project request"}
                  <LuSend aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
