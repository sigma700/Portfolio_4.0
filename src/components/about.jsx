/**
 * ═══════════════════════════════════════════════════════════
 *  ABOUT SECTION — FUTURISTIC / PREMIUM
 *  Drop this JSX block directly into your Home component.
 *  All dependencies already in your project:
 *    framer-motion, react-parallax-tilt, react-intersection-observer
 *    react-icons/fa, react-icons/si, react-icons/lu
 * ═══════════════════════════════════════════════════════════
 */

/* ── Paste these styles once inside your global <style> tag ─ */
/*
@keyframes scanline {
  0%   { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}
@keyframes dataFlow {
  0%   { background-position: 0% 0%; }
  100% { background-position: 0% 100%; }
}
@keyframes cornerPulse {
  0%,100% { opacity: 0.4; }
  50%      { opacity: 1; }
}
@keyframes orbitRing {
  from { transform: rotateX(72deg) rotateZ(0deg); }
  to   { transform: rotateX(72deg) rotateZ(360deg); }
}
@keyframes hologram {
  0%,100% { opacity: 1; clip-path: inset(0 0 0 0); }
  92%     { opacity: 1; clip-path: inset(0 0 0 0); }
  93%     { opacity: 0.7; clip-path: inset(3px 0 0 0); }
  94%     { opacity: 1; clip-path: inset(0 0 0 0); }
  97%     { opacity: 0.8; clip-path: inset(0 0 2px 0); }
  98%     { opacity: 1; clip-path: inset(0 0 0 0); }
}
@keyframes techBlink {
  0%,100%,90% { opacity:1 } 91%,95% { opacity:0 }
}
@keyframes gridShimmer {
  0%   { opacity: 0.03; }
  50%  { opacity: 0.07; }
  100% { opacity: 0.03; }
}
.about-holo { animation: hologram 8s infinite; }
.tech-blink { animation: techBlink 4s infinite; }
.grid-shimmer { animation: gridShimmer 4s ease-in-out infinite; }
*/

