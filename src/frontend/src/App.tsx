import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe,
  Heart,
  Instagram,
  Mail,
  Menu,
  Palette,
  Rocket,
  Shield,
  Smartphone,
  Star,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

type Page = "home" | "about" | "contact";

// ─── Preloader ───────────────────────────────────────────────────────────────
function Preloader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-[9999] preloader-bg"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.7 }}
    >
      <div className="text-center">
        <motion.div
          className="logo-pulse text-4xl font-bold mb-3 tracking-tight"
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.97, 1.03, 0.97] }}
          transition={{
            duration: 1.8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          PamonaWeb
        </motion.div>
        <p className="text-sm preloader-sub mb-6">
          Professional Website Design Agency
        </p>
        <div className="flex gap-2 justify-center">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full preloader-dot"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -8, 0] }}
              transition={{
                duration: 1.2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.18,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navigate = (p: Page) => {
    setPage(p);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "About & Services", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  const accentColor =
    page === "home" ? "#9b5cff" : page === "about" ? "#00d4aa" : "#f5a623";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(8,8,13,0.95)" : "rgba(8,8,13,0.7)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-2 bg-transparent border-0 cursor-pointer"
          onClick={() => navigate("home")}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg, #9b5cff, #6a00ff)" }}
          >
            PW
          </div>
          <span
            className="font-bold text-lg"
            style={{ color: accentColor, transition: "color 0.4s" }}
          >
            PamonaWeb
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.page}
              data-ocid={`nav.${item.page}.link`}
              className="nav-link bg-transparent border-0 cursor-pointer"
              style={{
                color: page === item.page ? "#fff" : "#b7b9c9",
              }}
              onClick={() => navigate(item.page)}
            >
              {item.label}
              {page === item.page && (
                <motion.div
                  layoutId="nav-indicator"
                  className="nav-active-line"
                  style={{ background: accentColor }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            data-ocid="nav.start_project.button"
            className="hidden md:block px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #8a4dff, #6a00ff)" }}
            onClick={() => navigate("contact")}
          >
            Start Project
          </button>
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "rgba(8,8,13,0.98)",
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  type="button"
                  key={item.page}
                  className="text-left bg-transparent border-0 cursor-pointer py-2 text-base font-medium"
                  style={{
                    color: page === item.page ? accentColor : "#b7b9c9",
                  }}
                  onClick={() => navigate(item.page)}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                className="mt-2 px-5 py-3 rounded-full text-sm font-semibold text-white w-full"
                style={{
                  background: "linear-gradient(135deg, #8a4dff, #6a00ff)",
                }}
                onClick={() => navigate("contact")}
              >
                Start Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal(dep?: unknown) {
  const depRef = useRef(dep);
  depRef.current = dep;
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add("visible");
        }
      },
      { threshold: 0.08 },
    );
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  });
}

// ─── useCountUp Hook ──────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

// ─── PAGE 1: HOME ─────────────────────────────────────────────────────────────
const floatingShapes = [
  {
    id: "fs1",
    top: "12%",
    left: "6%",
    size: 44,
    cls: "float-shape-1",
    shape: "diamond",
  },
  {
    id: "fs2",
    top: "72%",
    left: "4%",
    size: 28,
    cls: "float-shape-2",
    shape: "square",
  },
  {
    id: "fs3",
    top: "18%",
    right: "7%",
    size: 36,
    cls: "float-shape-3",
    shape: "circle",
  },
  {
    id: "fs4",
    top: "68%",
    right: "6%",
    size: 22,
    cls: "float-shape-4",
    shape: "diamond",
  },
  {
    id: "fs5",
    top: "42%",
    left: "2%",
    size: 18,
    cls: "float-shape-2",
    shape: "circle",
  },
  {
    id: "fs6",
    top: "38%",
    right: "3%",
    size: 32,
    cls: "float-shape-1",
    shape: "square",
  },
  {
    id: "fs7",
    top: "55%",
    left: "14%",
    size: 14,
    cls: "float-shape-3",
    shape: "diamond",
  },
  {
    id: "fs8",
    top: "28%",
    right: "18%",
    size: 16,
    cls: "float-shape-4",
    shape: "circle",
  },
] as const;

