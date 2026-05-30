import { useRef } from 'react';
import CountUpImport from 'react-countup';
const CountUp = (CountUpImport as any).default || CountUpImport;

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { Shield, Activity, Zap, GitCommit, Database, Eye } from 'lucide-react';

const Hero3D = () => {
  const pointsRef = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.03;
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.04;
    }
  });
  const generatePoints = () => {
    const pts = new Float32Array(900);
    for (let i = 0; i < 900; i++) pts[i] = (Math.random() - 0.5) * 12;
    return pts;
  };
  return (
    <>
      <OrbitControls autoRotate autoRotateSpeed={0.4} enableZoom={false} enablePan={false} />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#7EE787" />
      <pointLight position={[-5, -5, 5]} intensity={0.4} color="#58A6FF" />
      <Points ref={pointsRef} positions={generatePoints()} stride={3}>
        <PointMaterial transparent color="#58A6FF" size={0.035} sizeAttenuation depthWrite={false} />
      </Points>
      <mesh>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial color="#58A6FF" wireframe transparent opacity={0.04} />
      </mesh>
    </>
  );
};

export const Home = () => {
  return (
    <div className="h-screen bg-[#0a0a0a] text-[var(--color-text-secondary)] overflow-x-hidden overflow-y-auto">

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center">
        {/* BG grid */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(16,185,129,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(88,166,255,0.03)] via-transparent to-[rgba(16,185,129,0.03)]" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center py-24">

          {/* Left column */}
          <div className="flex flex-col gap-6">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10b981] to-[#0ea5e9] flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-5xl font-extrabold text-white tracking-tight leading-none">
                  Neuro<span className="text-[#10b981]">SOC</span>
                </h1>
                <p className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-widest mt-1">AI-Powered Security Operations</p>
              </div>
            </div>

            {/* Headline */}
            <div>
              <h2 className="text-4xl font-bold text-white leading-tight mb-3">
                Intelligent Threat Triage.<br />
                <span className="text-[#10b981]">Zero Alert Fatigue.</span>
              </h2>
              <p className="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-md">
                NeuroSOC uses 3-tier AI agents to automatically classify, route, and respond to security threats — from low-risk noise to critical incidents requiring immediate action.
              </p>
            </div>

            {/* Agent Cards */}
            <div className="grid grid-cols-3 gap-3">
              <Link to="/l1-agent" className="card p-4 hover:border-[#10b981]/40 transition-all hover:shadow-[0_0_15px_rgba(16,185,129,0.1)] group">
                <div className="text-xl font-black text-[#10b981] mb-1">L1</div>
                <p className="text-[11px] text-[var(--color-text-muted)] leading-tight">Low Risk<br/>Auto-dismiss</p>
              </Link>
              <Link to="/l2-agent" className="card p-4 hover:border-[#f59e0b]/40 transition-all hover:shadow-[0_0_15px_rgba(245,158,11,0.1)] group">
                <div className="text-xl font-black text-[#f59e0b] mb-1">L2</div>
                <p className="text-[11px] text-[var(--color-text-muted)] leading-tight">Medium Risk<br/>1hr SLA</p>
              </Link>
              <Link to="/l3-agent" className="card p-4 hover:border-[#ef4444]/40 transition-all hover:shadow-[0_0_15px_rgba(239,68,68,0.1)] group">
                <div className="text-xl font-black text-[#ef4444] mb-1">L3</div>
                <p className="text-[11px] text-[var(--color-text-muted)] leading-tight">Critical Risk<br/>Immediate</p>
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <Link to="/overview" className="px-6 py-3 rounded-lg text-sm font-bold bg-[#10b981] text-[#0a0a0a] hover:bg-[#0ea5e9] transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                Open Dashboard
              </Link>
              <button className="px-6 py-3 rounded-lg text-sm font-medium border border-[rgba(255,255,255,0.12)] text-[var(--color-text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.04)] transition-colors">
                View Architecture
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-10 pt-6 border-t border-[rgba(255,255,255,0.08)]">
              {[
                { end: 20, suffix: 'K+', label: 'alerts/day' },
                { end: 80, suffix: '%', label: 'noise reduction' },
                { end: 4, suffix: 'min', label: 'avg response' },
              ].map((s, i) => (
                <div key={i}>
                  <span className="text-2xl font-bold text-white font-mono tabular-nums">
                    <CountUp end={s.end} duration={2} suffix={s.suffix} />
                  </span>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column – 3D */}
          <div className="hidden lg:block h-[500px]">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
              <Hero3D />
            </Canvas>
          </div>
        </div>
      </section>

      {/* ===== 3-TIER SYSTEM ===== */}
      <section className="py-20 border-t border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.01)]">
        <div className="max-w-7xl mx-auto px-12 lg:px-20">
          <h2 className="text-3xl font-bold text-white text-center mb-3">3-Tier AI Agent System</h2>
          <p className="text-base text-[var(--color-text-muted)] text-center mb-12 max-w-2xl mx-auto">
            Every alert is automatically classified and routed to the right agent based on risk severity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { tier: 'L1', color: '#10b981', label: 'Low Risk Agent', sub: 'Auto-filter & Dismiss', desc: 'Handles routine events — failed logins, USB connections, software updates. Automatically filters noise so analysts focus on real threats.', tags: ['LOW severity', 'Auto-dismiss'] },
              { tier: 'L2', color: '#f59e0b', label: 'Medium Risk Agent', sub: '1-Hour Resolution SLA', desc: 'Investigates suspicious patterns — unusual DNS, scheduled tasks, after-hours access. Analysts get a 1-hour countdown to resolve.', tags: ['MEDIUM severity', '⏰ 1hr SLA'] },
              { tier: 'L3', color: '#ef4444', label: 'Critical Risk Agent', sub: 'Immediate Action Required', desc: 'Handles active breaches — credential dumping, lateral movement, ransomware. Triggers immediate incident response with full context.', tags: ['CRITICAL / HIGH', '🚨 Immediate'] },
            ].map((item) => (
              <div key={item.tier} className="card p-6" style={{ borderLeft: `4px solid ${item.color}` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${item.color}18` }}>
                    <span className="text-lg font-black" style={{ color: item.color }}>{item.tier}</span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{item.label}</h3>
                    <p className="text-xs" style={{ color: item.color }}>{item.sub}</p>
                  </div>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{item.desc}</p>
                <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] flex-wrap">
                  {item.tags.map(tag => <span key={tag} className="px-2 py-0.5 bg-[rgba(255,255,255,0.05)] rounded border border-[rgba(255,255,255,0.08)]">{tag}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PIPELINE ===== */}
      <section className="py-20 border-t border-[rgba(255,255,255,0.07)]">
        <div className="max-w-7xl mx-auto px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">The NeuroSOC Pipeline</h2>
              <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
                End-to-end AI pipeline — from raw alert ingest to agent-routed decisions with explainability and continuous learning.
              </p>
            </div>
            <div className="space-y-2">
              {[
                { icon: Database, label: 'Kafka Ingest', desc: 'Event streaming at scale' },
                { icon: GitCommit, label: 'Neo4j Correlation', desc: 'Entity-relationship mapping' },
                { icon: Activity, label: 'PyTorch Scoring', desc: 'LSTM threat detection + severity classification' },
                { icon: Eye, label: 'SHAP Explainability', desc: 'Human-readable AI justifications' },
                { icon: Zap, label: 'Agent Routing', desc: 'L1/L2/L3 auto-classification' },
              ].map((stage, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center shrink-0 border border-[rgba(255,255,255,0.07)]">
                    <stage.icon className="w-4 h-4 text-[#10b981]" />
                  </div>
                  <div>
                    <p className="text-[13px] text-white font-medium">{stage.label}</p>
                    <p className="text-[11px] text-[var(--color-text-muted)]">{stage.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 border-t border-[rgba(255,255,255,0.07)]">
        <div className="max-w-7xl mx-auto px-12 lg:px-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Deploy NeuroSOC. Cut noise by 80%.</h2>
          <p className="text-base text-[var(--color-text-muted)] mb-8">3 AI agents. Zero alert fatigue. Always learning.</p>
          <Link to="/overview" className="inline-block px-8 py-3.5 rounded-lg text-sm font-bold bg-[#10b981] text-[#0a0a0a] hover:bg-[#0ea5e9] transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            Launch Dashboard
          </Link>
        </div>
      </section>

    </div>
  );
};