import {useState, useRef, useEffect} from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import TiltLib from "react-parallax-tilt";
const Tilt = TiltLib.default || TiltLib;
import {useInView as useIOInView} from "react-intersection-observer";
import {SiExpress, SiFramer, SiMongodb, SiPostman} from "react-icons/si";
import {
  FaCode,
  FaGitAlt,
  FaHiking,
  FaLinux,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import {LuGraduationCap} from "react-icons/lu";

/* ── HEX GRID CANVAS ──────────────────────────────────────── */
function HexCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let W = (c.width = c.offsetWidth);
    let H = (c.height = c.offsetHeight);
    const resize = () => {
      W = c.width = c.offsetWidth;
      H = c.height = c.offsetHeight;
    };
    window.addEventListener("resize", resize);

    const SIZE = 28,
      tick = {v: 0};
    const drawHex = (x, y, s, alpha) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        ctx[i === 0 ? "moveTo" : "lineTo"](
          x + s * Math.cos(a),
          y + s * Math.sin(a),
        );
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(132,204,22,${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    };

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      tick.v += 0.008;
      const cols = Math.ceil(W / (SIZE * 1.73)) + 1;
      const rows = Math.ceil(H / (SIZE * 1.5)) + 1;
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const x = col * SIZE * 1.73 + (r % 2 === 0 ? 0 : SIZE * 0.865);
          const y = r * SIZE * 1.5;
          const wave =
            (Math.sin(x * 0.01 + tick.v) + Math.sin(y * 0.012 - tick.v * 0.7)) *
            0.5;
          const alpha = 0.02 + wave * 0.04;
          if (alpha > 0.005) drawHex(x, y, SIZE - 1, Math.max(0, alpha));
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

/* ── 3D CARD WRAPPER ──────────────────────────────────────── */
function Card3D({
  children,
  glareColor = "#84cc16",
  delay = 0,
  className = "",
  style = {},
}) {
  const {ref: ioRef, inView} = useIOInView({
    triggerOnce: true,
    threshold: 0.12,
  });
  return (
    <motion.div
      ref={ioRef}
      initial={{opacity: 0, y: 60, rotateX: 12}}
      animate={inView ? {opacity: 1, y: 0, rotateX: 0} : {}}
      transition={{duration: 0.85, delay, ease: [0.22, 1, 0.36, 1]}}
      style={{perspective: 1000, ...style}}
      className={className}
    >
      <Tilt
        tiltMaxAngleX={7}
        tiltMaxAngleY={7}
        glareEnable
        glareMaxOpacity={0.06}
        glareColor={glareColor}
        glarePosition="all"
        perspective={900}
        style={{height: "100%", transformStyle: "preserve-3d"}}
      >
        {children}
      </Tilt>
    </motion.div>
  );
}

/* ── CORNER DECORATION ────────────────────────────────────── */
function Corners({color = "#84cc16", size = 14}) {
  const s = {
    position: "absolute",
    width: size,
    height: size,
    borderColor: color,
  };
  return (
    <>
      <div
        style={{
          ...s,
          top: 10,
          left: 10,
          borderTop: "1.5px solid",
          borderLeft: "1.5px solid",
          borderRadius: "2px 0 0 0",
          animation: "cornerPulse 2.5s ease-in-out infinite",
        }}
      />
      <div
        style={{
          ...s,
          top: 10,
          right: 10,
          borderTop: "1.5px solid",
          borderRight: "1.5px solid",
          borderRadius: "0 2px 0 0",
          animation: "cornerPulse 2.5s ease-in-out infinite 0.6s",
        }}
      />
      <div
        style={{
          ...s,
          bottom: 10,
          left: 10,
          borderBottom: "1.5px solid",
          borderLeft: "1.5px solid",
          borderRadius: "0 0 0 2px",
          animation: "cornerPulse 2.5s ease-in-out infinite 1.2s",
        }}
      />
      <div
        style={{
          ...s,
          bottom: 10,
          right: 10,
          borderBottom: "1.5px solid",
          borderRight: "1.5px solid",
          borderRadius: "0 0 2px 0",
          animation: "cornerPulse 2.5s ease-in-out infinite 1.8s",
        }}
      />
    </>
  );
}

/* ── SCAN LINE ────────────────────────────────────────────── */
function ScanLine({color = "rgba(132,204,22,0.04)"}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
        borderRadius: "inherit",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: 80,
          background: `linear-gradient(to bottom, transparent, ${color}, transparent)`,
          animation: "scanline 4s linear infinite",
        }}
      />
    </div>
  );
}

/* ── SKILL BADGE ──────────────────────────────────────────── */
function SkillBadge3D({name, icon, index}) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{opacity: 0, scale: 0.7, y: 20}}
      whileInView={{opacity: 1, scale: 1, y: 0}}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{once: true}}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      whileHover={{scale: 1.08, y: -4, rotateY: 8}}
      whileTap={{scale: 0.95}}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 14px",
        borderRadius: 12,
        cursor: "default",
        background: hov ? "rgba(132,204,22,0.1)" : "rgba(255,255,255,0.03)",
        border: hov
          ? "1px solid rgba(132,204,22,0.5)"
          : "1px solid rgba(255,255,255,0.08)",
        boxShadow: hov
          ? "0 0 18px rgba(132,204,22,0.15), inset 0 0 12px rgba(132,204,22,0.04)"
          : "none",
        transition: "background 0.25s, border 0.25s, box-shadow 0.25s",
        backdropFilter: "blur(8px)",
        overflow: "hidden",
      }}
    >
      {hov && (
        <motion.div
          initial={{x: "-100%", opacity: 0.6}}
          animate={{x: "200%", opacity: 0}}
          transition={{duration: 0.55}}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: "40%",
            background:
              "linear-gradient(90deg, transparent, rgba(132,204,22,0.2), transparent)",
            transform: "skewX(-20deg)",
          }}
        />
      )}
      <span
        style={{
          fontSize: 16,
          flexShrink: 0,
          filter: hov ? "drop-shadow(0 0 6px currentColor)" : "none",
          transition: "filter 0.25s",
        }}
      >
        {icon}
      </span>
      <span
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: hov ? "#e5e7eb" : "#9ca3af",
          transition: "color 0.25s",
          whiteSpace: "nowrap",
        }}
      >
        {name}
      </span>
      {hov && (
        <motion.div
          initial={{scale: 0, opacity: 0.5}}
          animate={{scale: 3, opacity: 0}}
          transition={{duration: 0.5}}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "rgba(132,204,22,0.2)",
          }}
        />
      )}
    </motion.div>
  );
}

