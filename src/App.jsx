import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  CreditCard,
  Eye,
  FileText,
  Flame,
  Gamepad2,
  Globe,
  GraduationCap,
  Headphones,
  Heart,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  PenTool,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Users,
  Volume2,
  X,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const cx = (...classes) => classes.filter(Boolean).join(" ");

// ИЗМЕНЕНО: Новая палитра цветов прямо с твоего скриншота дашборда
const colors = {
  green: "#9BDDC1", // Пастельный зеленый (Student)
  orange: "#F3BA97", // Мягкий оранжевый (Teacher)
  blue: "#A9CCE3", // Приглушенный сине-голубой (Parent)
  yellow: "#F7DC94", // Пастельный желтый (Mainteacher)
  rose: "#EBB3C4", // Спокойный розовый для контраста
  textDark: "#334E42", // Темный тон для лучшей читаемости иконок на светлом фоне
};

function useGsapFade(ref, options = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { willChange: "transform, opacity" });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          y: options.y ?? 42,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: options.duration ?? 0.8,
          ease: "power3.out",
          delay: options.delay ?? 0,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? "top 86%",
            once: true,
            onComplete: () => gsap.set(el, { clearProps: "willChange" }),
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);
}

function SectionBadge({ children, tone = "green" }) {
  const toneColor =
    tone === "orange"
      ? colors.orange
      : tone === "blue"
        ? colors.blue
        : colors.green;

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.22em]"
      style={{
        color: toneColor,
        borderColor: `${toneColor}33`,
        background: `${toneColor}10`,
        boxShadow: `0 0 35px ${toneColor}14 inset`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: toneColor, boxShadow: `0 0 14px ${toneColor}` }}
      />
      {children}
    </span>
  );
}

function GradientText({ children, className = "" }) {
  return (
    <span
      className={cx(
        "bg-gradient-to-r from-[#9BDDC1] via-[#A9CCE3] to-[#F3BA97] bg-clip-text text-transparent",
        className,
      )}
    >
      {children}
    </span>
  );
}

