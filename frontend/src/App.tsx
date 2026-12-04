
import { useState } from "react";
import {
  Menu, Search, Plus, Home, Folder, History, Settings, HelpCircle,
  Bell, Mic, Image, Captions, WandSparkles, Clock3, Play,
  ChevronRight, Video, Sparkles, FileText, Download, Loader2,
  Clapperboard, CheckCircle2, AlertCircle, Film, PanelLeftClose
} from "lucide-react";
import "./App.css";

type Scene = {
  scene_id: number;
  narration: string;
  visual_prompt: string;
  caption: string;
};

type VideoScript = {
  title: string;
  topic: string;
  language: string;
  duration_seconds: number;
  scenes: Scene[];
};

const navigation = [
  { label: "Home", icon: Home },
  { label: "My projects", icon: Folder },
  { label: "History", icon: History },
];

const workflow = [
  { label: "Script Studio", icon: FileText, status: "available" },
  { label: "Voiceover", icon: Mic, status: "soon" },
  { label: "Visuals", icon: Image, status: "soon" },
  { label: "Captions", icon: Captions, status: "soon" },
  { label: "Render video", icon: Clapperboard, status: "soon" },
];

function App() {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("45");
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState("Home");
  const [script, setScript] = useState<VideoScript | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const generateScript = async () => {
    if (topic.trim().length < 5) {
      setError("Please enter a topic with at least 5 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setScript(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/scripts/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topic: topic.trim(),
            duration_seconds: Number(duration),
          }),
        }
      );

      if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || `Request failed (${response.status})`);
      }

      const data: VideoScript = await response.json();
      setScript(data);
      setMessage("Your script has been generated successfully.");
      setActivePage("Script Studio");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the backend. Check whether FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const selectPage = (page: string) => {
    if (page !== "Home" && page !== "Script Studio" && page !== "My projects" && page !== "History") {
      setMessage(`${page} is planned but has not been implemented yet.`);
      return;
    }
    setActivePage(page);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-area">
          <button className="icon-btn" aria-label="Menu">
            <Menu size={21} />
          </button>
          <div className="brand">
            <div className="brand-icon"><Play size={17} fill="white" /></div>
            <span>Hinglish<span className="brand-light">Studio</span></span>
          </div>
        </div>

        <div className="top-search">
          <Search size={18} />
          <input
            placeholder="Search your projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <kbd>⌘ K</kbd>
        </div>

        <div className="topbar-actions">
          <span className="local-status"><span /> LOCAL MODE</span>
          <button className="icon-btn" aria-label="Notifications"><Bell size={19} /></button>
          <div className="user-avatar">N</div>
        </div>
      </header>

      <aside className="sidebar">
        <button className="new-project-btn" onClick={() => {
          setActivePage("Home");
          setScript(null);
          setTopic("");
          setError("");
          setMessage("");
        }}>
          <Plus size={18} /> New video
        </button>

        <div className="nav-section">
          <div className="nav-label">WORKSPACE</div>
          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activePage === label ? "active" : ""}`}
              onClick={() => selectPage(label)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-divider" />

        <div className="nav-section">
          <div className="nav-label">CREATE</div>
          {workflow.map(({ label, icon: Icon, status }) => (
            <button
              key={label}
              className={`nav-item ${activePage === label ? "active" : ""}`}
              onClick={() => selectPage(label)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {status === "soon" && <span className="soon-dot" />}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="system-card">
            <div className="system-heading"><span className="system-dot" /> LOCAL PROCESSING</div>
            <p>Your content stays on your machine.</p>
          </div>
          <button className="nav-item"><Settings size={19} /><span>Settings</span></button>
          <button className="nav-item"><HelpCircle size={19} /><span>Help & support</span></button>
          <div className="sidebar-version">HINGLISH STUDIO · V1.0</div>
        </div>
      </aside>

      <main className="main-content">
        <div className="page-container">
          <div className="breadcrumbs">
            <span>Workspace</span><ChevronRight size={14} />
            <strong>{activePage}</strong>
          </div>

          {activePage === "Home" && (
            <>
              <section className="page-heading">
                <div>
                  <div className="eyebrow">YOUR VIDEO WORKSPACE</div>
                  <h1>Turn ideas into <span>explainers.</span></h1>
                  <p>Create short, engaging educational videos in Hinglish.</p>
                </div>
                <div className="heading-decoration"><Film size={34} /></div>
              </section>

              <section className="creation-panel">
                <div className="panel-topline">
                  <div className="panel-icon"><Sparkles size={17} /></div>
                  <span>NEW VIDEO</span>
                  <div className="panel-line" />
                  <span className="step-indicator">STEP 01 / 05</span>
                </div>

                <h2>What are we explaining today?</h2>
                <p className="panel-description">
                  Start with a topic. We'll turn it into a structured Hinglish explainer script.
                </p>

                <label className="field-label">YOUR TOPIC</label>
                <textarea
                  className="topic-input"
                  placeholder="e.g. How does ChatGPT understand human language?"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  rows={3}
                />

                <div className="form-bottom">
                  <div className="duration-control">
                    <label className="field-label">VIDEO DURATION</label>
                    <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                      <option value="30">30 seconds</option>
                      <option value="45">45 seconds</option>
                      <option value="60">60 seconds</option>
                    </select>
                  </div>

                  <button className="generate-btn" onClick={generateScript} disabled={loading}>
                    {loading ? <Loader2 className="spin" size={18} /> : <WandSparkles size={18} />}
                    {loading ? "Generating script..." : "Generate script"}
                    {!loading && <ChevronRight size={18} />}
                  </button>
                </div>

                {error && <div className="feedback error"><AlertCircle size={17} />{error}</div>}
                {message && <div className="feedback success"><CheckCircle2 size={17} />{message}</div>}
              </section>

              <section className="workflow-section">
                <div className="section-heading">
                  <div>
                    <h2>Your production workflow</h2>
                    <p>Everything needed to create a complete explainer video.</p>
                  </div>
                </div>

                <div className="workflow-grid">
                  {workflow.map(({ label, icon: Icon, status }, index) => (
                    <button
                      className="workflow-card"
                      key={label}
                      onClick={() => selectPage(label)}
                    >
                      <div className="workflow-card-top">
                        <div className={`workflow-icon workflow-${index}`}><Icon size={21} /></div>
                        <span className={status === "available" ? "status-ready" : "status-soon"}>
                          {status === "available" ? "AVAILABLE" : "COMING SOON"}
                        </span>
                      </div>
                      <h3>{label}</h3>
                      <p>{[
                        "Create structured Hinglish narration and scenes.",
                        "Generate natural-sounding local voiceovers.",
                        "Prepare visuals for every scene.",
                        "Create synchronized subtitles.",
                        "Combine everything into a vertical MP4."
                      ][index]}</p>
                      <div className="card-link">{status === "available" ? "Open studio" : "In development"} <ChevronRight size={15} /></div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="projects-section">
                <div className="section-heading">
                  <div>
                    <h2>Recent projects</h2>
                    <p>Your generated videos and scripts will live here.</p>
                  </div>
                  <button className="text-button" onClick={() => selectPage("My projects")}>View all <ChevronRight size={16} /></button>
                </div>
                <div className="empty-state">
                  <div className="empty-state-icon"><Clapperboard size={27} /></div>
                  <h3>No projects yet</h3>
                  <p>Your first explainer starts with an idea above.</p>
                </div>
              </section>
            </>
          )}

          {activePage === "Script Studio" && (
            <section className="results-section">
              <div className="page-heading compact-heading">
                <div>
                  <div className="eyebrow">SCRIPT WORKSPACE</div>
                  <h1>Script <span>Studio</span></h1>
                  <p>Review the generated narration and scene breakdown.</p>
                </div>
                <button className="secondary-btn" onClick={() => setActivePage("Home")}><Plus size={17} /> New script</button>
              </div>

              {script ? (
                <>
                  <div className="script-summary">
                    <div>
                      <div className="eyebrow">GENERATED SCRIPT</div>
                      <h2>{script.title}</h2>
                      <p>{script.topic}</p>
                    </div>
                    <div className="script-meta">
                      <span>{script.duration_seconds}s</span>
                      <span>{script.language}</span>
                      <span>{script.scenes.length} scenes</span>
                    </div>
                  </div>

                  <div className="scene-list">
                    {script.scenes.map((scene) => (
                      <article className="scene-card" key={scene.scene_id}>
                        <div className="scene-header">
                          <span className="scene-number">SCENE {String(scene.scene_id).padStart(2, "0")}</span>
                          <span className="scene-label">SCRIPT READY</span>
                        </div>
                        <div className="scene-content">
                          <div className="scene-block">
                            <div className="scene-field-label"><Mic size={15} /> NARRATION</div>
                            <p>{scene.narration}</p>
                          </div>
                          <div className="scene-block">
                            <div className="scene-field-label"><Image size={15} /> VISUAL PROMPT</div>
                            <p>{scene.visual_prompt}</p>
                          </div>
                          <div className="scene-block">
                            <div className="scene-field-label"><Captions size={15} /> CAPTION</div>
                            <p>{scene.caption}</p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                <div className="empty-state large-empty">
                  <FileText size={34} />
                  <h3>No script generated yet</h3>
                  <p>Go to Home and enter a topic to generate your first script.</p>
                  <button className="generate-btn" onClick={() => setActivePage("Home")}>Create a script <ChevronRight size={17} /></button>
                </div>
              )}
            </section>
          )}

          {(activePage === "My projects" || activePage === "History") && (
            <section className="results-section">
              <div className="page-heading compact-heading">
                <div>
                  <div className="eyebrow">YOUR WORKSPACE</div>
                  <h1>{activePage}</h1>
                  <p>Your saved projects will appear here as project storage is implemented.</p>
                </div>
              </div>
              <div className="empty-state large-empty">
                <Folder size={34} />
                <h3>Nothing here yet</h3>
                <p>Project saving and history are planned for a later stage.</p>
                <button className="generate-btn" onClick={() => setActivePage("Home")}>Create a video <ChevronRight size={17} /></button>
              </div>
            </section>
          )}

          <footer className="app-footer">
            <span>HINGLISH STUDIO</span>
            <span>LOCAL-FIRST VIDEO CREATION</span>
            <span>BUILT FOR CREATORS</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
