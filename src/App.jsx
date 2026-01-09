import {useEffect, useMemo, useRef, useState} from "react";


const services = [
  {
    tag: "Workflows",
    title: "AI Automation Workflows",
    desc: "Agentic workflows with triggers, approvals, retries, and audit logs — built for reliability.",
    points: ["Human-in-the-loop","Retry & Fallback","Audit Trails"],
  },
  {
    tag: "Build",
    title: "Custom AI System",
    desc: "RAG, copilots, doc intelligence, and decision-support systems — production-ready and secure.",
    points:["RAG & Search","Guardrails","Evaluation"],
  },
  {
    tag: "Integrate",
    title:"AI Integration Services",
    desc:"Integrate AI into your stack (APIs, CRMs, pipelines) with monitoring and observability.",
    points: ["APIs & Webhooks","Monitoring","Security"]
  },
  {
    tag: "Analytics",
    title: "AI Analytics",
    desc: "Forecasting, anomaly detection, and KPI dashboards that connect model outputs to outcomes.",
    points: ["KPI Dashboards","Forecasting","Anomalies"],
  },
];

function useReveal() {
  useEffect(()=>{
    const nodes = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries)=>{
        entries.forEach((e)=>{
          if(e.isIntersecting){
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      {threshold: 0.15}
    );
    nodes.forEach((n)=> io.observe(n));
    return () => io.disconnect();
  },[]);
}

function useScrollProgress(){
  useEffect(()=>{
    const bar = document.querySelector("#progressBar");
    const onScroll = ()=>{
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      const p = height > 0 ? (scrolled/height)*100:0;
      bar?.style.setProperty("--p",`${p}%`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll,{passive:true});
    return()=>window.removeEventListener("scroll", onScroll);
  },[]);
}

function useMagneticButton(ref){
  useEffect(()=>{
    const el = ref.current;
    if(!el) return;

    const strength = 10;
    const onMove = (e) =>{
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width /2);
      const y = e.clientY - (r.top+r.height/2);
      el.style.transform = `translate(${x / strength}px, ${y / strength}px)`;

    };
    const onLeave = ()=>{
      el.style.transform = 'translate(0px,0px)';
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return()=>{
      el.removeEventListener("mousemove",onMove);
      el.removeEventListener("mouseleave",onLeave);
    };
  }, [ref]);
}

function TiltCard({children, className = "", style}){
  const ref = useRef(null);

  useEffect(()=>{
    const el = ref.current;
    if(!el) return;

    const onMove= (e)=>{
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left)/r.width;
      const py = (e.clientY - r.top)/r.height;
      const rx = (py - 0.5)*-10;
      const ry = (px - 0.5)*10;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY{-2px}`;
    };
    const onLeave=()=>{
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translatey(0px)';
    };
    el.addEventListener("mousemove",onMove);
    el.addEventListener("mouseleave", onLeave);
    return()=>{
      el.removeEventListener("mousemove",onMove);
      el.removeEventListener("mouseleave",onLeave);
    };
  },[]);

  return(
    <div ref={ref} className={`tilt ${className}`} style={style}>
      {children}
    </div>
  );
}

export default function App(){
  useReveal();
  useScrollProgress();

  const year = useMemo(()=> new Date().getFullYear(),[]);
  const ctaRef = useRef(null);
  useMagneticButton(ctaRef);

  const[toast, setToast] = useState(false);

  return(
    <div className = "page">
      <div id="progressBar" className="progress" aria-hidden="true"/>

      <div className="mesh" aria-hidden="true"/>
      <div className="blob b1" aria-hidden="true"/>
      <div className="blob b2" aria-hidden="true"/>
      <div className="grain" aria-hidden="true"/>

      <header className="navWrap">
        <nav className="nav">
          <a className="brand" href="#top">
            <span className="brandMark"/>
            <span>AI Solution</span>
          </a>
          <div className="navLinks">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#contact" className="navBtn">Contact</a>
          </div>
        </nav>
      </header>
      
      <main id="top" className="container">
        <section className="hero">
          <div className="heroLeft" data-reveal>
            <div className="chipRow">
              <span className="chipPill">
                <span className="pulse" aria-hidden="true"/>
                AI Solution Portfolio
              </span>
              <span className="chipPill chipSoft">Minimal • Premium • Fast</span>
            </div>

            <h1 className="h1">
              Design + build <span className="hl">Production-ready</span> AI Systems that feel like real products.
            </h1>

            <p className="lead">
              Automation workflows, custom AI Systems, integrations, and analytics - delivered with clean UI and 
              real engineering.
            </p>
            <div className="ctaRow">
              <a ref={ctaRef} className="btnPrimary" href="#services">
                Explore Services <span aria-hidden="true"></span>
              </a>

              <button 
                className="btnGhost"
                onClick={()=>{
                  navigator.clipboard?.writeText("rahip3112@gmail.com");
                  setToast(true);
                  setTimeout(()=> setToast(false),1400);
                }}
              >
                Copy Email
              </button>
            </div>

            <div className="statRow">
              <div className="stat" data-reveal style={{animationDelay:"80ms"}}>
                <div className="statNum">4</div>
                <div className="statLabel">Core services</div>
              </div>
              <div className="stat" data-reveal style={{animationDelay:"160ms"}}>
                <div className="statNum">Secure</div>
                <div className="statLabel">Monitoring-first</div>
              </div>
              <div className="stat" data-reveal style={{animationDelay:"240ms"}}>
                <div className="statNum">Fast</div>
                <div className="statLabel">MVP- iterate</div>
              </div>
            </div>
          </div>
          <div className="heroRight" data-reveal>
            <TiltCard className="heroCard">
              <div className="heroCardTop">
                <div>
                  <div className="heroKicker">Deliverables</div>
                  <h3 className="heroCardTitle">What You Get</h3>
                </div>
                <span className="tag">Production</span>
              </div>

              <div className="heroList">
                <div className="heroItem">
                  <div className="dot"/>
                  <div>
                    <div className="heroItemT">Polished UI</div>
                    <div className="heroItemD">Layouts, motion, and clear UX.</div>
                  </div>
                </div>
                <div className="heroItem">
                  <div className="dot"/>
                  <div>
                    <div className="heroItemT">Real Systems</div>
                    <div className="heroItemD">APIs, Observability, and Guardrails.</div>
                  </div>
                </div>
                <div className="heroItem">
                  <div className="dot"/>
                  <div>
                    <div className="heroItemT">Measurable Outcomes</div>
                    <div className="heroItemD">KPIs tied to business value.</div>
                  </div>
                </div>
              </div>
              <div className="stack">
                <span>React</span>
                <span>APIs</span>
                <span>LLMs</span>
                <span>Data</span>
                <span>Cloud</span>
              </div>
            </TiltCard>
          </div>
        </section>
        <section id="services" className="section">
          <div className="sectionHead" data-reveal>
            <div>
              <h2>Services</h2>
              <p>Four Offerings - each designed like a product, not a feature list.</p>
            </div>
            <div className="hint">
              <span className="hintDot"/>
              Smooth Scroll Reveal
            </div>
          </div>
          <div className="grid4">
            {services.map((s,i)=>(
              <TiltCard
                key={s.title}
                className="serviceCard"
                data-reveal
                style={{animationDelay:`${i*90}ms`}}
              >
                <div className="serviceTop">
                  <span className="serviceTag">{s.tag}</span>
                  <span className="serviceIndex">{String(i+1).padStart(2,"0")}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="bulletRow">
                  {s.points.map((p)=>(
                    <span key={p} className="bullet">
                      {p}
                    </span>
                  ))}
                </div>

                <a className="link" href="#contact">
                  Lear more about this <span aria-hidden="true"></span>
                </a>
              </TiltCard>
            ))}
          </div>
        </section>
        <section id="work" className="section">
          <div className="sectionHead" data-reveal>
            <div>
              <h2>work</h2>
              <p>Swap these cards with your real projects when ready.</p>
            </div>
          </div>
          <div className="grid3">
            <TiltCard className="workCard" data-reveal>
              <div className="workBadge">Case Study</div>
              <h3>AI Support Copilot</h3>
              <p>RAG Over Docs + Tickets with guardrails and evaluation for consistent answers.</p>
              <div className="stackDark">
                <span>RAG</span><span>Vector DB</span><span>Eval</span>
              </div>
            </TiltCard>
            <TiltCard className="workCard" data-reveal style={{animationDelay:"90ms"}}>
              <div className="workBadge">Automation</div>
              <h3>Workflow Orchestrator</h3>
              <p>Approvals, Retries, Audit logs, and Monitoring for reliable automations.</p>
              <div className="stackDark">
                <span>Agents</span><span>Queues</span><span>Logs</span>
              </div>
            </TiltCard>
            <TiltCard className="workCard" data-reveal style={{animationDelay:"180ms"}}>
              <div className="workBadge">Analytics</div>
              <h3>KPI + Anomaly Dashboard</h3>
              <p>Forecasting & Anomalies tied to KPIs so insights translate into actions.</p>
              <div className="stackDark">
                <span>Forecast</span><span>Anomalies</span><span>BI</span>
              </div>
            </TiltCard>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="contact" data-reveal>
            <div className="contactLeft">
              <h2>Let's build something real.</h2>
              <p>Send your idea + timeline. I'll recommend a simple MVP plan.</p>
              <div className="pillGrid">
                <span className="pill">Fast turnaround</span>
                <span className="pill">Clean UI</span>
                <span className="pill">Production mindset</span>
              </div>
            </div>
            <form className="form" onSubmit={(e)=>e.preventDefault()}>
              <label>
                Name
                <input placeholder="Your Name"/>
              </label>
              <label>
                Email
                <input type="email" placeholder="you@gmail.com"></input>
              </label>
              <label>
                Message
                <textarea rows="4" placeholder="What do you want to build?"/>
              </label>
              <button className="btnPrimary" type="submit">
                Send <span aria-hidden="true"></span>
              </button>
              <p className="fine">(Demo form - connect EmailJS later.)</p>
            </form>
          </div>
        </section>
        <footer className="footer">
          <p>© {year} • AI Solutions Portfolio</p>
        </footer>
      </main>
      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        Email Copied
      </div>
    </div>
  );

}