/* ── EDUCATION ITEM ───────────────────────────────────────── */
function EduItem({color, title, sub, detail, index}) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{opacity: 0, x: -30}}
      whileInView={{opacity: 1, x: 0}}
      transition={{
        duration: 0.55,
        delay: 0.2 + index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{once: true}}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      style={{
        position: "relative",
        paddingLeft: 20,
        cursor: "default",
        borderLeft: `2px solid ${hov ? color : color + "55"}`,
        transition: "border-color 0.3s",
      }}
    >
      {/* Animated dot */}
      <motion.div
        animate={{
          scale: hov ? [1, 1.5, 1] : 1,
          boxShadow: hov
            ? [`0 0 0px ${color}`, `0 0 20px ${color}`, `0 0 8px ${color}`]
            : `0 0 6px ${color}`,
        }}
        transition={{duration: 0.6}}
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: color,
          marginLeft: -25,
          marginBottom: 6,
        }}
      />
      {/* Scan line on hover */}
      {hov && (
        <motion.div
          initial={{scaleX: 0}}
          animate={{scaleX: 1}}
          style={{
            position: "absolute",
            bottom: -1,
            left: 0,
            right: 0,
            height: 1,
            background: `linear-gradient(90deg, ${color}, transparent)`,
            transformOrigin: "left",
          }}
        />
      )}
      <motion.h4
        animate={{x: hov ? 4 : 0}}
        transition={{type: "spring", stiffness: 400}}
        style={{fontWeight: 700, fontSize: 13, color, marginBottom: 2}}
      >
        {title}
      </motion.h4>
      <p style={{color: "#d1d5db", fontSize: 13, marginBottom: 2}}>{sub}</p>
      <p style={{color: "#6b7280", fontSize: 11}}>{detail}</p>
    </motion.div>
  );
}

/* ── INTEREST TILE ────────────────────────────────────────── */
function InterestTile({img, label, wide, index}) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{opacity: 0, scale: 0.85}}
      whileInView={{opacity: 1, scale: 1}}
      transition={{
        duration: 0.5,
        delay: 0.3 + index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{once: true}}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      className={wide ? "col-span-2" : ""}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 16,
        height: wide ? 80 : 95,
        cursor: "default",
      }}
    >
      <motion.img
        src={img}
        alt={label}
        animate={{scale: hov ? 1.14 : 1}}
        transition={{duration: 0.55, ease: "easeOut"}}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: hov
            ? "linear-gradient(to top, rgba(0,0,0,0.85), rgba(132,204,22,0.08))"
            : "linear-gradient(to top, rgba(0,0,0,0.75), transparent)",
          transition: "background 0.4s",
        }}
      />
      {/* Label */}
      <motion.div
        animate={{y: hov ? 0 : 4, opacity: hov ? 1 : 0.85}}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "8px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{color: "#fff", fontSize: 11, fontWeight: 700}}>
          {label}
        </span>
        {hov && (
          <motion.div
            initial={{scale: 0}}
            animate={{scale: 1}}
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#84cc16",
              boxShadow: "0 0 8px #84cc16",
            }}
          />
        )}
      </motion.div>
      {/* Glitch border on hover */}
      {hov && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          style={{
            position: "absolute",
            inset: 0,
            border: "1px solid rgba(132,204,22,0.4)",
            borderRadius: 16,
            pointerEvents: "none",
          }}
        />
      )}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN ABOUT SECTION