function PrimaryButton({ children, className = "", icon = true }) {
  return (
    <button
      className={cx(
        "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#9BDDC1] via-[#A9CCE3] to-[#F3BA97] px-6 py-3 text-sm font-black text-[#1d2d3d] shadow-[0_18px_50px_rgba(155,221,193,0.15)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(169,204,227,0.25)] active:translate-y-0 sm:px-7",
        className,
      )}
    >
      {children}
      {icon && (
        <ArrowRight
          size={17}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </button>
  );
}

function SecondaryButton({ children, className = "" }) {
  return (
    <button
      className={cx(
        "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.045] px-6 py-3 text-sm font-bold text-white/72 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/[0.075] hover:text-white active:translate-y-0 sm:px-7",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Navbar() {
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { label: "Features", href: "#features" },
    { label: "Students", href: "#students" },
    { label: "Teachers", href: "#teachers" },
    { label: "Parents", href: "#parents" },
    { label: "Pricing", href: "#pricing" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "expo.out" },
      );
    });

    const onScroll = () => {
      const isOverLimit = window.scrollY > 22;
      setScrolled((prev) => {
        if (prev !== isOverLimit) return isOverLimit;
        return prev;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    if (open) {
      gsap.fromTo(
        el,
        { opacity: 0, y: -14, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: "power3.out" },
      );
      gsap.fromTo(
        el.querySelectorAll("a, button"),
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.28,
          stagger: 0.045,
          delay: 0.08,
          ease: "power2.out",
        },
      );
    }
  }, [open]);

  return (
    <>
      <nav
        ref={navRef}
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-[#0c1926]/80 shadow-[0_16px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="group flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Englifie logo"
              className="h-10 w-10 rounded-2xl object-contain transition duration-300 group-hover:scale-105"
            />
            <span className="text-lg font-black tracking-tight text-white">
              Englif<GradientText>ie</GradientText>
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.045] p-1.5 backdrop-blur-2xl lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-white/52 transition hover:bg-white/[0.07] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <button className="rounded-xl px-4 py-2.5 text-sm font-bold text-white/55 transition hover:bg-white/[0.06] hover:text-white">
              Sign In
            </button>
            <PrimaryButton className="min-h-11 rounded-xl px-5 py-2.5 text-sm">
              Get Started
            </PrimaryButton>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.045] text-white/70 backdrop-blur-xl transition hover:bg-white/[0.08] hover:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          ref={menuRef}
          className="fixed inset-x-3 top-21 z-40 rounded-[28px] border border-white/10 bg-[#0c1a29]/95 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-bold text-white/66 transition hover:bg-white/[0.07] hover:text-white"
              >
                {link.label}
                <ChevronRight size={16} />
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <SecondaryButton className="min-h-11 rounded-2xl px-3 py-2.5">
                Sign In
              </SecondaryButton>
              <PrimaryButton
                className="min-h-11 rounded-2xl px-3 py-2.5"
                icon={false}
              >
                Start Free
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function HeroPhone() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".phone-float", {
        y: -16,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".mini-float-a", {
        y: -12,
        x: 8,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".mini-float-b", {
        y: 12,
        x: -8,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.fromTo(
        ".phone-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.45,
          delay: 1.05,
          ease: "power2.out",
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  const skills = [
    { label: "Listening", value: "86%", color: colors.blue },
    { label: "Reading", value: "74%", color: colors.yellow },
    { label: "Speaking", value: "91%", color: colors.green },
  ];

  return (
    <div
      ref={ref}
      className="relative mx-auto flex min-h-[520px] w-full max-w-[520px] items-center justify-center lg:min-h-[650px]"
    >
      <div className="absolute h-[430px] w-[430px] rounded-full bg-[#9BDDC1]/10 blur-3xl" />
      <div className="absolute h-[310px] w-[310px] rounded-full bg-[#A9CCE3]/10 blur-3xl translate-x-24 translate-y-16" />

      <div className="phone-float relative z-10 w-[268px] rounded-[42px] border border-white/14 bg-[#0d1e2e] p-2 shadow-[0_40px_110px_rgba(0,0,0,0.62),0_0_90px_rgba(155,221,193,0.1)] sm:w-[294px]">
        <div className="overflow-hidden rounded-[34px] border border-white/[0.06] bg-gradient-to-b from-[#142d44] to-[#0c1a29]">
          <div className="flex justify-center py-3">
            <span className="h-5 w-24 rounded-full bg-black/42" />
          </div>

          <div className="space-y-3 px-4 pb-5">
            <div className="phone-card flex items-center justify-between py-1">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/35">
                  Current path
                </p>
                <p className="text-sm font-black text-white">
                  English A2 Sprint
                </p>
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl bg-white/[0.07] px-3 py-2">
                <Flame
                  size={14}
                  className="text-[#F3BA97]"
                  fill="currentColor"
                />
                <span className="text-xs font-black">12</span>
              </div>
            </div>

            <div className="phone-card rounded-[26px] border border-white/10 bg-white/[0.055] p-4 backdrop-blur-xl">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold text-white/38">
                    Daily lesson
                  </p>
                  <h3 className="mt-1 text-2xl font-black">25%</h3>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#9BDDC1] to-[#A9CCE3] shadow-[0_14px_30px_rgba(169,204,227,0.2)] text-[#1d2d3d]">
                  <Zap size={19} fill="currentColor" />
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/4 rounded-full bg-gradient-to-r from-[#9BDDC1] to-[#A9CCE3]" />
              </div>
              <p className="mt-3 text-[10px] font-semibold text-white/36">
                Finish one more task to keep streak active.
              </p>
            </div>

            <div className="phone-card rounded-[26px] bg-gradient-to-br from-[#A9CCE3] to-[#F3BA97] p-4 shadow-[0_18px_40px_rgba(169,204,227,0.15)] text-[#1d2d3d]">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/30 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider">
                <Play size={10} fill="currentColor" /> Continue
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#1d2d3d]/80">
                    Day 1 · Lesson 4
                  </p>
                  <p className="text-base font-black">Personal Info</p>
                </div>
                <button className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 transition hover:bg-white/30">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="phone-card grid grid-cols-2 gap-2">
              {skills.map((skill) => (
                <div
                  key={skill.label}
                  className="rounded-2xl border border-white/8 bg-white/[0.045] p-3"
                >
                  <p
                    className="text-lg font-black"
                    style={{ color: skill.color }}
                  >
                    {skill.value}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold text-white/38">
                    {skill.label}
                  </p>
                </div>
              ))}
              <div className="rounded-2xl border border-white/8 bg-white/[0.045] p-3">
                <p className="text-lg font-black text-[#F7DC94]">#3</p>
                <p className="mt-0.5 text-[10px] font-semibold text-white/38">
                  Class rank
                </p>
              </div>
            </div>

            <div className="phone-card grid grid-cols-4 gap-2">
              {[
                { icon: BookMarked, label: "Read", color: colors.yellow },
                { icon: Gamepad2, label: "Play", color: colors.blue },
                { icon: Volume2, label: "Speak", color: colors.green },
                { icon: Trophy, label: "Rank", color: colors.orange },
              ].map(({ icon: Icon, label, color }) => (
                <button
                  key={label}
                  className="rounded-2xl border border-white/8 bg-white/[0.045] p-2.5 transition hover:bg-white/[0.08]"
                >
                  <span
                    className="mx-auto grid h-8 w-8 place-items-center rounded-xl"
                    style={{ background: `${color}18`, color }}
                  >
                    <Icon size={14} />
                  </span>
                  <span className="mt-1.5 block text-[8px] font-black text-white/42">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mini-float-a absolute left-0 top-24 z-20 hidden min-w-[178px] rounded-3xl border border-[#9BDDC1]/25 bg-[#0c1a29]/90 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.34)] backdrop-blur-2xl sm:flex">
        <div className="mr-3 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#9BDDC1]/14 text-[#9BDDC1]">
          <BarChart3 size={18} />
        </div>
        <div>
          <p className="text-xs font-black text-white">Vocabulary up</p>
          <p className="mt-0.5 text-[11px] font-medium text-white/42">
            +24 words this week
          </p>
        </div>
      </div>

      <div className="mini-float-b absolute right-0 top-[50%] z-20 hidden min-w-[178px] rounded-3xl border border-[#A9CCE3]/25 bg-[#0c1a29]/90 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.34)] backdrop-blur-2xl sm:flex">
        <div className="mr-3 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#A9CCE3]/14 text-[#A9CCE3]">
          <Trophy size={18} />
        </div>
        <div>
          <p className="text-xs font-black text-white">#3 Leaderboard</p>
          <p className="mt-0.5 text-[11px] font-medium text-white/42">
            780 XP collected
          </p>
        </div>
      </div>

      <div className="mini-float-a absolute bottom-16 left-5 z-20 rounded-3xl border border-white/10 bg-[#0c1a29]/90 px-4 py-3 shadow-[0_24px_60px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={13}
              className="text-[#F7DC94]"
              fill="currentColor"
            />
          ))}
          <span className="ml-2 text-xs font-bold text-white/55">
            4.9 rating
          </span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.fromTo(
        ".hero-kicker",
        { y: 24, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, delay: 0.25 },
      )
        .fromTo(
          ".hero-title",
          { y: 56, opacity: 0, filter: "blur(12px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9 },
          "-=0.42",
        )
        .fromTo(
          ".hero-copy",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68 },
          "-=0.5",
        )
        .fromTo(
          ".hero-actions",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62 },
          "-=0.46",
        )
        .fromTo(
          ".hero-proof",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
          "-=0.34",
        )
        .fromTo(
          ".hero-visual",
          { x: 80, opacity: 0, scale: 0.95, filter: "blur(12px)" },
          { x: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.05 },
          "-=0.9",
        );

      gsap.to(".hero-orb-a", {
        x: 38,
        y: -28,
        scale: 1.08,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-orb-b", {
        x: -28,
        y: 34,
        scale: 1.14,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate min-h-screen overflow-hidden pt-18"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(155,221,193,0.1),transparent_34%),radial-gradient(circle_at_82%_28%,rgba(169,204,227,0.1),transparent_34%),linear-gradient(180deg,#0a141d_0%,#0e1b26_48%,#0a141d_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="hero-orb-a absolute left-[8%] top-[24%] -z-10 h-[420px] w-[420px] rounded-full bg-[#9BDDC1]/8 blur-3xl" />
      <div className="hero-orb-b absolute bottom-[12%] right-[8%] -z-10 h-[380px] w-[380px] rounded-full bg-[#F3BA97]/6 blur-3xl" />

      <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <div className="hero-kicker mb-7">
            <SectionBadge>AI English Learning Platform</SectionBadge>
          </div>

          <h1 className="hero-title text-[44px] font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[76px]">
            Learn English <br />
            faster with <br />
            <GradientText>AI & Games</GradientText>
          </h1>

          <p className="hero-copy mt-7 max-w-xl text-base leading-8 text-white/56 sm:text-lg">
            Englifie connects students, teachers, and parents in one polished
            platform — daily lessons, gamified vocabulary, pronunciation
            practice, progress analytics, and school-ready dashboards.
          </p>

          <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton className="w-full sm:w-auto">
              Start Learning Free
            </PrimaryButton>
            <SecondaryButton className="w-full sm:w-auto">
              <Play size={16} className="text-[#9BDDC1]" fill="currentColor" />{" "}
              Watch Demo
            </SecondaryButton>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["Free forever plan", "No credit card", "iOS & Android"].map(
              (item) => (
                <div
                  key={item}
                  className="hero-proof flex items-center gap-2.5 text-sm font-semibold text-white/48"
                >
                  <CheckCircle2 size={16} className="text-[#9BDDC1]" />
                  {item}
                </div>
              ),
            )}
          </div>
        </div>

        <div className="hero-visual">
          <HeroPhone />
        </div>
      </div>
    </section>
  );
}

function MarqueeBar() {
  const items = [
    "Spelling Game",
    "Vocabulary Cards",
    "Daily Lessons",
    "Pronunciation",
    "Stories",
    "Leaderboard",
    "QR Scanner",
    "Parent Reports",
    "AI Exercises",
    "Grammar Practice",
    "Listening Mode",
    "Teacher Chat",
  ];

  return (
    <div className="overflow-hidden border-y border-white/8 bg-white/[0.025] py-4 backdrop-blur-xl">
      <div className="animate-marquee flex w-max gap-9">
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-2.5 whitespace-nowrap text-sm font-bold text-white/36"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#9BDDC1]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function HowItWorks() {
  const headRef = useRef(null);
  const gridRef = useRef(null);
  useGsapFade(headRef);

  const steps = [
    {
      n: "01",
      icon: Users,
      color: colors.green,
      title: "Choose Your Role",
      desc: "Students, teachers, and parents get separate onboarding with the right tools from the first minute.",
    },
    {
      n: "02",
      icon: BookOpen,
      color: colors.blue,
      title: "Learn or Teach",
      desc: "Lessons, games, courses, PDF materials, homework and feedback are organized in one clean flow.",
    },
    {
      n: "03",
      icon: BarChart3,
      color: colors.orange,
      title: "Track Progress",
      desc: "Real-time dashboards show grades, skills, streaks, submissions, and learning gaps without extra work.",
    },
  ];

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    gsap.set(".step-card", { willChange: "transform, opacity" });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".step-card",
        { y: 46, opacity: 0, rotateX: -8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
          onComplete: () =>
            gsap.set(".step-card", { clearProps: "willChange" }),
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div ref={headRef} className="mx-auto mb-14 max-w-2xl text-center">
        <SectionBadge tone="green">How it works</SectionBadge>
        <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
          Launch learning in <GradientText>3 steps</GradientText>
        </h2>
      </div>

      <div ref={gridRef} className="grid gap-4 md:grid-cols-3">
        {steps.map(({ n, icon: Icon, color, title, desc }) => (
          <article
            key={n}
            className="step-card group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.035] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]"
          >
            <div className="absolute right-5 top-4 text-6xl font-black text-white/[0.035] transition group-hover:text-white/[0.055]">
              {n}
            </div>
            <div
              className="mb-6 grid h-13 w-13 place-items-center rounded-2xl border border-white/10"
              style={{ color, background: `${color}14` }}
            >
              <Icon size={22} />
            </div>
            <h3 className="text-xl font-black text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/48">{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// ИЗМЕНЕНО: Обновлены цвета ролей согласно скриншоту (Зеленый, Оранжевый, Сине-голубой)
const rolesData = [
  {
    id: "students",
    tab: "Students",
    icon: GraduationCap,
    color: colors.green,
    headline: "Learn English every day",
    tagline: "Games, stories, streaks",
    desc: "Students get a focused mobile experience with daily goals, AI tasks, vocabulary cards, and competitive leaderboards.",
    features: [
      [BookOpen, "Daily AI-powered English lessons A1–C1"],
      [Gamepad2, "Spelling games, quizzes, word matching"],
      [Volume2, "Pronunciation and listening practice"],
      [Trophy, "Leaderboard, XP, streaks and rewards"],
    ],
    stats: [
      ["Listening", "86%"],
      ["Reading", "74%"],
      ["Spelling", "91%"],
      ["Rank", "#3"],
    ],
  },
  {
    id: "teachers",
    tab: "Teachers",
    icon: BookMarked,
    color: colors.orange,
    headline: "Teach smarter, track faster",
    tagline: "Create, assign, analyse",
    desc: "Teachers can create courses, upload materials, assign homework and instantly see who needs help.",
    features: [
      [Layers3, "Create courses with PDF and video materials"],
      [BarChart3, "Per-student skill analytics"],
      [Calendar, "Lesson scheduler and homework planner"],
      [MessageSquare, "Chat with students and parents"],
    ],
    stats: [
      ["Students", "28"],
      ["Avg Score", "82%"],
      ["Attendance", "94%"],
      ["Submitted", "26/28"],
    ],
  },
  {
    id: "parents",
    tab: "Parents",
    icon: Heart,
    color: colors.blue,
    headline: "Stay close to progress",
    tagline: "Real-time visibility",
    desc: "Parents can follow grades, homework, teacher feedback, and alerts without asking the child every day.",
    features: [
      [Eye, "Live grades across all English skills"],
      [Bell, "Alerts for missed homework or low scores"],
      [MessageSquare, "Direct chat with class teacher"],
      [ShieldCheck, "Safe, parent-friendly progress reports"],
    ],
    stats: [
      ["GPA", "3.8"],
      ["Streak", "12d"],
      ["Homework", "92%"],
      ["XP", "780"],
    ],
  },
];

function UserRoles() {
  const [active, setActive] = useState(0);
  const headRef = useRef(null);
  const panelRef = useRef(null);
  useGsapFade(headRef);

  const role = rolesData[active];
  const RoleIcon = role.icon;

  useEffect(() => {
    if (!panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".role-anim",
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.04,
          ease: "power2.out",
        },
      );
    }, panelRef);
    return () => ctx.revert();
  }, [active]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div ref={headRef} className="mx-auto mb-12 max-w-2xl text-center">
        <SectionBadge tone="blue">One platform · Three roles</SectionBadge>
        <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
          Built for <GradientText>every role</GradientText>
        </h2>
        <p className="mt-4 text-base leading-7 text-white/46 sm:text-lg">
          Separate UX for each user type, one ecosystem for the whole school.
        </p>
      </div>

      <div className="mb-9 flex justify-center overflow-x-auto pb-2">
        <div className="inline-flex min-w-max gap-1 rounded-[22px] border border-white/10 bg-white/[0.045] p-1.5 backdrop-blur-xl">
          {rolesData.map((item, index) => {
            const Icon = item.icon;
            const isActive = active === index;
            return (
              <button
                key={item.id}
                onClick={() => setActive(index)}
                className={cx(
                  "flex min-h-11 items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-black transition duration-300 sm:px-6",
                  isActive
                    ? "text-[#1d2d3d] shadow-[0_14px_36px_rgba(0,0,0,0.15)]"
                    : "text-white/43 hover:bg-white/[0.055] hover:text-white",
                )}
                style={
                  isActive
                    ? {
                        background: `linear-gradient(135deg,${item.color}d9,${item.color}55)`,
                      }
                    : {}
                }
              >
                <Icon size={16} />
                {item.tab}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={panelRef} className="grid gap-5 lg:grid-cols-[1fr_0.92fr]">
        <article
          className="relative overflow-hidden rounded-[34px] border p-7 shadow-[0_30px_90px_rgba(0,0,0,0.26)] backdrop-blur-xl sm:p-9"
          style={{
            borderColor: `${role.color}33`,
            background: `linear-gradient(135deg,${role.color}12,rgba(255,255,255,0.025))`,
          }}
        >
          <div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl"
            style={{ background: `${role.color}18` }}
          />
          <div
            className="role-anim relative grid h-14 w-14 place-items-center rounded-2xl border border-white/10"
            style={{ color: role.color, background: `${role.color}17` }}
          >
            <RoleIcon size={25} />
          </div>
          <p className="role-anim mt-7 text-xs font-black uppercase tracking-[0.24em] text-white/34">
            {role.tagline}
          </p>
          <h3 className="role-anim mt-2 text-3xl font-black tracking-[-0.035em] text-white sm:text-4xl">
            {role.headline}
          </h3>
          <p className="role-anim mt-4 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
            {role.desc}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {role.features.map(([Icon, text]) => (
              <div
                key={text}
                className="role-anim flex gap-3 rounded-2xl border border-white/8 bg-white/[0.035] p-4"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                  style={{ color: role.color, background: `${role.color}15` }}
                >
                  <Icon size={17} />
                </span>
                <p className="pt-1 text-sm font-semibold leading-6 text-white/62">
                  {text}
                </p>
              </div>
            ))}
          </div>

          <PrimaryButton className="role-anim mt-8" icon>
            Explore {role.tab}
          </PrimaryButton>
        </article>

        <article className="rounded-[34px] border border-white/10 bg-white/[0.035] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:p-6">
          <div className="role-anim rounded-[28px] border border-white/10 bg-[#0c1a29]/76 p-5">
            <div className="mb-5 flex items-center gap-3">
              <span
                className="grid h-11 w-11 place-items-center rounded-2xl"
                style={{ color: role.color, background: `${role.color}18` }}
              >
                <RoleIcon size={19} />
              </span>
              <div>
                <p className="text-sm font-black text-white">
                  {role.tab} Dashboard
                </p>
                <p className="text-xs font-semibold text-white/34">
                  Live preview
                </p>
              </div>
              <span className="ml-auto inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-black text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />{" "}
                Live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {role.stats.map(([label, value]) => (
                <div
                  key={label}
                  className="role-anim rounded-3xl border p-5 text-center"
                  style={{
                    borderColor: `${role.color}24`,
                    background: `${role.color}0E`,
                  }}
                >
                  <p
                    className="text-3xl font-black"
                    style={{ color: role.color }}
                  >
                    {value}
                  </p>
                  <p className="mt-1 text-xs font-bold text-white/38">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2">
              <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/25">
                Recent activity
              </p>
              {[
                "Lesson completed",
                "New homework assigned",
                "Feedback delivered",
                "Progress report updated",
              ].map((item) => (
                <div
                  key={item}
                  className="role-anim flex items-center gap-3 rounded-2xl border border-white/7 bg-white/[0.03] px-4 py-3"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: role.color }}
                  />
                  <span className="text-sm font-semibold text-white/52">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function LearningFeatures() {
  const headRef = useRef(null);
  const gridRef = useRef(null);
  useGsapFade(headRef);

  const features = [
    {
      icon: Gamepad2,
      color: colors.green,
      title: "Word Games",
      desc: "Spelling challenges, word matching, fill-in-the-blank and timed quizzes make vocabulary stick.",
      wide: true,
    },
    {
      icon: Volume2,
      color: colors.blue,
      title: "Pronunciation",
      desc: "Listen, repeat, and practice with clean audio flows built for daily speaking confidence.",
    },
    {
      icon: FileText,
      color: colors.orange,
      title: "Story Library",
      desc: "Levelled stories with comprehension questions and highlighted vocabulary.",
    },
    {
      icon: CreditCard,
      color: colors.yellow,
      title: "Flashcards",
      desc: "Spaced-repetition cards help students review the right words at the right time.",
    },
    {
      icon: PenTool,
      color: colors.rose,
      title: "Writing Tasks",
      desc: "Guided writing exercises with model answers and teacher feedback.",
    },
    {
      icon: Headphones,
      color: colors.blue,
      title: "Listening Tests",
      desc: "Real-world audio clips for conversations, lectures, and exams.",
    },
    {
      icon: Trophy,
      color: colors.yellow,
      title: "Leaderboard",
      desc: "Weekly rankings, XP, badges, and streak-based motivation.",
    },
  ];

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    gsap.set(".feature-card", { willChange: "transform, opacity" });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".feature-card",
        { y: 42, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.62,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
          onComplete: () =>
            gsap.set(".feature-card", { clearProps: "willChange" }),
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div ref={headRef} className="mx-auto mb-14 max-w-2xl text-center">
        <SectionBadge tone="orange">Learning features</SectionBadge>
        <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
          Everything to master <GradientText>English</GradientText>
        </h2>
        <p className="mt-4 text-base leading-7 text-white/46 sm:text-lg">
          A polished bento system with tools students actually want to open
          every day.
        </p>
      </div>

      <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, color, title, desc, wide }) => (
          <article
            key={title}
            className={cx(
              "feature-card group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.035] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]",
              wide && "sm:col-span-2 lg:col-span-2",
            )}
          >
            <div
              className="absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-3xl transition duration-300 group-hover:opacity-100"
              style={{ background: `${color}1f` }}
            />
            <div
              className="relative grid h-12 w-12 place-items-center rounded-2xl border border-white/10"
              style={{ color, background: `${color}15` }}
            >
              <Icon size={21} />
            </div>
            <h3 className="relative mt-5 text-lg font-black text-white">
              {title}
            </h3>
            <p className="relative mt-2 text-sm leading-7 text-white/48">
              {desc}
            </p>
            {wide && (
              <div className="relative mt-5 flex flex-wrap gap-2">
                {["Spelling", "Word Match", "Timed Quiz", "Drag & Drop"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border px-3 py-1.5 text-xs font-black"
                      style={{
                        color,
                        borderColor: `${color}26`,
                        background: `${color}10`,
                      }}
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function CountUp({ target, suffix = "", decimal = false, active, color }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const obj = { n: 0 };
    const tween = gsap.to(obj, {
      n: target,
      duration: 1.8,
      ease: "power3.out",
      onUpdate: () =>
        setValue(decimal ? Number(obj.n.toFixed(1)) : Math.floor(obj.n)),
    });
    return () => tween.kill();
  }, [active, decimal, target]);

  return (
    <span
      className="text-5xl font-black tabular-nums tracking-[-0.05em] sm:text-6xl"
      style={{ color }}
    >
      {decimal ? value.toFixed(1) : value.toLocaleString()}
      {suffix}
    </span>
  );
}

function Stats() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  const stats = [
    {
      icon: Users,
      value: 10000,
      suffix: "+",
      label: "Active Learners",
      sub: "Students, teachers & parents",
      color: colors.green,
    },
    {
      icon: BookOpen,
      value: 500,
      suffix: "+",
      label: "Partner Schools",
      sub: "Across Uzbekistan",
      color: colors.blue,
    },
    {
      icon: Star,
      value: 4.9,
      label: "App Rating",
      sub: "2 400+ reviews",
      color: colors.yellow,
      decimal: true,
    },
    {
      icon: Flame,
      value: 50000,
      suffix: "+",
      label: "Lessons Done",
      sub: "This month alone",
      color: colors.rose,
    },
  ];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(".stat-card", { willChange: "transform, opacity" });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stat-card",
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
            onEnter: () => setActive(true),
          },
          onComplete: () =>
            gsap.set(".stat-card", { clearProps: "willChange" }),
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div ref={ref} className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <SectionBadge tone="green">By the numbers</SectionBadge>
          <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Trusted by <GradientText>thousands</GradientText>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(
            ({ icon: Icon, value, suffix, label, sub, color, decimal }) => (
              <article
                key={label}
                className="stat-card rounded-[30px] border border-white/10 bg-white/[0.035] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]"
              >
                <div
                  className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-white/10"
                  style={{ color, background: `${color}14` }}
                >
                  <Icon size={21} />
                </div>
                <CountUp
                  target={value}
                  suffix={suffix}
                  decimal={decimal}
                  active={active}
                  color={color}
                />
                <p className="mt-4 text-base font-black text-white">{label}</p>
                <p className="mt-1 text-xs font-semibold text-white/34">
                  {sub}
                </p>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const ref = useRef(null);
  useGsapFade(ref);

  const reviews = [
    {
      av: "AK",
      name: "Aziz Karimov",
      role: "Student · Grade 10",
      tag: "Student",
      color: colors.green,
      text: "The spelling game made English feel like a challenge, not homework. My score improved in two weeks.",
    },
    {
      av: "MY",
      name: "Malika Yusupova",
      role: "English Teacher",
      tag: "Teacher",
      color: colors.orange,
      text: "I upload materials, assign tasks and see who needs support. The dashboard saves hours every week.",
    },
    {
      av: "SM",
      name: "Sardor Mirzayev",
      role: "Parent",
      tag: "Parent",
      color: colors.blue,
      text: "Now I can see homework and progress without waiting for parent meetings. Very practical.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div ref={ref}>
        <div className="mb-14 text-center">
          <SectionBadge tone="blue">Testimonials</SectionBadge>
          <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Loved by <GradientText>students & schools</GradientText>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((item) => (
            <article
              key={item.name}
              className="rounded-[30px] border border-white/10 bg-white/[0.035] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      size={13}
                      className="text-[#F7DC94]"
                      fill="currentColor"
                    />
                  ))}
                </div>
                <span
                  className="rounded-full border px-2.5 py-1 text-[10px] font-black"
                  style={{
                    color: item.color,
                    borderColor: `${item.color}28`,
                    background: `${item.color}12`,
                  }}
                >
                  {item.tag}
                </span>
              </div>
              <p className="text-sm leading-7 text-white/58">“{item.text}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                <span
                  className="grid h-11 w-11 place-items-center rounded-2xl text-xs font-black text-white"
                  style={{
                    background: `linear-gradient(135deg,${item.color},${item.color}77)`,
                  }}
                >
                  {item.av}
                </span>
                <div>
                  <p className="text-sm font-black text-white">{item.name}</p>
                  <p className="text-xs font-semibold text-white/34">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const ref = useRef(null);
  useGsapFade(ref);

  const plans = [
    {
      name: "Starter",
      sub: "Individuals & small groups",
      price: "Free",
      period: "forever",
      color: colors.blue,
      cta: "Start Free",
      features: [
        "Up to 30 students",
        "1 teacher account",
        "Basic homework tracking",
        "Game access",
      ],
    },
    {
      name: "School",
      sub: "Growing schools",
      price: "$29",
      period: "/month",
      color: colors.green,
      cta: "Start Trial",
      popular: true,
      features: [
        "Unlimited students",
        "Up to 50 teachers",
        "Full analytics",
        "Push notifications",
        "PDF library",
      ],
    },
    {
      name: "District",
      sub: "Multi-campus",
      price: "$99",
      period: "/month",
      color: colors.orange,
      cta: "Contact Sales",
      features: [
        "Everything in School",
        "Multiple campuses",
        "Admin dashboard",
        "API access",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div ref={ref}>
        <div className="mb-14 text-center">
          <SectionBadge tone="green">Pricing</SectionBadge>
          <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Simple, <GradientText>transparent</GradientText> pricing
          </h2>
          <p className="mt-4 text-base text-white/46 sm:text-lg">
            Start free. Scale when your school grows.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:items-center">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cx(
                "relative rounded-[34px] border p-7 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur-xl transition duration-300 hover:-translate-y-1",
                plan.popular ? "md:scale-[1.035]" : "",
              )}
              style={{
                borderColor: plan.popular
                  ? `${plan.color}44`
                  : "rgba(255,255,255,0.1)",
                background: plan.popular
                  ? `linear-gradient(180deg,${plan.color}13,rgba(255,255,255,0.025))`
                  : "rgba(255,255,255,0.035)",
              }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#9BDDC1] to-[#A9CCE3] px-4 py-1.5 text-xs font-black text-[#1d2d3d] shadow-[0_14px_34px_rgba(155,221,193,0.15)]">
                    <Zap size={12} fill="currentColor" /> Most popular
                  </span>
                </div>
              )}
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/30">
                {plan.sub}
              </p>
              <h3 className="mt-2 text-xl font-black text-white">
                {plan.name}
              </h3>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-[-0.05em] text-white">
                  {plan.price}
                </span>
                <span className="text-sm font-bold text-white/35">
                  {plan.period}
                </span>
              </div>
              <div className="my-6 h-px bg-white/8" />
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm font-semibold text-white/58"
                  >
                    <Check size={16} style={{ color: plan.color }} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={cx(
                  "mt-8 flex min-h-12 w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-black transition duration-300",
                  plan.popular
                    ? "bg-gradient-to-r from-[#9BDDC1] to-[#A9CCE3] text-[#1d2d3d] shadow-[0_18px_50px_rgba(155,221,193,0.15)] hover:-translate-y-0.5"
                    : "border border-white/10 bg-white/[0.035] text-white/64 hover:border-white/18 hover:bg-white/[0.07] hover:text-white",
                )}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const ref = useRef(null);
  useGsapFade(ref, { y: 55 });

  return (
    <section className="mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-[38px] border border-[#9BDDC1]/24 bg-gradient-to-br from-[#0a141d] via-[#101f2d] to-[#0e1b26] px-6 py-14 text-center shadow-[0_35px_110px_rgba(0,0,0,0.34)] sm:px-12 sm:py-20"
      >
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#9BDDC1]/10 blur-3xl" />
        <div className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#A9CCE3]/10 blur-3xl" />
        <div className="relative">
          <SectionBadge tone="green">Join 10 000+ learners</SectionBadge>
          <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.05em] text-white sm:text-6xl">
            Start your English <br />
            <GradientText>journey today</GradientText>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/52 sm:text-lg">
            Sign up in less than a minute. Your first lesson, first game, and
            first progress report are waiting.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryButton className="w-full sm:w-auto">
              Start for Free
            </PrimaryButton>
            <SecondaryButton className="w-full sm:w-auto">
              Book a Demo
            </SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const nav = {
    Product: ["Features", "Pricing", "Roadmap", "Changelog"],
    Roles: ["Students", "Teachers", "Parents", "Schools"],
    Company: ["About", "Blog", "Careers", "Press"],
    Legal: ["Privacy", "Terms", "Security", "Cookies"],
  };

  return (
    <footer className="border-t border-white/8 px-4 pb-10 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Englifie logo"
                className="h-10 w-10 rounded-2xl object-contain"
              />
              <span className="text-lg font-black text-white">
                Englif<GradientText>ie</GradientText>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/38">
              The modern English learning platform for students, teachers,
              parents and schools.
            </p>
            <div className="mt-5 flex gap-2">
              {[Globe, MessageCircle, Send, Code2].map((Icon, i) => (
                <button
                  key={i}
                  className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.035] text-white/42 transition hover:bg-white/[0.07] hover:text-white"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
            <div className="mt-5 space-y-2 text-xs font-semibold text-white/28">
              <p className="flex items-center gap-2">
                <MapPin size={13} /> Tashkent, Uzbekistan
              </p>
              <p className="flex items-center gap-2">
                <Mail size={13} /> englifie@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <Mail size={13} /> englifiecareer@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <Send size={13} /> @oybekfattakhov07
              </p>
            </div>
          </div>

          {Object.entries(nav).map(([title, items]) => (
            <div key={title}>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-white/28">
                {title}
              </p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm font-semibold text-white/43 transition hover:text-white"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/8 pt-8 text-xs font-semibold text-white/28 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Englifie. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.8)]" />{" "}
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}

function AppStyles() {
  return (
    <style>{`
      html { scroll-behavior: smooth; }
      body { margin: 0; background: #0a141d; }
      * { box-sizing: border-box; }
      ::selection { background: rgba(155,221,193,.26); color: white; }
      @keyframes marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      .animate-marquee {
        animation: marquee 26s linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .animate-marquee { animation: none; }
      }
    `}</style>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0a141d] text-white antialiased">
      <AppStyles />
      <Navbar />
      <main>
        <Hero />
        <MarqueeBar />
        <HowItWorks />
        <UserRoles />
        <LearningFeatures />
        <Stats />
        <Testimonials />

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
