import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { company, jobs, perks, services, team } from "../data/site";

/*
  A small working terminal for the Careers page (the CupidCoder terminal idea):
  type a command, or tap one, to learn about the team, the stack and how to apply.
*/
const PROMPT = "guest@sedulous:~$";
const stack = [...new Set(services.flatMap((s) => s.stack))];
const lead = team.find((m) => m.lead) ?? team[0];

function run(raw) {
  const cmd = raw.trim().toLowerCase();
  const out = (v, t = "out") => ({ t, v });
  switch (cmd) {
    case "":
      return [];
    case "help":
      return [
        out("Commands:"),
        out("  about      who we are"),
        out("  openings   roles we're hiring for"),
        out("  stack      tools we work with"),
        out("  perks      why work here"),
        out("  team       who you'll work with"),
        out("  apply      how to apply"),
        out("  clear      wipe the screen"),
      ];
    case "about":
    case "whoami":
      return [
        out(`${company.name} — Noida, India`, "hi"),
        out("IIT-led team building software, IoT devices and AI"),
        out("for Indian Railways, PSUs, hospitals and growing businesses."),
      ];
    case "openings":
    case "jobs":
    case "ls jobs":
      return jobs.map((j) => out(`▸ ${j.title.padEnd(32, " ")}${j.team} · ${j.type}`));
    case "stack":
      return [out(stack.slice(0, 9).join(", ")), out(stack.slice(9).join(", "))];
    case "perks":
      return perks.map((p) => out(`✓ ${p.title}`));
    case "team":
      return [out(`Led by ${lead.name}${lead.role ? ` (${lead.role})` : ""}`, "hi"), out(`${team.length - 1} engineers, designers and project leads in Noida.`)];
    case "apply":
    case "sudo apply":
      return [
        out(`Upload your resume below, or email it to ${company.email}`, "hi"),
        out("Or use the application form — taking you there now…"),
        { t: "action", v: "#apply" },
      ];
    case "ls":
      return [out("about.txt  openings/  stack.json  perks.md  apply.sh")];
    case "sudo":
    case "sudo rm -rf /":
      return [out("Nice try. Our systems run Indian Railways — they don't break that easily.", "err")];
    case "date":
      return [out(new Date().toString())];
    default:
      return [out(`command not found: ${cmd}. Try \`help\`.`, "err")];
  }
}

const quick = ["help", "about", "openings", "stack", "apply"];
const tone = { out: "text-white/75", hi: "text-brand", err: "text-[#f87171]", cmd: "text-white", sys: "text-white/45" };

function DevConsole() {
  const reduce = useReducedMotion();
  const [lines, setLines] = useState([{ t: "sys", v: "Sedulous dev console — type a command, or tap one below." }]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const screen = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const exec = (raw) => {
    if (busy) return;
    const cmd = raw.trim().toLowerCase();
    if (cmd === "clear") {
      setLines([]);
      setValue("");
      return;
    }
    const result = run(raw);
    setLines((l) => [...l, { t: "cmd", v: raw }]);
    setValue("");
    // print the answer one line at a time, like a real shell
    setBusy(true);
    result.forEach((line, i) => {
      timers.current.push(
        setTimeout(() => {
          if (line.t === "action") document.querySelector(line.v)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
          else setLines((l) => [...l, line]);
        }, reduce ? 0 : 70 * (i + 1)),
      );
    });
    timers.current.push(setTimeout(() => setBusy(false), reduce ? 0 : 70 * (result.length + 1)));
  };

  return (
    <div className="theme-dark overflow-hidden rounded-[18px] border border-white/10 bg-[#070d18] font-mono text-[13px] shadow-[0_30px_70px_-30px_rgba(18,176,230,.55)]">
      <div className="flex items-center gap-3 border-b border-white/[.07] bg-white/[.03] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="text-[12px] text-white/45">~/sedulous — zsh</span>
      </div>
      <div
        ref={screen}
        role="log"
        aria-live="polite"
        className="h-[260px] overflow-y-auto px-4 py-3 leading-6 [scrollbar-width:thin] sm:h-[280px]"
        onClick={() => document.getElementById("dev-console-input")?.focus({ preventScroll: true })}
      >
        {lines.map((l, i) => (
          <p key={i} className={`whitespace-pre-wrap break-words ${tone[l.t]}`}>
            {l.t === "cmd" && <span className="text-[#4ade80]">{PROMPT} </span>}
            {l.v}
          </p>
        ))}
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            exec(value);
          }}
        >
          <label htmlFor="dev-console-input" className="shrink-0 text-[#4ade80]">
            {PROMPT}
          </label>
          <input
            id="dev-console-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            aria-label="Type a command"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-white caret-brand outline-none sm:text-[13px]"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/[.07] px-4 py-3">
        {quick.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => exec(q)}
            className="rounded-lg border border-white/10 bg-white/[.04] px-3 py-1.5 text-[12px] text-white/70 transition-colors hover:border-brand/60 hover:text-brand"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DevConsole;
