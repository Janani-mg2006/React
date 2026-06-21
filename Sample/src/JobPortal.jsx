import { useState, useMemo } from "react";

const JOBS = [
  { id: 1, title: "Senior Frontend Engineer", company: "Stripe", logo: "S", location: "Remote", type: "Full-time", salary: "$140k – $180k", category: "Engineering", tags: ["React", "TypeScript", "GraphQL"], featured: true, posted: "2d ago", applicants: 48 },
  { id: 2, title: "Product Designer", company: "Notion", logo: "N", location: "San Francisco, CA", type: "Full-time", salary: "$120k – $150k", category: "Design", tags: ["Figma", "UX Research", "Prototyping"], featured: true, posted: "1d ago", applicants: 91 },
  { id: 3, title: "Backend Engineer – Go", company: "Vercel", logo: "V", location: "Remote", type: "Full-time", salary: "$130k – $170k", category: "Engineering", tags: ["Go", "Kubernetes", "Postgres"], featured: false, posted: "3d ago", applicants: 33 },
  { id: 4, title: "Data Scientist", company: "Scale AI", logo: "A", location: "New York, NY", type: "Full-time", salary: "$150k – $190k", category: "Data", tags: ["Python", "PyTorch", "SQL"], featured: false, posted: "5d ago", applicants: 127 },
  { id: 5, title: "DevOps Engineer", company: "HashiCorp", logo: "H", location: "Remote", type: "Contract", salary: "$100 – $130/hr", category: "Engineering", tags: ["Terraform", "AWS", "Docker"], featured: false, posted: "1w ago", applicants: 22 },
  { id: 6, title: "Growth Marketing Manager", company: "Linear", logo: "L", location: "Remote", type: "Full-time", salary: "$110k – $140k", category: "Marketing", tags: ["SEO", "Analytics", "B2B SaaS"], featured: true, posted: "4d ago", applicants: 65 },
  { id: 7, title: "iOS Engineer", company: "Figma", logo: "F", location: "San Francisco, CA", type: "Full-time", salary: "$135k – $165k", category: "Engineering", tags: ["Swift", "SwiftUI", "Xcode"], featured: false, posted: "6d ago", applicants: 41 },
  { id: 8, title: "ML Infrastructure Engineer", company: "Anthropic", logo: "AI", location: "Remote", type: "Full-time", salary: "$160k – $210k", category: "Data", tags: ["Python", "CUDA", "Distributed Systems"], featured: true, posted: "2d ago", applicants: 88 },
  { id: 9, title: "Content Strategist", company: "Webflow", logo: "W", location: "Remote", type: "Part-time", salary: "$70k – $90k", category: "Marketing", tags: ["Copywriting", "SEO", "CMS"], featured: false, posted: "1w ago", applicants: 54 },
  { id: 10, title: "UX Researcher", company: "Loom", logo: "Lo", location: "Austin, TX", type: "Full-time", salary: "$100k – $130k", category: "Design", tags: ["User Interviews", "Usability Testing", "Miro"], featured: false, posted: "3d ago", applicants: 37 },
  { id: 11, title: "Engineering Manager", company: "Railway", logo: "R", location: "Remote", type: "Full-time", salary: "$160k – $200k", category: "Engineering", tags: ["Team Leadership", "System Design", "Agile"], featured: false, posted: "5d ago", applicants: 19 },
  { id: 12, title: "Finance Analyst", company: "Brex", logo: "B", location: "New York, NY", type: "Full-time", salary: "$95k – $120k", category: "Finance", tags: ["Excel", "SQL", "FP&A"], featured: false, posted: "2d ago", applicants: 72 },
];

const LOGO_COLORS = {
  S: "#635BFF", N: "#000000", V: "#000000", A: "#FF4405",
  H: "#1C1C1C", L: "#5E6AD2", F: "#F24E1E", AI: "#CC785C",
  W: "#4353FF", Lo: "#FF3D00", R: "#0F0F0F", B: "#F65B5B",
};

