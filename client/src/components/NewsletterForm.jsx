import { useState } from "react";
import axios from "axios";
import { LuSend, LuCircleCheck } from "react-icons/lu";

/* Newsletter signup → POST {VITE_API_URL}/api/newsletter { email, source } */
const API = import.meta.env.VITE_API_URL ?? "";

function NewsletterForm({ source = "footer" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState("error");
      setMsg("Enter an email like name@company.com");
      return;
    }
    setState("sending");
    try {
      const res = await axios.post(`${API}/api/newsletter`, { email, source });
      setMsg(res.data?.message ?? "You're subscribed.");
      setState("done");
      setEmail("");
    } catch (err) {
      setMsg(err.response?.data?.message ?? "Couldn't subscribe right now. Please try again.");
      setState("error");
    }
  };

  if (state === "done")
    return (
      <p role="status" className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/15">
        <LuCircleCheck aria-hidden="true" className="size-5 text-[#4ade80]" /> {msg}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="w-full min-w-0">
      <div className={`flex items-center gap-2 rounded-full bg-white/[.07] p-1.5 pl-5 ring-1 transition-all duration-300 focus-within:bg-white/10 focus-within:ring-brand ${state === "error" ? "ring-red-400/70" : "ring-white/15"}`}>
        <label htmlFor={`nl-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`nl-${source}`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="Your work email"
          className="w-full min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-white/45 sm:text-[15px]"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-4 py-2.5 sm:px-5 text-[14.5px] font-semibold text-white transition-all duration-300 hover:bg-[#0a90c0] disabled:opacity-60"
        >
          {state === "sending" ? "Subscribing…" : "Subscribe"} <LuSend aria-hidden="true" className="size-4" />
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="mt-2 pl-5 text-[13.5px] text-red-300">
          {msg}
        </p>
      )}
    </form>
  );
}

export default NewsletterForm;
