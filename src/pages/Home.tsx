import { useRef } from 'react';
import { motion } from 'framer-motion';
import CountUpImport from 'react-countup';
const CountUp = (CountUpImport as any).default || CountUpImport;

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { Activity, Zap, GitCommit, Database, Eye } from 'lucide-react';

const Hero3D = () => {
  const pointsRef = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  const generatePoints = () => {
    const points = new Float32Array(600);
    for (let i = 0; i < 600; i++) {
      points[i] = (Math.random() - 0.5) * 10;
    }
    return points;
  };

  return (
    <>
      <OrbitControls autoRotate autoRotateSpeed={0.5} enableZoom={false} enablePan={false} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#A0C631" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00D4FF" />
      <Points ref={pointsRef} positions={generatePoints()} stride={3}>
        <PointMaterial transparent color="#A0C631" size={0.05} sizeAttenuation={true} depthWrite={false} />
      </Points>
      <mesh>
        <sphereGeometry args={[2, 16, 16]} />
        <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.1} />
      </mesh>
    </>
  );
};

export const Home = () => {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] font-sans">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-[radial-gradient(circle_at_bottom_left,rgba(160,198,49,0.06)_0%,transparent_50%)]" />
        
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          <div className="lg:col-span-7 flex flex-col justify-center gap-8">
            <span className="font-mono text-[#A0C631] text-xs tracking-widest uppercase">
              SQ-2026 · SOC Intelligence
            </span>
            
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white leading-[1.1] tracking-tight">
              Operationalizing <span className="text-[var(--color-brand-primary)]">Intelligence</span>. <br/>
              Closing Attack Windows.
            </h1>
            
            <p className="text-lg text-[var(--color-text-secondary)] max-w-xl leading-relaxed opacity-80">
              NeuroSOC utilizes contextual engine correlation and explainable AI to convert thousands of raw events into high-fidelity actionable campaigns.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/overview" className="bg-[#A0C631] text-[#0A0D12] px-8 py-3 rounded-md font-mono text-sm uppercase tracking-wider font-bold hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(160,198,49,0.4)] transition-all">
                Request Demo
              </Link>
              <button className="border border-[#00D4FF] text-[#00D4FF] px-8 py-3 rounded-md font-mono text-sm uppercase tracking-wider hover:bg-[rgba(0,212,255,0.1)] transition-all">
                View Architecture
              </button>
            </div>
            
            <div className="flex flex-wrap items-center gap-8 pt-6 border-t border-[var(--color-border-primary)] mt-4 font-mono text-sm">
              <div>
                <span className="text-white text-xl block"><CountUp end={20} duration={3} suffix="K+" /></span>
                <span className="text-[#6B7A99]">alerts/day reduced</span>
              </div>
              <div>
                <span className="text-white text-xl block"><CountUp end={4} duration={3} prefix="<" suffix="hr" /></span>
                <span className="text-[#6B7A99]">MTTD</span>
              </div>
              <div>
                <span className="text-white text-xl block"><CountUp end={20} duration={3} prefix="<" suffix="%" /></span>
                <span className="text-[#6B7A99]">false positives</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 h-[500px] relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg-primary)] to-transparent z-10 w-1/4" />
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Hero3D />
            </Canvas>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROBLEM STATEMENT */}
      <section className="py-24 bg-[#0F1419] border-y border-[var(--color-border-primary)] relative">
        <div className="container mx-auto px-6 text-center">
          <span className="font-mono text-[#A0C631] text-[11px] uppercase tracking-[0.2em] mb-4 block">The Problem</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">SOC Analysts Are Drowning.</h2>
          <p className="text-lg max-w-3xl mx-auto text-[#C4CFDE] mb-16">
            Modern SOCs face an impossible signal-to-noise problem. Volume has outpaced human capacity and attackers exploit every second of that delay.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: 20, suffix: 'K', label: 'Alerts Per Day', desc: 'Up to 20,000 raw events flood a typical enterprise SOC daily' },
              { num: 70, suffix: '%', label: 'False Positive Rate', desc: 'Nearly 3 in 4 alerts are noise — burning analyst time' },
              { num: 197, suffix: ' Days', label: 'Avg Breach Detection', desc: 'Attackers dwell for months undetected' }
            ].map((stat, i) => (
              <div 
                className="bg-[var(--color-bg-secondary)] p-8 text-left rounded-xl border border-[var(--color-border-primary)] hover:border-[var(--color-brand-secondary)] transition-all duration-500"
                key={i}
              >
                <div className="font-mono font-bold text-5xl text-white mb-6">
                  <CountUp enableScrollSpy end={stat.num} suffix={stat.suffix} />
                </div>
                <h3 className="text-[var(--color-text-muted)] text-[11px] uppercase tracking-[0.2em] font-semibold mb-3">{stat.label}</h3>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed opacity-70">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SOLUTION OVERVIEW */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-mono text-[#A0C631] text-[11px] uppercase tracking-[0.2em] mb-4 block">Our Solution</span>
              <h2 className="text-4xl font-heading font-bold text-white mb-6">The NeuroSOC Engine</h2>
              <p className="text-lg text-[#C4CFDE] mb-8 leading-relaxed">
                A fully integrated AI pipeline — from raw alert ingest to analyst-ready decision — with explainability and continuous learning baked in.
              </p>
            </div>
            
            <div className="space-y-4 relative">
              <div className="absolute left-[39px] top-6 bottom-6 w-0.5 bg-[var(--color-border-primary)]" />
              {[
                { icon: Database, label: 'Kafka Ingest', desc: 'Event streaming at scale' },
                { icon: GitCommit, label: 'Neo4j Graph Correlation', desc: 'Entity-relationship mapping' },
                { icon: Activity, label: 'PyTorch ML Scoring', desc: 'LSTM-based threat prediction' },
                { icon: Eye, label: 'SHAP Explainability', desc: 'Human-readable AI justification' },
                { icon: Zap, label: 'River RLHF Learning', desc: 'Continuous feedback loop' }
              ].map((stage, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="relative flex items-center gap-6 bg-[#141B24] p-4 rounded-lg border border-[var(--color-border-primary)] group hover:border-[#A0C631] transition-colors z-10"
                >
                  <div className="w-12 h-12 rounded-full bg-[#0A0D12] border border-[var(--color-border-primary)] flex items-center justify-center text-[#A0C631] group-hover:shadow-[0_0_15px_rgba(160,198,49,0.3)] shrink-0">
                    <stage.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-mono text-sm">{stage.label}</h4>
                    <p className="text-[#6B7A99] text-xs">{stage.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA FOOTER BAND */}
      <section className="py-32 relative bg-[var(--color-bg-primary)] border-t border-[var(--color-border-primary)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(160,198,49,0.06)_0%,transparent_50%)]" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Deploy NeuroSOC. Cut noise by 80%.</h2>
          <p className="text-xl text-[#6B7A99] mb-12 max-w-2xl mx-auto">
            Built for enterprise SOC teams. Explainable. Always learning.
          </p>
          <Link to="/overview">
            <button className="bg-[#A0C631] text-[#0A0D12] px-10 py-4 rounded-md font-mono text-base uppercase tracking-wider font-bold hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(160,198,49,0.5)] transition-all">
              Launch Dashboard Preview
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};
