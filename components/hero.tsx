"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Car } from "@/components/car";
import { Lcd } from "@/components/lcd";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";

// Same protocol as public/codes/bluetoothcar.ino
type Command = "F" | "B" | "L" | "R" | "S";
const PWM = { 1: 100, 2: 150, 3: 200, 4: 255 } as const;
type Speed = keyof typeof PWM;
const SPEEDS: Speed[] = [1, 2, 3, 4];

const KEYS: Record<string, Command> = {
  ArrowUp: "F",
  ArrowDown: "B",
  ArrowLeft: "L",
  ArrowRight: "R",
  w: "F",
  s: "B",
  a: "L",
  d: "R",
};

const PAD: { command: Command; text: "forward" | "back" | "left" | "right" | "stop"; area: string }[] = [
  { command: "F", text: "forward", area: "col-start-2 row-start-1" },
  { command: "L", text: "left", area: "col-start-1 row-start-2" },
  { command: "S", text: "stop", area: "col-start-2 row-start-2" },
  { command: "R", text: "right", area: "col-start-3 row-start-2" },
  { command: "B", text: "back", area: "col-start-2 row-start-3" },
];

const PARK_ANGLE = -1.05;
const MAX_TURN = 3.4; // rad/s at PWM 255

const wantsLessMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Hero({ locale, children }: { locale: Locale; children: ReactNode }) {
  const arena = useRef<HTMLElement>(null);
  const bay = useRef<HTMLDivElement>(null);
  const carBox = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const leftWheel = useRef<SVGLineElement>(null);
  const rightWheel = useRef<SVGLineElement>(null);

  const pressing = useRef(false);

  const [command, setCommand] = useState<Command>("S");
  const [speed, setSpeed] = useState<Speed>(3);
  const [driven, setDriven] = useState(false);
  const [bigHeart, setBigHeart] = useState(true);

  const sim = useRef({
    x: 0,
    y: 0,
    angle: PARK_ANGLE,
    v: 0,
    turn: 0,
    command: "S" as Command,
    speed: 3 as Speed,
    arriving: 0, // px left of the drive-in on load
    touched: false,
    left: 0,
    right: 0,
    marks: 0,
    frame: 0,
    last: 0,
  });

  const paint = useCallback(() => {
    const s = sim.current;
    const box = carBox.current;
    if (!box) return;
    box.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) rotate(${s.angle}rad)`;
    leftWheel.current?.setAttribute("stroke-dashoffset", String(-s.left));
    rightWheel.current?.setAttribute("stroke-dashoffset", String(-s.right));
  }, []);

  const start = useCallback(() => {
    const s = sim.current;
    if (s.frame) return;
    s.last = performance.now();

    const step = (now: number) => {
      const box = carBox.current;
      const field = arena.current;
      if (!box || !field) return;
      const dt = Math.min(0.04, (now - s.last) / 1000);
      s.last = now;

      const size = box.offsetWidth;
      const power = PWM[s.speed] / 255;
      const maxV = size * 2.3;
      let wantV = 0;
      let wantTurn = 0;
      if (s.arriving > 0) {
        wantV = Math.min(maxV * 0.9, s.arriving * 3.2 + 12);
      } else if (s.command === "F") wantV = maxV * power;
      else if (s.command === "B") wantV = -maxV * power;
      else if (s.command === "L") wantTurn = -MAX_TURN * power;
      else if (s.command === "R") wantTurn = MAX_TURN * power;

      const ease = 1 - Math.exp(-dt / 0.07);
      s.v += (wantV - s.v) * ease;
      s.turn += (wantTurn - s.turn) * ease;

      const move = s.v * dt;
      const spin = s.turn * dt;
      s.angle += spin;
      s.x += Math.sin(s.angle) * move;
      s.y -= Math.cos(s.angle) * move;

      if (s.arriving > 0) {
        s.arriving -= Math.abs(move);
        if (s.arriving < 1) s.arriving = 0;
      } else {
        const margin = size * 0.6;
        s.x = Math.min(field.clientWidth - margin, Math.max(margin, s.x));
        s.y = Math.min(field.clientHeight - margin, Math.max(margin, s.y));
      }

      // each motor turns on its own: opposite ways when spinning on the spot
      const scale = 200 / size;
      const arm = size * 0.375;
      s.left += (move + spin * arm) * scale;
      s.right += (move - spin * arm) * scale;

      const travelled = Math.abs(move) + Math.abs(spin * arm);
      s.marks += travelled;
      const ctx = canvas.current?.getContext("2d");
      if (ctx && s.marks > size * 0.045) {
        s.marks = 0;
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle);
        ctx.fillStyle = "rgba(10, 20, 69, .32)";
        const axle = -size * 0.16;
        const width = size * 0.12;
        ctx.fillRect(-arm - width / 2, axle, width, size * 0.02);
        ctx.fillRect(arm - width / 2, axle, width, size * 0.02);
        ctx.restore();
      }

      paint();

      const idle =
        s.arriving <= 0 &&
        s.command === "S" &&
        Math.abs(s.v) < 1 &&
        Math.abs(s.turn) < 0.01;
      if (idle) {
        s.v = 0;
        s.turn = 0;
        s.frame = 0;
      } else {
        s.frame = requestAnimationFrame(step);
      }
    };

    s.frame = requestAnimationFrame(step);
  }, [paint]);

  const send = useCallback(
    (next: Command) => {
      const s = sim.current;
      if (next !== "S") {
        s.arriving = 0;
        s.touched = true;
        setDriven(true);
      }
      if (s.command === next) return;
      s.command = next;
      setCommand(next);
      start();
    },
    [start],
  );

  // Place the car in its bay, and keep it on the page when the size changes.
  useEffect(() => {
    const s = sim.current;
    const field = arena.current;
    const spot = bay.current;
    const sheet = canvas.current;
    const box = carBox.current;
    if (!field || !spot || !sheet || !box) return;
    let width = 0;

    const place = () => {
      const f = field.getBoundingClientRect();
      if (f.width === width && sheet.height === Math.round(f.height)) return;
      const first = width === 0;
      width = f.width;
      sheet.width = Math.round(f.width);
      sheet.height = Math.round(f.height);

      if (s.touched) {
        const margin = box.offsetWidth * 0.6;
        s.x = Math.min(f.width - margin, Math.max(margin, s.x));
        s.y = Math.min(f.height - margin, Math.max(margin, s.y));
      } else {
        const b = spot.getBoundingClientRect();
        s.x = b.left - f.left + b.width / 2;
        s.y = b.top - f.top + b.height / 2;
        s.angle = PARK_ANGLE;
        s.arriving = 0;
        if (first && !wantsLessMotion()) {
          const run = f.width - s.x + box.offsetWidth;
          s.arriving = run;
          s.x -= Math.sin(PARK_ANGLE) * run;
          s.y += Math.cos(PARK_ANGLE) * run;
          start();
        }
      }
      paint();
      box.style.visibility = "visible";
    };

    const observer = new ResizeObserver(place);
    observer.observe(field);
    place();

    const stop = () => send("S");
    window.addEventListener("blur", stop);
    return () => {
      observer.disconnect();
      window.removeEventListener("blur", stop);
      cancelAnimationFrame(s.frame);
      s.frame = 0;
    };
  }, [paint, send, start]);

  // A moment after stopping, the display goes back to the name, as on the car.
  useEffect(() => {
    if (command !== "S" || !driven) return;
    const timer = setTimeout(() => setDriven(false), 2500);
    return () => clearTimeout(timer);
  }, [command, driven]);

  // animation() in the sketch: the two hearts beat every half second.
  useEffect(() => {
    if (driven || wantsLessMotion()) return;
    const timer = setInterval(() => setBigHeart((big) => !big), 500);
    return () => clearInterval(timer);
  }, [driven]);

  const release = () => {
    pressing.current = false;
    send("S");
  };

  const chooseSpeed = (next: Speed) => {
    sim.current.speed = next;
    setSpeed(next);
    setDriven(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const next = KEYS[event.key] ?? KEYS[event.key.toLowerCase()];
    if (next) {
      event.preventDefault();
      send(next);
    } else if (SPEEDS.includes(Number(event.key) as Speed)) {
      chooseSpeed(Number(event.key) as Speed);
    }
  };

  const onKeyUp = (event: KeyboardEvent) => {
    const released = KEYS[event.key] ?? KEYS[event.key.toLowerCase()];
    if (released && released === sim.current.command) send("S");
  };

  const heart = bigHeart ? "\u2665" : "\u2661";
  const word = PAD.find((key) => key.command === command)!.text;
  const lines: [string, string] = driven
    ? [
        `${uiText("drive", "command", locale)} ${command}  ${uiText("drive", word, locale).toLocaleLowerCase(locale)}`,
        `${uiText("drive", "speed", locale)} ${speed}  PWM ${PWM[speed]}`,
      ]
    : [`${heart}  Emirhan     ${heart}`, "    Yıldız"];

  return (
    <section
      ref={arena}
      className="relative isolate overflow-hidden bg-blue text-white min-h-svh flex flex-col pt-24"
    >
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none mix-blend-multiply"
      />
      <div
        ref={carBox}
        className="absolute left-0 top-0 z-20 w-[7.5rem] lg:w-[clamp(8.5rem,12vw,14rem)] pointer-events-none"
        style={{ visibility: "hidden" }}
      >
        <Car leftWheel={leftWheel} rightWheel={rightWheel} />
      </div>

      <div className="wrap grow grid lg:grid-cols-[minmax(0,1fr)_auto] content-between gap-y-8 lg:gap-y-6 lg:gap-x-12 pt-6 pb-8 lg:pb-10">
        <h1 className="name">
          <span className="-ml-[0.055em]">Emirhan</span>
          <br />
          Yıldız
        </h1>
        <div ref={bay} className="h-52 lg:h-auto lg:w-[clamp(16rem,24vw,26rem)]" />

        <div className="self-end order-last lg:order-none max-w-[34rem]">{children}</div>

        <div
          role="group"
          tabIndex={0}
          aria-label={uiText("drive", "title", locale)}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
          onBlur={() => {
            // moving between the buttons also blurs; only stop when nothing is held
            if (!pressing.current) send("S");
          }}
          className="relative z-30 self-end w-full max-w-[30rem] lg:w-[clamp(26rem,29vw,31rem)] lg:max-w-none justify-self-start lg:justify-self-end outline-offset-8"
        >
          <p className="font-bold mb-3">{uiText("drive", "title", locale)}</p>
          <Lcd
            lines={lines}
            label={lines.join(" ").replace(/[\u2661\u2665]/g, "").replace(/\s+/g, " ").trim()}
            className="w-full"
          />
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-5">
            <div className="flex flex-col justify-between gap-3 min-w-0">
              <p className="text-sm leading-snug text-white/90">
                {uiText("drive", "hint", locale)}{" "}
                <span className="[@media(hover:none)]:hidden">
                  {uiText("drive", "keyboard", locale)}
                </span>
              </p>
              <div>
                <p id="speed" className="text-sm font-bold mb-1.5">
                  {uiText("drive", "speed", locale)}
                </p>
                <div role="group" aria-labelledby="speed" className="grid grid-cols-4 gap-1">
                  {SPEEDS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={speed === n}
                      data-on={speed === n}
                      onClick={() => chooseSpeed(n)}
                      className="key !h-10"
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[repeat(3,3.25rem)] gap-1">
              {PAD.map(({ command: c, text, area }) => (
                <button
                  key={c}
                  type="button"
                  aria-label={uiText("drive", text, locale)}
                  title={uiText("drive", text, locale)}
                  data-on={command === c && c !== "S"}
                  className={`key text-xl ${area} ${c === "S" ? "key-stop" : ""}`}
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    pressing.current = true;
                    send(c);
                  }}
                  onPointerUp={release}
                  onPointerCancel={release}
                  onContextMenu={(event) => event.preventDefault()}
                  onKeyDown={(event) => {
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault();
                      send(c);
                    }
                  }}
                  onKeyUp={(event) => {
                    if (event.key === " " || event.key === "Enter") send("S");
                  }}
                  onClick={(event) => {
                    // screen readers click without pressing
                    if (event.detail === 0 && c !== "S") {
                      send(c);
                      setTimeout(() => send("S"), 500);
                    }
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