function StatBadge({ value, label }: { value: number; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div className="stat-badge text-center px-6 py-4">
      <div className="flex items-end justify-center gap-0.5">
        <span
          ref={ref}
          className="text-3xl font-bold"
          style={{ color: "#9b5cff" }}
        >
          {count}
        </span>
        <span className="text-3xl font-bold" style={{ color: "#9b5cff" }}>
          +
        </span>
      </div>
      <div className="text-xs mt-1" style={{ color: "#b7b9c9" }}>
        {label}
      </div>
    </div>
  );
}

function HomePage({ setPage }: { setPage: (p: Page) => void }) {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "CEO, BrightSpace Studios",
      text: "PamonaWeb delivered our website in record time without compromising on quality. Their punctuality is unmatched — every deadline was met to the day.",
      stars: 5,
    },
    {
      name: "James Okafor",
      role: "Founder, VoltBrand Agency",
      text: "The design quality they delivered was beyond our expectations. Clean, modern, and professional. Highly recommend for any serious business.",
      stars: 5,
    },
    {
      name: "Priya Anand",
      role: "Marketing Director, NexaFlow",
      text: "What I love most is their transparency. They communicated at every stage and the final product was exactly what we envisioned. Outstanding work!",
      stars: 5,
    },
  ];

  return (
    <div className="page-home">
      {/* Hero */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: "100vh" }}
      >
        {/* Animated grid */}
        <div className="hero-grid-bg absolute inset-0 pointer-events-none" />
        {/* Glow orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        {/* Floating shapes */}
        {floatingShapes.map((s) => (
          <div
            key={s.id}
            className={`absolute ${s.cls} pointer-events-none`}
            style={{
              top: s.top,
              left: "left" in s ? s.left : undefined,
              right: "right" in s ? s.right : undefined,
              width: s.size,
              height: s.size,
              background: "rgba(155,92,255,0.10)",
              border: "1px solid rgba(155,92,255,0.22)",
              borderRadius:
                s.shape === "circle"
                  ? "50%"
                  : s.shape === "diamond"
                    ? "4px"
                    : "6px",
              transform: s.shape === "diamond" ? "rotate(45deg)" : undefined,
            }}
          />
        ))}

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-xs font-semibold tracking-widest uppercase"
            style={{
              background: "rgba(155,92,255,0.12)",
              border: "1px solid rgba(155,92,255,0.25)",
              color: "#9b5cff",
            }}
          >
            <Zap size={12} /> Professional Website Design Agency
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="font-bold leading-tight mb-6"
            style={{
              fontSize: "clamp(2.4rem, 6.5vw, 4.2rem)",
              color: "#f3f4ff",
              letterSpacing: "-0.02em",
            }}
          >
            We Build{" "}
            <span className="gradient-text-purple">Stunning Websites</span>
            <br />
            That <span className="gradient-text-purple">Convert</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#b7b9c9", fontWeight: 300 }}
          >
            Professional website design agency delivering exceptional digital
            experiences. Modern designs, on-time delivery, 100% client
            satisfaction.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <button
              type="button"
              data-ocid="hero.get_started.primary_button"
              className="btn-primary-purple"
              onClick={() => {
                setPage("contact");
                window.scrollTo({ top: 0 });
              }}
            >
              Get Started <ArrowRight size={16} />
            </button>
            <button
              type="button"
              data-ocid="hero.services.secondary_button"
              className="btn-outline-purple"
              onClick={() => {
                setPage("about");
                window.scrollTo({ top: 0 });
              }}
            >
              Our Services
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section
        className="py-16 px-6"
        style={{
          background: "#0e0e16",
          borderTop: "1px solid rgba(155,92,255,0.12)",
          borderBottom: "1px solid rgba(155,92,255,0.12)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: 1, label: "Year Agency Experience" },
              { value: 50, label: "Projects Delivered" },
              { value: 100, label: "% On-Time Delivery" },
              { value: 100, label: "% Client Satisfaction" },
            ].map((s) => (
              <StatBadge key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-28 px-6" style={{ background: "#08080d" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-16">
            <span className="section-badge-purple">What We Do Best</span>
            <h2 className="section-title" style={{ color: "#f3f4ff" }}>
              Expert Services for
              <br />
              Digital Success
            </h2>
          </div>
          <div className="reveal grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Globe size={28} />,
                title: "Website Design & Dev",
                desc: "Custom, responsive websites built for performance and conversion. SEO-ready and blazing fast.",
                link: true,
              },
              {
                icon: <Palette size={28} />,
                title: "Logo & Brand Identity",
                desc: "Memorable visual identities — logos, brand guidelines, and complete design systems.",
                link: false,
              },
              {
                icon: <Smartphone size={28} />,
                title: "Mobile App Development",
                desc: "Cross-platform mobile apps with smooth UX, API integrations, and ongoing support.",
                link: false,
              },
            ].map((svc, i) => (
              <motion.div
                key={svc.title}
                data-ocid={`services.card.${i + 1}`}
                className="service-card-purple"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="service-icon-purple">{svc.icon}</div>
                <h3
                  className="text-lg font-semibold mb-3"
                  style={{ color: "#f3f4ff" }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "#b7b9c9", fontWeight: 300 }}
                >
                  {svc.desc}
                </p>
                {svc.link && (
                  <button
                    type="button"
                    className="text-sm font-semibold inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer p-0 hover:gap-2 transition-all"
                    style={{ color: "#9b5cff" }}
                    onClick={() => {
                      setPage("about");
                      window.scrollTo({ top: 0 });
                    }}
                  >
                    Learn More <ChevronRight size={14} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 px-6" style={{ background: "#0d0d16" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-16">
            <span className="section-badge-purple">Client Feedback</span>
            <h2 className="section-title" style={{ color: "#f3f4ff" }}>
              What Our Clients Say
            </h2>
            <p className="text-sm mt-3" style={{ color: "#b7b9c9" }}>
              Real words from real clients who trusted us with their vision
            </p>
          </div>
          <div className="reveal grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                data-ocid={`testimonials.item.${i + 1}`}
                className="testimonial-card"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }, (_, si) => (
                    <Star
                      key={String(si)}
                      size={14}
                      fill="#9b5cff"
                      style={{ color: "#9b5cff" }}
                    />
                  ))}
                </div>
                <p
                  className="text-sm leading-relaxed mb-6 italic"
                  style={{ color: "#c0c2d8", fontWeight: 300 }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                    style={{
                      background: "linear-gradient(135deg, #9b5cff, #6a00ff)",
                    }}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "#f3f4ff" }}
                    >
                      {t.name}
                    </div>
                    <div className="text-xs" style={{ color: "#6b6d80" }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0e0820 0%, #1a0a40 50%, #0e0820 100%)",
        }}
      >
        <div className="cta-orb" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2
              className="font-bold mb-4"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                color: "#f3f4ff",
              }}
            >
              Ready to Start Your Project?
            </h2>
            <p className="mb-8 text-base" style={{ color: "#b7b9c9" }}>
              We're punctual, professional, and passionate. Let's build
              something amazing together.
            </p>
            <button
              type="button"
              data-ocid="cta.contact.primary_button"
              className="btn-primary-purple"
              onClick={() => {
                setPage("contact");
                window.scrollTo({ top: 0 });
              }}
            >
              Contact Us Today <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// ─── PAGE 2: ABOUT & SERVICES ─────────────────────────────────────────────────