const CATEGORIES = ["All", "Engineering", "Design", "Data", "Marketing", "Finance"];
const JOB_TYPES = ["All Types", "Full-time", "Part-time", "Contract"];
const LOCATIONS = ["Anywhere", "Remote", "San Francisco, CA", "New York, NY", "Austin, TX"];

export default function JobPortal() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [jobType, setJobType] = useState("All Types");
  const [location, setLocation] = useState("Anywhere");
  const [saved, setSaved] = useState(new Set());
  const [activeJob, setActiveJob] = useState(null);
  const [applied, setApplied] = useState(new Set());

  const filtered = useMemo(() => {
    return JOBS.filter((j) => {
      const q = search.toLowerCase();
      const matchSearch = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.tags.some(t => t.toLowerCase().includes(q));
      const matchCat = category === "All" || j.category === category;
      const matchType = jobType === "All Types" || j.type === jobType;
      const matchLoc = location === "Anywhere" || j.location === location;
      return matchSearch && matchCat && matchType && matchLoc;
    });
  }, [search, category, jobType, location]);

  const featured = filtered.filter(j => j.featured);
  const regular = filtered.filter(j => !j.featured);

  const toggleSave = (id, e) => { e.stopPropagation(); setSaved(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; }); };
  const handleApply = (id) => { setApplied(s => new Set([...s, id])); };

  return (
    <div style={{ fontFamily: "'Inter', 'Helvetica Neue', sans-serif", background: "#F7F8FA", minHeight: "100vh", color: "#0D0F14" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #f1f1f1; } ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 3px; }
        input, select, button { font-family: inherit; }
        .job-card { transition: box-shadow 0.18s, transform 0.18s; cursor: pointer; }
        .job-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.10) !important; transform: translateY(-2px); }
        .pill { transition: background 0.14s, color 0.14s; }
        .pill:hover { opacity: 0.82; }
        .save-btn { transition: color 0.14s, transform 0.14s; }
        .save-btn:hover { transform: scale(1.18); }
        .apply-btn { transition: background 0.16s, transform 0.14s; }
        .apply-btn:hover:not(:disabled) { transform: translateY(-1px); }
        .cat-chip { transition: all 0.14s; cursor: pointer; }
        .cat-chip:hover { opacity: 0.82; }
        .search-wrap input:focus { outline: none; box-shadow: 0 0 0 2.5px #6366F1; border-color: transparent; }
        select:focus { outline: none; box-shadow: 0 0 0 2px #6366F1; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ background: "#fff", borderBottom: "1px solid #EAECF0", position: "sticky", top: 0, zIndex: 100, padding: "0 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#6366F1,#8B5CF6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" stroke="#fff" strokeWidth="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" stroke="#fff" strokeWidth="2"/></svg>
            </div>
            <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.5px" }}>TalentHive</span>
          </div>
          <div style={{ display: "flex", gap: 28, fontSize: 14, fontWeight: 500, color: "#6B7280" }}>
            {["Browse Jobs", "Companies", "Salaries", "Resources"].map(l => <a key={l} href="#" style={{ textDecoration: "none", color: "inherit" }}>{l}</a>)}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ padding: "8px 16px", borderRadius: 8, border: "1.5px solid #E5E7EB", background: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#374151" }}>Sign in</button>
            <button style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#6366F1,#8B5CF6)", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Post a Job</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #0D0F14 0%, #1E1B4B 100%)", padding: "64px 24px 80px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(99,102,241,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(139,92,246,0.12) 0%, transparent 50%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.4)", borderRadius: 999, padding: "5px 14px", fontSize: 12, fontWeight: 600, color: "#A5B4FC", marginBottom: 24, letterSpacing: 0.5 }}>
            ✦ {JOBS.length} JOBS AVAILABLE NOW
          </div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 800, color: "#fff", letterSpacing: "-1.5px", lineHeight: 1.12, marginBottom: 16 }}>
            Find work that<br /><span style={{ background: "linear-gradient(90deg,#818CF8,#C084FC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>actually excites you.</span>
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>Curated roles at the companies building what's next. No noise, no recruiter spam.</p>

          {/* SEARCH BAR */}
          <div className="search-wrap" style={{ display: "flex", gap: 8, background: "#fff", borderRadius: 14, padding: 6, boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>
            <div style={{ display: "flex", alignItems: "center", flex: 1, gap: 8, padding: "0 12px" }}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" stroke="#9CA3AF" strokeWidth="2"/><path d="m16.5 16.5 4 4" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/></svg>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Job title, skill, or company…" style={{ flex: 1, border: "none", fontSize: 15, color: "#0D0F14", background: "transparent", padding: "8px 0" }} />
            </div>
            <div style={{ width: 1, background: "#E5E7EB", margin: "8px 0" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "0 12px" }}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="#9CA3AF" strokeWidth="2"/><circle cx="12" cy="9" r="2.5" stroke="#9CA3AF" strokeWidth="2"/></svg>
              <select value={location} onChange={e => setLocation(e.target.value)} style={{ border: "none", fontSize: 15, color: "#374151", background: "transparent", padding: "8px 0", cursor: "pointer" }}>
                {LOCATIONS.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <button style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)", color: "#fff", border: "none", borderRadius: 10, padding: "0 28px", fontWeight: 700, fontSize: 15, cursor: "pointer", whiteSpace: "nowrap" }}>Search Jobs</button>
          </div>
          <div style={{ marginTop: 16, color: "#64748B", fontSize: 13 }}>Popular: <span style={{ color: "#A5B4FC", cursor: "pointer" }} onClick={() => setSearch("React")}>React</span> · <span style={{ color: "#A5B4FC", cursor: "pointer" }} onClick={() => setSearch("Python")}>Python</span> · <span style={{ color: "#A5B4FC", cursor: "pointer" }} onClick={() => setSearch("Designer")}>Designer</span> · <span style={{ color: "#A5B4FC", cursor: "pointer" }} onClick={() => setSearch("Remote")}>Remote</span></div>
        </div>
      </div>

      {/* STATS BAR */}
      <div style={{ background: "#fff", borderBottom: "1px solid #EAECF0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 24px", display: "flex", gap: 40, overflowX: "auto" }}>
          {[["12,400+", "Active Jobs"], ["4,200+", "Companies"], ["98%", "Satisfaction Rate"], ["3 days", "Avg. Response Time"]].map(([num, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "baseline", gap: 8, whiteSpace: "nowrap" }}>
              <span style={{ fontWeight: 800, fontSize: 20, color: "#6366F1" }}>{num}</span>
              <span style={{ fontSize: 13, color: "#6B7280" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {/* FILTERS ROW */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", flex: 1 }}>
            {CATEGORIES.map(c => (
              <button key={c} className="cat-chip" onClick={() => setCategory(c)} style={{ padding: "7px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600, border: "1.5px solid", borderColor: category === c ? "#6366F1" : "#E5E7EB", background: category === c ? "#6366F1" : "#fff", color: category === c ? "#fff" : "#6B7280" }}>{c}</button>
            ))}
          </div>
          <select value={jobType} onChange={e => setJobType(e.target.value)} style={{ padding: "8px 14px", borderRadius: 8, border: "1.5px solid #E5E7EB", fontSize: 13, fontWeight: 500, color: "#374151", background: "#fff", cursor: "pointer" }}>
            {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
          <div style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 500 }}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</div>
        </div>

        {/* FEATURED */}
        {featured.length > 0 && (
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: "#0D0F14" }}>Featured</span>
              <div style={{ flex: 1, height: 1, background: "#EAECF0" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
              {featured.map(job => <JobCard key={job.id} job={job} saved={saved} toggleSave={toggleSave} setActiveJob={setActiveJob} applied={applied} />)}
            </div>
          </div>
        )}

        {/* ALL JOBS */}
        {regular.length > 0 && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: "#0D0F14" }}>{featured.length > 0 ? "All Jobs" : "Results"}</span>
              <div style={{ flex: 1, height: 1, background: "#EAECF0" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 14 }}>
              {regular.map(job => <JobCard key={job.id} job={job} saved={saved} toggleSave={toggleSave} setActiveJob={setActiveJob} applied={applied} />)}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "#9CA3AF" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <div style={{ fontWeight: 700, fontSize: 18, color: "#374151", marginBottom: 6 }}>No jobs match your filters</div>
            <div style={{ fontSize: 14 }}>Try a different keyword or broaden your filters</div>
            <button onClick={() => { setSearch(""); setCategory("All"); setJobType("All Types"); setLocation("Anywhere"); }} style={{ marginTop: 20, padding: "10px 24px", borderRadius: 8, border: "none", background: "#6366F1", color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>Clear all filters</button>
          </div>
        )}
      </div>

      {/* JOB DETAIL MODAL */}
      {activeJob && (
        <div onClick={() => setActiveJob(null)} style={{ position: "fixed", inset: 0, background: "rgba(13,15,20,0.55)", backdropFilter: "blur(4px)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, maxWidth: 620, width: "100%", maxHeight: "85vh", overflow: "auto", boxShadow: "0 32px 80px rgba(0,0,0,0.25)" }}>
            <div style={{ padding: "28px 28px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{ width: 52, height: 52, borderRadius: 13, background: LOGO_COLORS[activeJob.logo] || "#6366F1", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, flexShrink: 0 }}>{activeJob.logo}</div>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px", lineHeight: 1.2 }}>{activeJob.title}</h2>
                    <div style={{ color: "#6B7280", fontSize: 14, marginTop: 3 }}>{activeJob.company} · {activeJob.location}</div>
                  </div>
                </div>
                <button onClick={() => setActiveJob(null)} style={{ background: "#F3F4F6", border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7280", flexShrink: 0 }}>✕</button>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
                <span style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{activeJob.type}</span>
                <span style={{ background: "#F0FDF4", color: "#16A34A", borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{activeJob.salary}</span>
                <span style={{ background: "#FFF7ED", color: "#C2410C", borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{activeJob.applicants} applicants</span>
              </div>
            </div>

            <div style={{ padding: "20px 28px" }}>
              <div style={{ background: "#F7F8FA", borderRadius: 12, padding: 18, marginBottom: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#6B7280", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>Skills Required</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {activeJob.tags.map(t => <span key={t} style={{ background: "#fff", border: "1.5px solid #E5E7EB", borderRadius: 6, padding: "5px 12px", fontSize: 13, fontWeight: 500, color: "#374151" }}>{t}</span>)}
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>About the Role</div>
              <p style={{ color: "#4B5563", fontSize: 14, lineHeight: 1.75, marginBottom: 14 }}>This is a fantastic opportunity to join a world-class team at <strong>{activeJob.company}</strong>. You'll work on high-impact projects, collaborate with brilliant minds, and shape the product roadmap from day one.</p>
              <p style={{ color: "#4B5563", fontSize: 14, lineHeight: 1.75 }}>We believe in giving engineers real ownership. You'll own features end-to-end, participate in architecture discussions, and contribute to a culture of engineering excellence.</p>
              <div style={{ fontWeight: 700, fontSize: 15, margin: "18px 0 10px" }}>What you'll do</div>
              {["Design, build, and maintain scalable systems", "Collaborate with cross-functional teams", "Mentor junior engineers and contribute to team culture", "Drive technical strategy and best practices", "Ship features that delight millions of users"].map(item => (
                <div key={item} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 14, color: "#4B5563" }}>
                  <span style={{ color: "#6366F1", marginTop: 2, flexShrink: 0 }}>✓</span>{item}
                </div>
              ))}
            </div>

            <div style={{ padding: "0 28px 28px", display: "flex", gap: 10 }}>
              <button className="apply-btn" onClick={() => handleApply(activeJob.id)} disabled={applied.has(activeJob.id)} style={{ flex: 1, padding: "13px 0", borderRadius: 10, border: "none", background: applied.has(activeJob.id) ? "#D1FAE5" : "linear-gradient(135deg,#6366F1,#8B5CF6)", color: applied.has(activeJob.id) ? "#059669" : "#fff", fontWeight: 700, fontSize: 15, cursor: applied.has(activeJob.id) ? "default" : "pointer" }}>
                {applied.has(activeJob.id) ? "✓ Application Sent" : "Apply Now"}
              </button>
              <button className="save-btn" onClick={(e) => toggleSave(activeJob.id, e)} style={{ padding: "13px 18px", borderRadius: 10, border: "1.5px solid #E5E7EB", background: saved.has(activeJob.id) ? "#FFF7ED" : "#fff", cursor: "pointer", fontSize: 18 }}>{saved.has(activeJob.id) ? "🔖" : "🤍"}</button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ background: "#0D0F14", color: "#64748B", textAlign: "center", padding: "28px 24px", marginTop: 40, fontSize: 13 }}>
        <div style={{ fontWeight: 700, color: "#A5B4FC", marginBottom: 6 }}>TalentHive</div>
        <div>© 2026 TalentHive Inc. · Built with ♥ for job seekers everywhere</div>
      </footer>
    </div>
  );
}

function JobCard({ job, saved, toggleSave, setActiveJob, applied }) {
  return (
    <div className="job-card" onClick={() => setActiveJob(job)} style={{ background: "#fff", borderRadius: 14, padding: "20px", border: job.featured ? "1.5px solid #C7D2FE" : "1.5px solid #F1F3F5", boxShadow: job.featured ? "0 4px 16px rgba(99,102,241,0.08)" : "0 2px 8px rgba(0,0,0,0.04)", position: "relative", display: "flex", flexDirection: "column", gap: 14 }}>
      {job.featured && <div style={{ position: "absolute", top: 16, right: 16, background: "linear-gradient(135deg,#6366F1,#8B5CF6)", color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 6, padding: "3px 8px", letterSpacing: 0.5, textTransform: "uppercase" }}>Featured</div>}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{ width: 46, height: 46, borderRadius: 12, background: LOGO_COLORS[job.logo] || "#6366F1", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, flexShrink: 0 }}>{job.logo}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: "#0D0F14", lineHeight: 1.3, paddingRight: job.featured ? 72 : 0 }}>{job.title}</div>
          <div style={{ color: "#6B7280", fontSize: 13, marginTop: 2 }}>{job.company}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {job.tags.map(t => <span key={t} className="pill" style={{ background: "#F1F5FE", color: "#4F46E5", borderRadius: 5, padding: "3px 9px", fontSize: 11.5, fontWeight: 600 }}>{t}</span>)}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: 12, fontSize: 12.5, color: "#6B7280" }}>
          <span>📍 {job.location}</span>
          <span>🕐 {job.type}</span>
        </div>
        <span style={{ fontWeight: 700, fontSize: 13, color: "#059669" }}>{job.salary}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #F1F3F5", paddingTop: 12 }}>
        <div style={{ fontSize: 12, color: "#9CA3AF" }}>Posted {job.posted} · {job.applicants} applicants</div>
        <button className="save-btn" onClick={(e) => toggleSave(job.id, e)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 17, padding: 0 }}>
          {applied.has(job.id) ? "✅" : saved.has(job.id) ? "🔖" : "🤍"}
        </button>
      </div>
    </div>
  );
}