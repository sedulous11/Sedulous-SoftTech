import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import axios from "axios";
import { LuCircleCheck } from "react-icons/lu";
import Button from "./Button";
import { company, services } from "../data/site";

/*
  Sends to POST {VITE_API_URL}/api/contact with
  { name, email, phone, service, message }.
  Set VITE_API_URL in client/.env (e.g. http://localhost:5000).
*/
const API = import.meta.env.VITE_API_URL ?? "";

function Field({ label, error, id, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-semibold text-ink">
        {label}
        {hint && <span className="ml-1 font-normal text-slate">{hint}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[14px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

const input =
  "w-full rounded-xl border border-line bg-panel px-4 py-3.5 text-[16px] text-ink placeholder:text-slate/60 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-500";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sent | error
  const [serverMsg, setServerMsg] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { service: "" } });
  const service = useWatch({ control, name: "service" });

  const onSubmit = async (data) => {
    try {
      await axios.post(`${API}/api/contact`, data);
      setStatus("sent");
      reset();
    } catch (err) {
      setServerMsg(err.response?.data?.message || "");
      setStatus("error");
    }
  };

  if (status === "sent")
    return (
      <div className="card rounded-[18px] p-10 text-center">
        <LuCircleCheck aria-hidden="true" className="mx-auto size-12 text-brand-deep" />
        <h2 className="mt-5 text-3xl font-bold">Message sent</h2>
        <p className="mx-auto mt-3 max-w-sm text-slate">
          Thanks — we'll reply within one working day. For anything urgent, call {company.phones[1]}.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 card rounded-[18px] p-6 sm:p-10"
    >
      {/* honeypot: hidden from people, bots fill it and get rejected */}
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" id="name" error={errors.name?.message}>
          <input
            id="name"
            autoComplete="name"
            className={input}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name", { required: "Enter your name" })}
          />
        </Field>
        <Field label="Email" id="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={input}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email", {
              required: "Enter your email address",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter an email like name@company.com" },
            })}
          />
        </Field>
        <Field label="Phone" hint="(optional)" id="phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={input}
            aria-invalid={!!errors.phone}
            {...register("phone", {
              pattern: { value: /^[+\d][\d\s-]{7,}$/, message: "Enter a valid phone number" },
            })}
          />
        </Field>

      </div>
      <fieldset>
        <legend className="block text-[15px] font-semibold text-ink">What do you need?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {[{ label: "Not sure yet", value: "" }, ...services.map((x) => ({ label: x.title, value: x.title }))].map((o) => (
            <label key={o.label} className="cursor-pointer">
              <input type="radio" value={o.value} className="peer sr-only" {...register("service")} />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-4 py-2 text-[14px] font-semibold text-slate transition-all duration-300 hover:border-brand/50 hover:text-ink peer-checked:border-transparent peer-checked:bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] peer-checked:text-white peer-checked:shadow-[0_8px_20px_-8px_rgba(18,176,230,.9)] peer-focus-visible:ring-4 peer-focus-visible:ring-brand/25">
                {o.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Tell us about the project" id="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          className={`${input} resize-y`}
          placeholder="What are you building, who will use it, and is there a deadline?"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message", {
            required: "Add a short description of your project",
            minLength: { value: 20, message: "Add a little more detail (at least 20 characters)" },
          })}
        />
      </Field>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[15px] text-red-800">
          {serverMsg ? `${serverMsg} ` : ""}The message couldn't be sent. Check your connection and try again, or email{" "}
          <a className="font-semibold underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          .
        </p>
      )}

      <Button type="submit" variant="primary" arrow magnetic shine disabled={isSubmitting} className="w-full !whitespace-normal disabled:opacity-60 sm:w-auto sm:!whitespace-nowrap">
        {isSubmitting ? "Sending…" : service ? `Get a quote for ${service}` : "Send message"}
      </Button>
    </form>
  );
}