function AboutPage({ setPage }: { setPage: (p: Page) => void }) {
  const values = [
    {
      icon: <Clock size={24} />,
      title: "Punctual Always",
      desc: "We respect your time. Every project is delivered on schedule, no exceptions. Deadlines are sacred.",
    },
    {
      icon: <Shield size={24} />,
      title: "Premium Quality",
      desc: "Every pixel crafted with care. We never compromise on design standards or code quality.",
    },
    {
      icon: <Heart size={24} />,
      title: "Client-First",
      desc: "Your vision is our mission. We listen, plan, and execute with full transparency at every step.",
    },
    {
      icon: <Rocket size={24} />,
      title: "Modern Approach",
      desc: "Latest technologies and design trends. We keep you ahead of the competition with cutting-edge solutions.",
    },
  ];

  const services = [
    {
      icon: <Globe size={32} />,
      title: "Website Design & Development",
      desc: "We craft visually stunning, high-performing websites built for conversion and user engagement.",
      features: [
        "Custom UI/UX design",
        "Responsive for all devices",
        "SEO-optimized structure",
        "Fast loading speed",
      ],
    },
    {
      icon: <Palette size={32} />,
      title: "Logo & Brand Identity",
      desc: "Your brand is your first impression. We create identities that tell your story and resonate with your audience.",
      features: [
        "Logo design & variations",
        "Brand guidelines document",
        "Color & typography system",
        "Social media assets",
      ],
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile App Development",
      desc: "From idea to App Store — we build smooth, intuitive mobile experiences users love.",
      features: [
        "iOS & Android apps",
        "Smooth UX/UI design",
        "API integration & backend",
        "Ongoing support & updates",
      ],
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Discovery",
      desc: "We learn your goals, audience, and vision through a deep-dive consultation.",
    },
    {
      num: "02",
      title: "Design",
      desc: "We create wireframes and high-fidelity mockups aligned with your brand.",
    },
    {
      num: "03",
      title: "Development",
      desc: "Your design comes to life with clean, scalable, and tested code.",
    },
    {
      num: "04",
      title: "Delivery",
      desc: "We launch, test, and hand over with full documentation and support.",
    },
  ];

  return (
    <div className="page-about">
      {/* About Hero */}
      <section
        className="relative pt-36 pb-24 px-6 overflow-hidden"
        style={{ background: "#070d12" }}
      >
        <div className="about-orb-1 absolute" />
        <div className="about-orb-2 absolute" />
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-badge-teal">Who We Are</span>
              <h1
                className="font-bold leading-tight mt-4 mb-6"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.2rem)",
                  color: "#e8f8f5",
                  letterSpacing: "-0.02em",
                }}
              >
                A Professional Website Design Agency That{" "}
                <span className="gradient-text-teal">Delivers</span>
              </h1>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: "#9db5b0", fontWeight: 300 }}
              >
                PamonaWeb is a dedicated website design agency with{" "}
                <strong style={{ color: "#00d4aa" }}>
                  1 year of hands-on experience
                </strong>{" "}
                in the freelance agency field. We build modern, high-performing
                websites, brands, and digital products for ambitious businesses.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "#9db5b0", fontWeight: 300 }}
              >
                From startups to established brands — we partner with clients
                who demand excellence, precision, and results. Every project we
                take is a commitment we keep.
              </p>
              <div className="flex gap-4 mt-8">
                <button
                  type="button"
                  data-ocid="about.start_project.primary_button"
                  className="btn-primary-teal"
                  onClick={() => {
                    setPage("contact");
                    window.scrollTo({ top: 0 });
                  }}
                >
                  Start a Project <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="about-graphic">
                <div className="about-ring about-ring-1" />
                <div className="about-ring about-ring-2" />
                <div className="about-ring about-ring-3" />
                <div className="about-center">
                  <Globe size={40} style={{ color: "#00d4aa" }} />
                  <span
                    className="text-xs font-semibold mt-2"
                    style={{ color: "#00d4aa" }}
                  >
                    PamonaWeb
                  </span>
                </div>
                {/* Orbiting dots */}
                <div className="orbit-dot orbit-dot-1" />
                <div className="orbit-dot orbit-dot-2" />
                <div className="orbit-dot orbit-dot-3" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6" style={{ background: "#060c10" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-14">
            <span className="section-badge-teal">Our Values</span>
            <h2 className="section-title" style={{ color: "#e8f8f5" }}>
              What Drives Us
            </h2>
          </div>
          <div className="reveal grid sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                data-ocid={`values.card.${i + 1}`}
                className="value-card-teal"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="value-icon-teal">{v.icon}</div>
                <h3
                  className="text-base font-semibold mb-2"
                  style={{ color: "#e8f8f5" }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#9db5b0", fontWeight: 300 }}
                >
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24 px-6" style={{ background: "#070d12" }}>
        <div className="max-w-5xl mx-auto">
          <div className="reveal text-center mb-14">
            <span className="section-badge-teal">Our Services</span>
            <h2 className="section-title" style={{ color: "#e8f8f5" }}>
              Everything You Need
            </h2>
          </div>
          <div className="reveal flex flex-col gap-6">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                data-ocid={`services.detail.${i + 1}`}
                className="service-detail-card"
                style={{
                  background:
                    i % 2 === 0
                      ? "rgba(0,212,170,0.04)"
                      : "rgba(255,255,255,0.025)",
                }}
              >
                <div className="service-detail-icon">{svc.icon}</div>
                <div className="flex-1">
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{ color: "#e8f8f5" }}
                  >
                    {svc.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "#9db5b0", fontWeight: 300 }}
                  >
                    {svc.desc}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {svc.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm"
                        style={{ color: "#9db5b0" }}
                      >
                        <CheckCircle2
                          size={14}
                          style={{ color: "#00d4aa", flexShrink: 0 }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6" style={{ background: "#060c10" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-14">
            <span className="section-badge-teal">Our Process</span>
            <h2 className="section-title" style={{ color: "#e8f8f5" }}>
              How We Work
            </h2>
          </div>
          <div className="reveal grid sm:grid-cols-2 md:grid-cols-4 gap-6 relative">
            <div className="process-connector hidden md:block" />
            {steps.map((step, i) => (
              <div
                key={step.num}
                data-ocid={`process.step.${i + 1}`}
                className="process-step"
              >
                <div className="process-num-teal">{step.num}</div>
                <h3
                  className="text-base font-semibold mb-2"
                  style={{ color: "#e8f8f5" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#9db5b0", fontWeight: 300 }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── PAGE 3: CONTACT ─────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", projectType: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  }, []);

  return (
    <div className="page-contact">
      {/* Contact Hero */}
      <section
        className="relative pt-36 pb-16 px-6 overflow-hidden"
        style={{ background: "#0d0a06" }}
      >
        <div className="contact-shape-1 absolute" />
        <div className="contact-shape-2 absolute" />
        <div className="contact-shape-3 absolute" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge-amber">Let's Talk</span>
            <h1
              className="font-bold mt-4 mb-4"
              style={{
                fontSize: "clamp(2.2rem, 5.5vw, 3.6rem)",
                color: "#fdf6e3",
                letterSpacing: "-0.02em",
              }}
            >
              Let's Work <span className="gradient-text-amber">Together</span>
            </h1>
            <p
              className="text-base leading-relaxed max-w-xl mx-auto"
              style={{ color: "#c9b99a", fontWeight: 300 }}
            >
              We're punctual, professional, and passionate about delivering
              results. Tell us about your project and let's create something
              amazing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 px-6" style={{ background: "#0d0a06" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "#fdf6e3" }}
              >
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  data-ocid="contact.name.input"
                  type="text"
                  placeholder="Your Name"
                  required
                  className="form-input-amber"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                />
                <input
                  data-ocid="contact.email.input"
                  type="email"
                  placeholder="Your Email"
                  required
                  className="form-input-amber"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                />
                <select
                  data-ocid="contact.project_type.select"
                  className="form-input-amber"
                  value={form.projectType}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, projectType: e.target.value }))
                  }
                >
                  <option value="">Select Project Type</option>
                  <option value="website">Website Design & Development</option>
                  <option value="branding">Logo & Brand Identity</option>
                  <option value="app">Mobile App Development</option>
                  <option value="other">Other</option>
                </select>
                <textarea
                  data-ocid="contact.message.textarea"
                  placeholder="Tell us about your project..."
                  required
                  rows={5}
                  className="form-input-amber resize-none"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                />
                <button
                  data-ocid="contact.send.submit_button"
                  type="submit"
                  className="btn-primary-amber w-full justify-center mt-2"
                >
                  {sent ? (
                    <>
                      <CheckCircle2 size={16} /> Message Sent!
                    </>
                  ) : (
                    <>
                      Send Inquiry <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-col gap-6"
            >
              <div className="contact-info-card">
                <div className="contact-icon-amber">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs mb-1" style={{ color: "#8a7055" }}>
                    Email Us
                  </div>
                  <a
                    href="mailto:pamonafreelance@gmail.com"
                    className="text-sm font-medium"
                    style={{ color: "#fdf6e3", textDecoration: "none" }}
                  >
                    pamonafreelance@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-icon-amber">
                  <Instagram size={20} />
                </div>
                <div>
                  <div className="text-xs mb-1" style={{ color: "#8a7055" }}>
                    Instagram
                  </div>
                  <a
                    href="https://instagram.com/pamonaweb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium"
                    style={{ color: "#fdf6e3", textDecoration: "none" }}
                  >
                    @pamonaweb
                  </a>
                </div>
              </div>
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "rgba(245,166,35,0.06)",
                  border: "1px solid rgba(245,166,35,0.15)",
                }}
              >
                <h3
                  className="text-sm font-semibold mb-4"
                  style={{ color: "#fdf6e3" }}
                >
                  Why Choose PamonaWeb?
                </h3>
                <ul className="flex flex-col gap-3">
                  {[
                    "Fast turnaround on all projects",
                    "1+ Year of proven agency experience",
                    "100% on-time delivery, every time",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "#c9b99a" }}
                    >
                      <CheckCircle2
                        size={15}
                        style={{
                          color: "#f5a623",
                          flexShrink: 0,
                          marginTop: "1px",
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Promise Banner */}
      <section
        className="py-20 px-6 relative overflow-hidden"
        style={{ background: "#100d07" }}
      >
        <div className="promise-glow" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{
                background: "rgba(245,166,35,0.15)",
                border: "1px solid rgba(245,166,35,0.3)",
              }}
            >
              <Clock size={32} style={{ color: "#f5a623" }} />
            </div>
            <h2
              className="font-bold mb-4"
              style={{
                fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
                color: "#fdf6e3",
              }}
            >
              We Promise: On-Time, Every Time
            </h2>
            <p
              className="text-base leading-relaxed max-w-xl mx-auto"
              style={{ color: "#c9b99a", fontWeight: 300 }}
            >
              At PamonaWeb, punctuality isn't just a policy — it's our identity.
              Every project is scoped, planned, and delivered on schedule. We
              don't make excuses, we deliver results.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const accentColor =
    page === "home" ? "#9b5cff" : page === "about" ? "#00d4aa" : "#f5a623";
  const bg =
    page === "home" ? "#08080d" : page === "about" ? "#070d12" : "#0d0a06";

  const navItems: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "About & Services", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <footer
      className="py-12 px-6"
      style={{ background: bg, borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white"
              style={{
                background: "linear-gradient(135deg, #9b5cff, #6a00ff)",
              }}
            >
              PW
            </div>
            <span
              className="font-bold text-base"
              style={{ color: accentColor }}
            >
              PamonaWeb
            </span>
          </div>
          <nav className="flex flex-wrap gap-6 justify-center">
            {navItems.map((link) => (
              <button
                type="button"
                key={link.page}
                data-ocid={`footer.${link.page}.link`}
                className="text-xs bg-transparent border-0 cursor-pointer transition-colors hover:text-white"
                style={{ color: "#6b6d80" }}
                onClick={() => {
                  setPage(link.page);
                  window.scrollTo({ top: 0 });
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="flex gap-3">
            <a
              href="mailto:pamonafreelance@gmail.com"
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: accentColor,
              }}
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://instagram.com/pamonaweb"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: accentColor,
              }}
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>
        <div
          className="text-center text-xs pt-6"
          style={{
            color: "#6b6d80",
            borderTop: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          © {year} PamonaWeb. Built with ❤️ using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: accentColor }}
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState<Page>("home");

  useScrollReveal(page);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <div
        style={{ opacity: loading ? 0 : 1, transition: "opacity 0.6s ease" }}
      >
        <Header page={page} setPage={setPage} />
        <AnimatePresence mode="wait">
          <motion.main
            key={page}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          >
            {page === "home" && <HomePage setPage={setPage} />}
            {page === "about" && <AboutPage setPage={setPage} />}
            {page === "contact" && <ContactPage />}
          </motion.main>
        </AnimatePresence>
        <Footer page={page} setPage={setPage} />
      </div>
    </>
  );
}