══════════════════════════════════════════════════════════════ */
export function AboutSection() {
  const {ref: sectionRef, inView: sectionInView} = useIOInView({
    triggerOnce: true,
    threshold: 0.05,
  });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, {stiffness: 50, damping: 20});
  const springY = useSpring(mouseY, {stiffness: 50, damping: 20});
  const bgX = useTransform(springX, [-1, 1], ["-2%", "2%"]);
  const bgY = useTransform(springY, [-1, 1], ["-2%", "2%"]);

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const skills = [
    {name: "MongoDB", icon: <SiMongodb style={{color: "#22c55e"}} />},
    {name: "Express.js", icon: <SiExpress style={{color: "#d1d5db"}} />},
    {name: "React.js", icon: <FaReact style={{color: "#22d3ee"}} />},
    {name: "Node.js", icon: <FaNodeJs style={{color: "#84cc16"}} />},
    {name: "Git", icon: <FaGitAlt style={{color: "#f97316"}} />},
    {name: "Linux", icon: <FaLinux style={{color: "#fde047"}} />},
    {name: "RESTful APIs", icon: <SiPostman style={{color: "#fb923c"}} />},
    {name: "Framer Motion", icon: <SiFramer style={{color: "#f472b6"}} />},
    {name: "Anime.js", icon: <FaCode style={{color: "#a78bfa"}} />},
  ];

  return (
    <>
      {/* ── Inject required keyframes ── */}
      <style>{`
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(400px); }
        }
        @keyframes cornerPulse {
          0%,100% { opacity: 0.35; }
          50%      { opacity: 1; }
        }
        @keyframes hologram {
          0%,89%,100% { opacity:1; clip-path:inset(0 0 0 0); }
          90%  { opacity:0.6; clip-path:inset(4px 0 0 0); }
          91%  { opacity:1;   clip-path:inset(0 0 0 0); }
          95%  { opacity:0.7; clip-path:inset(0 0 3px 0); }
          96%  { opacity:1;   clip-path:inset(0 0 0 0); }
        }
        @keyframes orbitDot {
          from { transform: rotateZ(0deg) translateX(52px) rotateZ(0deg); }
          to   { transform: rotateZ(360deg) translateX(52px) rotateZ(-360deg); }
        }
        @keyframes orbitDot2 {
          from { transform: rotateZ(120deg) translateX(52px) rotateZ(-120deg); }
          to   { transform: rotateZ(480deg) translateX(52px) rotateZ(-480deg); }
        }
        @keyframes orbitDot3 {
          from { transform: rotateZ(240deg) translateX(52px) rotateZ(-240deg); }
          to   { transform: rotateZ(600deg) translateX(52px) rotateZ(-600deg); }
        }
        @keyframes dataFlow {
          0%   { background-position: 0 0%; }
          100% { background-position: 0 200%; }
        }
        @keyframes shimmerH {
          0%   { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(300%) skewX(-15deg); }
        }
        .about-holo { animation: hologram 9s infinite; }
        .orbit-1 { animation: orbitDot  5s linear infinite; }
        .orbit-2 { animation: orbitDot2 5s linear infinite; }
        .orbit-3 { animation: orbitDot3 5s linear infinite; }
      `}</style>

      <section
        ref={sectionRef}
        id="about"
        onMouseMove={handleMouse}
        style={{
          padding: "7rem 1.5rem",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(160deg, #040810 0%, #060d1b 50%, #040c14 100%)",
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        {/* ── Background hex grid ── */}
        <HexCanvas />

        {/* ── Parallax radial glow ── */}
        <motion.div
          style={{
            x: bgX,
            y: bgY,
            position: "absolute",
            inset: "-10%",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 900,
              height: 900,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(132,204,22,0.055) 0%, transparent 65%)",
              top: "5%",
              left: "40%",
              filter: "blur(60px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 500,
              height: 500,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 65%)",
              top: "60%",
              left: "10%",
              filter: "blur(60px)",
            }}
          />
        </motion.div>

        {/* ── Section label + title ── */}
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div style={{textAlign: "center", marginBottom: "5rem"}}>
            <motion.div
              initial={{opacity: 0, y: 20}}
              animate={sectionInView ? {opacity: 1, y: 0} : {}}
              transition={{duration: 0.5}}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.3em",
                  color: "#84cc16",
                  textTransform: "uppercase",
                  padding: "8px 20px",
                  borderRadius: 99,
                  background: "rgba(132,204,22,0.07)",
                  border: "1px solid rgba(132,204,22,0.2)",
                  backdropFilter: "blur(12px)",
                }}
              >
                About Me
              </span>

              <div style={{position: "relative", width: 14, height: 14}}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    border: "1px solid rgba(132,204,22,0.25)",
                    borderRadius: "50%",
                  }}
                />
                <div
                  className="orbit-1"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 3,
                    height: 3,
                    borderRadius: "50%",
                    background: "#84cc16",
                    boxShadow: "0 0 6px #84cc16",
                    marginTop: -1.5,
                    marginLeft: -1.5,
                  }}
                />
              </div>
            </motion.div>

            {/* Title with character stagger */}
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(2.4rem, 5vw, 4rem)",
                fontWeight: 900,
                margin: "0 0 16px",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              {"The Developer Behind the Code".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{opacity: 0, y: 55, rotateX: -20}}
                  animate={sectionInView ? {opacity: 1, y: 0, rotateX: 0} : {}}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{display: "inline-block", marginRight: "0.25em"}}
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <motion.p
              initial={{opacity: 0, y: 10}}
              animate={sectionInView ? {opacity: 1, y: 0} : {}}
              transition={{duration: 0.5, delay: 0.5}}
              style={{
                color: "#6b7280",
                maxWidth: 580,
                margin: "0 auto",
                fontSize: "1.05rem",
                lineHeight: 1.65,
              }}
            >
              Passionate engineer combining mechanical engineering knowledge
              with modern web mastery to build solutions that matter
            </motion.p>
          </div>

          {/* ── 3-column grid ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {/* ════════════════════════════
                CARD 1 — EDUCATION
            ════════════════════════════ */}
            <Card3D delay={0} glareColor="#84cc16">
              <div
                className="about-holo"
                style={{
                  position: "relative",
                  height: "100%",
                  borderRadius: 24,
                  overflow: "hidden",
                  background:
                    "linear-gradient(145deg, rgba(10,18,30,0.95), rgba(8,14,24,0.98))",
                  border: "1px solid rgba(132,204,22,0.15)",
                  boxShadow:
                    "0 0 0 1px rgba(132,204,22,0.05), 0 24px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
                  backdropFilter: "blur(32px)",
                }}
              >
                {/* Scan line */}
                <ScanLine color="rgba(132,204,22,0.06)" />

                {/* Top accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background:
                      "linear-gradient(90deg, transparent, #84cc16, #22c55e, transparent)",
                    zIndex: 2,
                  }}
                />

                {/* Corner decorations */}
                <Corners color="#84cc16" size={12} />

                {/* Data flow background strip */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 120,
                    bottom: 0,
                    background:
                      "repeating-linear-gradient(to bottom, transparent, transparent 8px, rgba(132,204,22,0.015) 9px)",
                    backgroundSize: "1px 9px",
                    animation: "dataFlow 3s linear infinite",
                    pointerEvents: "none",
                  }}
                />

                <div style={{padding: 32, position: "relative", zIndex: 2}}>
                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 32,
                    }}
                  >
                    <div style={{position: "relative"}}>
                      <motion.div
                        animate={{rotate: 360}}
                        transition={{
                          duration: 20,
                          ease: "linear",
                          repeat: Infinity,
                        }}
                        style={{
                          position: "absolute",
                          inset: -6,
                          border: "1px dashed rgba(132,204,22,0.25)",
                          borderRadius: "50%",
                        }}
                      />
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 16,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "rgba(132,204,22,0.1)",
                          border: "1px solid rgba(132,204,22,0.25)",
                          fontSize: 20,
                          color: "#84cc16",
                          boxShadow: "0 0 20px rgba(132,204,22,0.15)",
                        }}
                      >
                        <LuGraduationCap />
                      </div>
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Syne',sans-serif",
                          fontWeight: 900,
                          fontSize: "1.15rem",
                          margin: 0,
                          color: "#f9fafb",
                        }}
                      >
                        Education
                      </h3>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          marginTop: 4,
                        }}
                      >
                        <div
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: "#84cc16",
                            boxShadow: "0 0 8px #84cc16",
                          }}
                        />
                        <span
                          style={{
                            fontSize: 10,
                            color: "#84cc1699",
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                          }}
                        >
                          Active
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Education items */}
                  <div
                    style={{display: "flex", flexDirection: "column", gap: 24}}
                  >
                    {[
                      {
                        color: "#84cc16",
                        title: "Full Stack Web Dev + AI",
                        sub: "GoMyCode Kenya",
                        detail: "6-Month Intensive · Completed 2025",
                      },
                      {
                        color: "#3b82f6",
                        title: "BSc Mechanical Engineering",
                        sub: "Dedan Kimathi University",
                        detail: "5-Year Degree · In Progress",
                      },
                      {
                        color: "#8b5cf6",
                        title: "Freelance Academy",
                        sub: "ALX Africa",
                        detail: "Ongoing Professional Development",
                      },
                    ].map((item, i) => (
                      <EduItem key={item.title} {...item} index={i} />
                    ))}
                  </div>

                  {/* Bottom stats bar */}
                  <div
                    style={{
                      marginTop: 32,
                      paddingTop: 20,
                      borderTop: "1px solid rgba(255,255,255,0.05)",
                      display: "flex",
                      gap: 20,
                    }}
                  >
                    {[
                      ["3", "Titles"],
                      ["2025", "Latest"],
                    ].map(([val, lbl]) => (
                      <div key={lbl}>
                        <div
                          style={{
                            fontFamily: "'Syne',sans-serif",
                            fontWeight: 900,
                            fontSize: "1.4rem",
                            color: "#84cc16",
                            lineHeight: 1,
                          }}
                        >
                          {val}
                        </div>
                        <div
                          style={{
                            fontSize: 10,
                            color: "#6b7280",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            marginTop: 3,
                          }}
                        >
                          {lbl}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card3D>

            {/* ════════════════════════════
                CARD 2 — TECH STACK
            ════════════════════════════ */}
            <Card3D delay={0.12} glareColor="#3b82f6">
              <div
                style={{
                  position: "relative",
                  height: "100%",
                  borderRadius: 24,
                  overflow: "hidden",
                  background:
                    "linear-gradient(145deg, rgba(8,14,28,0.97), rgba(6,10,20,0.98))",
                  border: "1px solid rgba(59,130,246,0.14)",
                  boxShadow:
                    "0 0 0 1px rgba(59,130,246,0.04), 0 24px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
                  backdropFilter: "blur(32px)",
                }}
              >
                <ScanLine color="rgba(59,130,246,0.05)" />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background:
                      "linear-gradient(90deg, transparent, #3b82f6, #60a5fa, transparent)",
                    zIndex: 2,
                  }}
                />
                <Corners color="#3b82f6" size={12} />

                {/* Floating orbit rings as background art */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -40,
                    right: -40,
                    width: 160,
                    height: 160,
                    pointerEvents: "none",
                    opacity: 0.25,
                  }}
                >
                  {[1, 0.7, 0.4].map((s, i) => (
                    <div
                      key={i}
                      style={{
                        position: "absolute",
                        inset: `${i * 16}px`,
                        border: "1px solid rgba(59,130,246,0.5)",
                        borderRadius: "50%",
                        animation: `orbitDot ${6 + i * 2}s linear infinite`,
                      }}
                    />
                  ))}
                </div>

                <div style={{padding: 32, position: "relative", zIndex: 2}}>
                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 28,
                    }}
                  >
                    <div style={{position: "relative"}}>
                      <motion.div
                        animate={{rotate: -360}}
                        transition={{
                          duration: 18,
                          ease: "linear",
                          repeat: Infinity,
                        }}
                        style={{
                          position: "absolute",
                          inset: -6,
                          border: "1px dashed rgba(59,130,246,0.3)",
                          borderRadius: "50%",
                        }}
                      />
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 16,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "rgba(59,130,246,0.1)",
                          border: "1px solid rgba(59,130,246,0.25)",
                          fontSize: 20,
                          color: "#60a5fa",
                          boxShadow: "0 0 20px rgba(59,130,246,0.15)",
                        }}
                      >
                        <FaCode />
                      </div>
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Syne',sans-serif",
                          fontWeight: 900,
                          fontSize: "1.15rem",
                          margin: 0,
                          color: "#f9fafb",
                        }}
                      >
                        Tech Stack
                      </h3>
                      <div
                        style={{
                          fontSize: 10,
                          color: "#3b82f699",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          marginTop: 4,
                        }}
                      >
                        MERN · Full Stack
                      </div>
                    </div>
                    {/* Live indicator */}
                    <div
                      style={{
                        marginLeft: "auto",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#22c55e",
                          boxShadow: "0 0 8px #22c55e",
                          animation: "cornerPulse 2s infinite",
                        }}
                      />
                      <span
                        style={{
                          fontSize: 9,
                          color: "#22c55e99",
                          letterSpacing: "0.2em",
                        }}
                      >
                        LIVE
                      </span>
                    </div>
                  </div>

                  {/* Skills grid */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                    }}
                  >
                    {skills.map((s, i) => (
                      <SkillBadge3D key={s.name} {...s} index={i} />
                    ))}
                  </div>

                  {/* Progress meter */}
                  <div
                    style={{
                      marginTop: 24,
                      paddingTop: 18,
                      borderTop: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    {[
                      ["MERN Stack", 92],
                      ["UI / UX", 85],
                      ["DevOps", 68],
                    ].map(([lbl, pct]) => (
                      <div key={lbl} style={{marginBottom: 10}}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 5,
                          }}
                        >
                          <span
                            style={{
                              fontSize: 10,
                              color: "#9ca3af",
                              letterSpacing: "0.12em",
                            }}
                          >
                            {lbl}
                          </span>
                          <span
                            style={{
                              fontSize: 10,
                              color: "#3b82f6",
                              fontWeight: 700,
                            }}
                          >
                            {pct}%
                          </span>
                        </div>
                        <div
                          style={{
                            height: 3,
                            background: "rgba(255,255,255,0.06)",
                            borderRadius: 2,
                            overflow: "hidden",
                          }}
                        >
                          <motion.div
                            initial={{width: 0}}
                            whileInView={{width: `${pct}%`}}
                            transition={{
                              duration: 1.2,
                              ease: [0.22, 1, 0.36, 1],
                              delay: 0.4,
                            }}
                            viewport={{once: true}}
                            style={{
                              height: "100%",
                              borderRadius: 2,
                              background:
                                "linear-gradient(90deg, #3b82f6, #60a5fa)",
                              boxShadow: "0 0 8px rgba(59,130,246,0.5)",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card3D>

            {/* ════════════════════════════
                CARD 3 — BEYOND CODE
            ════════════════════════════ */}
            <Card3D delay={0.24} glareColor="#8b5cf6">
              <div
                className="about-holo"
                style={{
                  position: "relative",
                  height: "100%",
                  borderRadius: 24,
                  overflow: "hidden",
                  background:
                    "linear-gradient(145deg, rgba(14,8,28,0.97), rgba(10,6,22,0.98))",
                  border: "1px solid rgba(139,92,246,0.16)",
                  boxShadow:
                    "0 0 0 1px rgba(139,92,246,0.04), 0 24px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
                  backdropFilter: "blur(32px)",
                }}
              >
                <ScanLine color="rgba(139,92,246,0.05)" />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background:
                      "linear-gradient(90deg, transparent, #8b5cf6, #a78bfa, transparent)",
                    zIndex: 2,
                  }}
                />
                <Corners color="#8b5cf6" size={12} />

                {/* Purple glow top-right */}
                <div
                  style={{
                    position: "absolute",
                    top: -60,
                    right: -60,
                    width: 200,
                    height: 200,
                    background:
                      "radial-gradient(circle, rgba(139,92,246,0.12), transparent 60%)",
                    filter: "blur(30px)",
                    pointerEvents: "none",
                  }}
                />

                <div style={{padding: 32, position: "relative", zIndex: 2}}>
                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      marginBottom: 20,
                    }}
                  >
                    <div style={{position: "relative"}}>
                      <motion.div
                        animate={{rotate: 360}}
                        transition={{
                          duration: 15,
                          ease: "linear",
                          repeat: Infinity,
                        }}
                        style={{
                          position: "absolute",
                          inset: -6,
                          border: "1px dashed rgba(139,92,246,0.3)",
                          borderRadius: "50%",
                        }}
                      />
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 16,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "rgba(139,92,246,0.1)",
                          border: "1px solid rgba(139,92,246,0.25)",
                          fontSize: 20,
                          color: "#a78bfa",
                          boxShadow: "0 0 20px rgba(139,92,246,0.15)",
                        }}
                      >
                        <FaHiking />
                      </div>
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Syne',sans-serif",
                          fontWeight: 900,
                          fontSize: "1.15rem",
                          margin: 0,
                          color: "#f9fafb",
                        }}
                      >
                        Beyond Code
                      </h3>
                      <div
                        style={{
                          fontSize: 10,
                          color: "#8b5cf699",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          marginTop: 4,
                        }}
                      >
                        Passion Fuels Craft
                      </div>
                    </div>
                  </div>

                  <p
                    style={{
                      color: "#6b7280",
                      fontSize: 13,
                      lineHeight: 1.7,
                      marginBottom: 20,
                    }}
                  >
                    Where technology meets passion. Fascinated by automotive
                    innovation, motorsport engineering, and the stories
                    documentaries tell.
                  </p>

                  {/* Image tiles */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                      marginBottom: 20,
                    }}
                  >
                    {[
                      {
                        img: "/three-throne-productions-sfeUhgGXrCA-unsplash.jpg",
                        label: "Formula One",
                      },
                      {
                        img: "/ryno-marais-5Lg-APfDqpQ-unsplash.jpg",
                        label: "Car Reviews",
                      },
                      {
                        img: "/alex-kalligas-mtIt1iLvVws-unsplash.jpg",
                        label: "Documentaries",
                        wide: true,
                      },
                    ].map((item, i) => (
                      <InterestTile key={item.label} {...item} index={i} />
                    ))}
                  </div>

                  {/* Tags */}
                  <div style={{display: "flex", flexWrap: "wrap", gap: 8}}>
                    {[
                      "Speed Enthusiast",
                      "F1 Fan",
                      "Tech Reviewer",
                      "Film Lover",
                    ].map((tag, i) => (
                      <motion.span
                        key={tag}
                        initial={{opacity: 0, scale: 0.8}}
                        whileInView={{opacity: 1, scale: 1}}
                        transition={{delay: 0.4 + i * 0.07}}
                        viewport={{once: true}}
                        whileHover={{scale: 1.07, y: -2}}
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          padding: "5px 12px",
                          borderRadius: 99,
                          background: "rgba(139,92,246,0.08)",
                          border: "1px solid rgba(139,92,246,0.2)",
                          color: "#a78bfa",
                          cursor: "default",
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </Card3D>
          </div>

          {/* ── Bottom stat bar ── */}
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.7, delay: 0.35}}
            viewport={{once: true}}
            style={{
              marginTop: 20,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
            }}
          >
            {[
              {val: "2+", lbl: "Years Building", color: "#84cc16"},
              {val: "30+", lbl: "Projects Live", color: "#3b82f6"},
              {val: "15+", lbl: "Happy Clients", color: "#8b5cf6"},
              {val: "100%", lbl: "Satisfaction", color: "#f59e0b"},
            ].map(({val, lbl, color}, i) => (
              <motion.div
                key={lbl}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.5, delay: 0.4 + i * 0.07}}
                viewport={{once: true}}
                whileHover={{y: -4, scale: 1.03}}
                style={{
                  padding: "20px 24px",
                  borderRadius: 20,
                  background: "rgba(10,16,30,0.7)",
                  border: `1px solid ${color}18`,
                  backdropFilter: "blur(20px)",
                  boxShadow: `0 0 0 1px ${color}08`,
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1.5,
                    background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                  }}
                />
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 900,
                    fontSize: "1.8rem",
                    lineHeight: 1,
                    background: `linear-gradient(135deg, ${color}, ${color}99)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    marginBottom: 6,
                  }}
                >
                  {val}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "#6b7280",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  {lbl}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default AboutSection;
