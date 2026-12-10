"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import aboutData from "@/data/about.json";
import techData from "@/data/techstack.json";
import skillsData from "@/data/skills.json";
import commitsData from "@/data/commits.json";
import projectsData from "@/data/projects.json";
import eduExpData from "@/data/edu-exp.json";
import { IntroSequence } from "@/components/IntroSequence";
import { TypewriterText } from "@/components/TypewriterText";
import { playPipSound } from "@/lib/audio";

const MAIN_TABS = [
  { id: "about", label: "ABOUT", mobileLabel: "ABOUT" },
  { id: "projects", label: "PROJECTS", mobileLabel: "PROJECTS" },
  { id: "edu-exp", label: "EDU & EXP", mobileLabel: "EDU/EXP" },
] as const;

type MainTab = (typeof MAIN_TABS)[number]["id"];

const ABOUT_SUBTABS = [
  { id: "about-me", label: "ABOUT ME" },
  { id: "tech-stack", label: "TECH STACK" },
  { id: "skills", label: "SKILLS" },
] as const;

type AboutSubtab = (typeof ABOUT_SUBTABS)[number]["id"];

type SkillEntry = {
  id: string;
  category?: string;
  group?: string;
  name: string;
  status: string;
  summary: string;
  details: string;
};

function PortraitArt() {
  return (
    <svg
      className="portrait-art"
      viewBox="0 0 300 320"
      role="img"
      aria-labelledby="portrait-title portrait-desc"
    >
      <title id="portrait-title">Terminal schematic avatar placeholder</title>
      <desc id="portrait-desc">
        Geometric monochrome green line-art terminal figure marked as a
        replaceable avatar placeholder.
      </desc>
      <circle cx="150" cy="116" r="34" className="portrait-silhouette" />
      <path
        d="M94 218c6-34 28-52 56-52s50 18 56 52"
        className="portrait-silhouette"
      />
      <path
        d="M135 110h6m18 0h6M138 128c7 5 17 5 24 0"
        className="portrait-detail"
      />
      <text x="150" y="294" textAnchor="middle" className="portrait-caption">
        [AVATAR PLACEHOLDER]
      </text>
    </svg>
  );
}

function AboutMePanel({
  revealKey,
  audioEnabled,
}: {
  revealKey: string;
  audioEnabled: boolean;
}) {
  return (
    <div className="about-me-layout">
      <div className="portrait-column">
        <PortraitArt />
      </div>

      <div className="bio-column">
        <p className="panel-kicker">
          IDENTITY FILE / {aboutData.handle.toUpperCase()}
        </p>
        <h1 className="page-title">
          {aboutData.name}
          <span className="title-dot">.</span>
        </h1>
        <h2 className="page-subtitle">{aboutData.title}</h2>

        <TypewriterText paragraphs={aboutData.bio} revealKey={revealKey} />

        <div className="bio-readouts">
          <div>
            <span>LOCATION</span>
            <strong>{aboutData.location}</strong>
          </div>
          <div>
            <span>CURRENT FOCUS</span>
            <strong>{aboutData.focus}</strong>
          </div>
        </div>
      </div>
      <GitCommitPanel audioEnabled={audioEnabled} />
    </div>
  );
}

function SkillsPanel({
  dataset,
  mode,
  audioEnabled,
}: {
  dataset: SkillEntry[];
  mode: "tech" | "skills";
  audioEnabled: boolean;
}) {
  const categories =
    mode === "tech"
      ? ["All", "Frontend", "Backend", "AI/ML", "Tools"]
      : ["Hard Skills", "Soft Skills"];

  const [category, setCategory] = useState(categories[0]);
  const filtered = useMemo(
    () =>
      category === "All"
        ? dataset
        : dataset.filter(
            (item) => item.category === category || item.group === category
          ),
    [category, dataset]
  );

  const chooseCategory = (nextCategory: string) => {
    setCategory(nextCategory);
    playPipSound("tab", audioEnabled);
  };

  return (
    <div className="skills-screen">
      <div
        className="skills-category-nav"
        role="tablist"
        aria-label={mode === "tech" ? "Technology category" : "Skill type"}
      >
        {categories.map((item, index) => (
          <button
            key={item}
            type="button"
            role="tab"
            id={`${mode}-cat-${index}`}
            aria-selected={category === item}
            aria-controls={`${mode}-list-panel`}
            tabIndex={category === item ? 0 : -1}
            onClick={() => chooseCategory(item)}
          >
            {item.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="skills-grid" id={`${mode}-list-panel`}>
        {filtered.map((item) => (
          <div className="skill-tile" key={item.id}>
            <span className="skill-tile-name">{item.name}</span>
            {mode === "skills" && (
              <span className="skill-tile-detail">{item.summary}</span>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="empty-copy">NO RECORDS LOGGED IN THIS CATEGORY.</p>
        )}
      </div>
    </div>
  );
}

function GitCommitPanel({ audioEnabled }: { audioEnabled: boolean }) {
  const [selectedId, setSelectedId] = useState(String(commitsData[0]?.id ?? ""));
  const [mobileDetail, setMobileDetail] = useState(false);
  const selected =
    commitsData.find((item) => item.id === selectedId) ?? commitsData[0];
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const commitDays = useMemo(
    () => new Map(commitsData.map((item) => [item.dayIndex, item])),
    []
  );

  const moveSelection = (direction: number) => {
    const idx = commitsData.findIndex((item) => item.id === selectedId);
    const next = Math.max(0, Math.min(commitsData.length - 1, idx + direction));
    const item = commitsData[next];
    if (item) {
      setSelectedId(item.id);
      itemRefs.current[item.id]?.focus();
      itemRefs.current[item.id]?.scrollIntoView({ block: "nearest" });
      playPipSound("tick", audioEnabled);
    }
  };

  return (
    <div className={`commit-screen ${mobileDetail ? "mobile-detail-open" : ""}`}>
      <div className="commit-heatmap" aria-label="GitHub Raa210 commit activity">
        <div className="commit-header-row">
          <p className="panel-kicker">GITHUB LOG / Raa210</p>
          <a
            className="github-inline-link"
            href="https://github.com/Raa210"
            target="_blank"
            rel="noreferrer"
          >
            github.com/Raa210
          </a>
        </div>
        <div className="heatmap-grid">
          {Array.from({ length: 84 }, (_, index) => {
            const commit = commitDays.get(index);
            return (
              <button
                key={index}
                type="button"
                className={commit ? "heat-cell heat-active" : "heat-cell"}
                aria-label={commit ? `${commit.relativeDate}: ${commit.repo}, ${commit.message}` : "No commit recorded"}
                disabled={!commit}
                onClick={() => {
                  if (commit) setSelectedId(commit.id);
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="commit-workspace">
        <div
          className="commit-list"
          role="listbox"
          aria-label="GitHub public commits"
        >
          {commitsData.map((commit) => {
            const isSelected = selected?.id === commit.id;
            return (
              <button
                key={commit.id}
                type="button"
                ref={(node) => {
                  itemRefs.current[commit.id] = node;
                }}
                role="option"
                aria-selected={isSelected}
                className={`commit-row ${isSelected ? "selected" : ""}`}
                onMouseEnter={() => setSelectedId(commit.id)}
                onClick={() => {
                  setSelectedId(commit.id);
                  setMobileDetail(true);
                  playPipSound("tick", audioEnabled);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    moveSelection(1);
                  }
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    moveSelection(-1);
                  }
                  if (event.key === "Enter") {
                    setMobileDetail(true);
                  }
                  if (event.key === "Escape") {
                    setMobileDetail(false);
                  }
                }}
              >
                <span className="commit-hash">{commit.hash}</span>
                <span className="commit-message">{commit.message}</span>
                <span className="commit-date">{commit.relativeDate}</span>
              </button>
            );
          })}
        </div>

        <aside className="detail-readout commit-detail" aria-live="polite">
          <button
            className="back-to-list"
            type="button"
            onClick={() => setMobileDetail(false)}
          >
            BACK TO LIST
          </button>
          {selected && (
            <>
              <p className="panel-kicker">COMMIT / {selected.hash}</p>
              <h2 className="detail-heading">{selected.repo}</h2>
              <p className="detail-body">{selected.summary}</p>
              <dl className="commit-meta">
                <div>
                  <dt>REPOSITORY</dt>
                  <dd>{selected.repo.replace("Raa210/", "")}</dd>
                </div>
                <div>
                  <dt>BRANCH</dt>
                  <dd>{selected.branch}</dd>
                </div>
                <div>
                  <dt>DATE</dt>
                  <dd>{selected.relativeDate}</dd>
                </div>
              </dl>
              <div className="detail-links">
                <a href={selected.url} target="_blank" rel="noreferrer">
                  OPEN COMMIT ON GITHUB
                </a>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

function ProjectsPage({
  audioEnabled,
  onSelectPeriod,
}: {
  audioEnabled: boolean;
  onSelectPeriod: (period: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(projectsData[0]?.id ?? "");
  const [mobileDetail, setMobileDetail] = useState(false);
  const selected =
    projectsData.find((item) => item.id === selectedId) ?? projectsData[0];
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (selected) {
      onSelectPeriod(selected.period);
    }
  }, [selected, onSelectPeriod]);

  const move = (direction: number) => {
    const index = projectsData.findIndex((item) => item.id === selectedId);
    const next = Math.max(
      0,
      Math.min(projectsData.length - 1, index + direction)
    );
    const item = projectsData[next];
    if (item) {
      setSelectedId(item.id);
      itemRefs.current[item.id]?.focus();
      itemRefs.current[item.id]?.scrollIntoView({ block: "nearest" });
      playPipSound("tick", audioEnabled);
    }
  };

  return (
    <div
      className={`list-detail-layout ${mobileDetail ? "mobile-detail-open" : ""}`}
    >
      <section className="quest-list-panel" aria-label="Project list">
        <div className="list-panel-header">
          <span>PROJECT FILES</span>
          <span>{projectsData.length.toString().padStart(2, "0")} RECORDS</span>
        </div>
        <div className="quest-list" role="listbox" aria-label="Projects">
          {projectsData.map((project, index) => {
            const isSelected = selected?.id === project.id;
            return (
              <button
                key={project.id}
                type="button"
                ref={(node) => {
                  itemRefs.current[project.id] = node;
                }}
                role="option"
                aria-selected={isSelected}
                className={`quest-row ${isSelected ? "selected" : ""}`}
                onMouseEnter={() => setSelectedId(project.id)}
                onClick={() => {
                  setSelectedId(project.id);
                  setMobileDetail(true);
                  playPipSound("tick", audioEnabled);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    move(1);
                  }
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    move(-1);
                  }
                  if (event.key === "Enter") {
                    setMobileDetail(true);
                  }
                  if (event.key === "Escape") {
                    setMobileDetail(false);
                  }
                }}
              >
                <span className="quest-marker">{isSelected ? "■" : "□"}</span>
                <span className="quest-title">{project.title}</span>
                <span className="quest-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="quest-detail-panel"
        aria-live="polite"
        aria-label="Selected project details"
      >
        <button
          className="back-to-list"
          type="button"
          onClick={() => setMobileDetail(false)}
        >
          BACK TO LIST
        </button>
        {selected && (
          <>
            <div className="detail-topline">
              <span>PROJECT DOSSIER / {selected.id.toUpperCase()}</span>
              <span>{selected.period}</span>
            </div>
            <h1 className="page-title">{selected.title}</h1>
            <div className="detail-fields">
              <div>
                <span>ROLE</span>
                <strong>{selected.role}</strong>
              </div>
              <div>
                <span>STATUS</span>
                <strong>{selected.status}</strong>
              </div>
              <div>
                <span>PERIOD</span>
                <strong>{selected.period}</strong>
              </div>
            </div>
            <p className="quest-description">{selected.description}</p>
            <div className="objectives-block">
              <div className="objective-header">TECHNOLOGIES USED</div>
              <ul className="objective-list">
                {selected.tech.map((tech) => (
                  <li key={tech}>
                    <span aria-hidden="true">✓</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="detail-links">
              {selected.repoUrl ? (
                <a href={selected.repoUrl} target="_blank" rel="noreferrer">
                  OPEN REPOSITORY
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="disabled-link"
                  title="No repository URL set yet"
                >
                  REPO: PENDING
                </button>
              )}
              {selected.liveUrl ? (
                <a href={selected.liveUrl} target="_blank" rel="noreferrer">
                  OPEN LIVE DEMO
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="disabled-link"
                  title="No live URL set yet"
                >
                  LIVE: PENDING
                </button>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function EducationExperiencePage({
  audioEnabled,
  onSelectPeriod,
}: {
  audioEnabled: boolean;
  onSelectPeriod: (period: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(eduExpData[0]?.id ?? "");
  const [mobileDetail, setMobileDetail] = useState(false);
  const selected =
    eduExpData.find((item) => item.id === selectedId) ?? eduExpData[0];
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (selected) {
      onSelectPeriod(selected.period);
    }
  }, [selected, onSelectPeriod]);

  const orderedGroups = ["EXPERIENCE", "EDUCATION"] as const;

  const move = (direction: number) => {
    const index = eduExpData.findIndex((item) => item.id === selectedId);
    const next = Math.max(
      0,
      Math.min(eduExpData.length - 1, index + direction)
    );
    const item = eduExpData[next];
    if (item) {
      setSelectedId(item.id);
      itemRefs.current[item.id]?.focus();
      itemRefs.current[item.id]?.scrollIntoView({ block: "nearest" });
      playPipSound("tick", audioEnabled);
    }
  };

  return (
    <div
      className={`list-detail-layout edu-layout ${
        mobileDetail ? "mobile-detail-open" : ""
      }`}
    >
      <section
        className="quest-list-panel"
        aria-label="Education and experience list"
      >
        <div className="list-panel-header">
          <span>ACTIVE RECORDS</span>
          <span>{eduExpData.length.toString().padStart(2, "0")}</span>
        </div>

        <div
          className="quest-list"
          role="listbox"
          aria-label="Education and experience entries"
        >
          {orderedGroups.map((groupName) => {
            const entries = eduExpData.filter(
              (entry) => entry.category === groupName
            );
            if (entries.length === 0) return null;
            return (
              <div key={groupName} className="quest-group">
                <p className="quest-group-label" role="presentation">
                  {groupName}
                </p>
                {entries.map((entry) => {
                  const isSelected = selected?.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      ref={(node) => {
                        itemRefs.current[entry.id] = node;
                      }}
                      role="option"
                      aria-selected={isSelected}
                      className={`quest-row ${isSelected ? "selected" : ""}`}
                      onMouseEnter={() => setSelectedId(entry.id)}
                      onClick={() => {
                        setSelectedId(entry.id);
                        setMobileDetail(true);
                        playPipSound("tick", audioEnabled);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown") {
                          event.preventDefault();
                          move(1);
                        }
                        if (event.key === "ArrowUp") {
                          event.preventDefault();
                          move(-1);
                        }
                        if (event.key === "Enter") {
                          setMobileDetail(true);
                        }
                        if (event.key === "Escape") {
                          setMobileDetail(false);
                        }
                      }}
                    >
                      <span className="quest-marker">
                        {isSelected ? "■" : "□"}
                      </span>
                      <span className="quest-title">{entry.title}</span>
                      <span className="quest-index">
                        {entry.category.slice(0, 3)}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>

      <section
        className="quest-detail-panel"
        aria-live="polite"
        aria-label="Selected education or experience details"
      >
        <button
          className="back-to-list"
          type="button"
          onClick={() => setMobileDetail(false)}
        >
          BACK TO LIST
        </button>
        {selected && (
          <>
            <div className="detail-topline">
              <span>{selected.category} / DOSSIER</span>
              <span>{selected.period}</span>
            </div>
            <h1 className="page-title">{selected.title}</h1>
            <h2 className="organization-name">{selected.organization}</h2>
            <div className="detail-fields">
              <div>
                <span>RECORD TYPE</span>
                <strong>{selected.category}</strong>
              </div>
              <div>
                <span>PERIOD</span>
                <strong>{selected.period}</strong>
              </div>
            </div>
            <p className="quest-description">{selected.description}</p>
            <div className="objectives-block">
              <div className="objective-header">
                {selected.title.toUpperCase()} / OBJECTIVES
              </div>
              <ul className="objective-list">
                {selected.objectives.map((objective, index) => (
                  <li
                    key={index}
                    className={objective.optional ? "optional-objective" : ""}
                  >
                    <span aria-hidden="true">
                      {objective.done ? "✓" : "□"}
                    </span>
                    {objective.text}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default function Home() {
  const [mainTab, setMainTab] = useState<MainTab>("about");
  const [aboutSubtab, setAboutSubtab] = useState<AboutSubtab>("about-me");
  const [showIntro, setShowIntro] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [crtOn, setCrtOn] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [tabFlicker, setTabFlicker] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("");

  const mainTabIndex = MAIN_TABS.findIndex((tab) => tab.id === mainTab);
  const subIndex = ABOUT_SUBTABS.findIndex((tab) => tab.id === aboutSubtab);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setShowIntro(!reduced);
    setNow(new Date());
    const interval = window.setInterval(() => setNow(new Date()), 1000);

    const applyHash = () => {
      const raw = window.location.hash.replace(/^#/, "").toLowerCase();
      if (raw.startsWith("projects")) {
        setMainTab("projects");
      } else if (raw.startsWith("edu-exp")) {
        setMainTab("edu-exp");
      } else if (raw.startsWith("about/")) {
        setMainTab("about");
        const sub = raw.split("/")[1];
        if (
          sub === "about-me" ||
          sub === "tech-stack" ||
          sub === "skills"
        ) {
          setAboutSubtab(sub);
        }
      } else if (raw === "about") {
        setMainTab("about");
      }
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  const finishIntro = useCallback(() => setShowIntro(false), []);

  const selectMainTab = useCallback(
    (tab: MainTab) => {
      if (tab === mainTab) return;
      setMainTab(tab);
      setTransitionKey((key) => key + 1);
      setTabFlicker(true);
      window.setTimeout(() => setTabFlicker(false), 180);
      playPipSound("tab", audioEnabled);
      window.location.hash = tab;
    },
    [audioEnabled, mainTab]
  );

  const selectSubtab = useCallback(
    (tab: AboutSubtab) => {
      if (tab === aboutSubtab) return;
      setAboutSubtab(tab);
      setTransitionKey((key) => key + 1);
      playPipSound("tick", audioEnabled);
      window.location.hash = `about/${tab}`;
    },
    [aboutSubtab, audioEnabled]
  );

  const formattedDate = useMemo(
    () =>
      now
        ? new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })
            .format(now)
            .replaceAll("/", ".")
        : "--.--.----",
    [now]
  );

  const formattedTime = useMemo(
    () =>
      now
        ? new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(now)
        : "--:--:--",
    [now]
  );

  return (
    <>
      <div
        className={`crt-overlay ${crtOn ? "crt-enabled" : "crt-disabled"} ${tabFlicker ? "crt-tab-flicker" : ""}`}
        aria-hidden="true"
      />
      {showIntro && (
        <IntroSequence
          key={replayKey}
          audioEnabled={audioEnabled}
          onFinish={finishIntro}
        />
      )}

      <div className="device-shell" inert={showIntro}>
        <div className="device-frame">
          <nav
            className="pip-nav-bar"
            role="tablist"
            aria-label="Main portfolio sections"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                const next = MAIN_TABS[(mainTabIndex + 1) % MAIN_TABS.length];
                if (next) selectMainTab(next.id);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                const prev =
                  MAIN_TABS[
                    (mainTabIndex - 1 + MAIN_TABS.length) % MAIN_TABS.length
                  ];
                if (prev) selectMainTab(prev.id);
              }
            }}
          >
            <div className="pip-edge-left" aria-hidden="true" />
            <div className="pip-tabs-group">
              {MAIN_TABS.map((tab) => {
                const isActive = mainTab === tab.id;
                return (
                  <div
                    key={tab.id}
                    className={`pip-tab-slot ${isActive ? "is-active" : ""}`}
                  >
                    <button
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls="main-panel"
                      tabIndex={isActive ? 0 : -1}
                      className={`pip-tab ${isActive ? "active" : ""}`}
                      onClick={() => selectMainTab(tab.id)}
                    >
                      <span className="tab-label-desktop">{tab.label}</span>
                      <span className="tab-label-mobile">
                        {tab.mobileLabel}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="pip-edge-right" aria-hidden="true" />
          </nav>

          {mainTab === "about" && (
            <nav
              className="sub-tabs"
              role="tablist"
              aria-label="About subsections"
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  const next =
                    ABOUT_SUBTABS[(subIndex + 1) % ABOUT_SUBTABS.length];
                  if (next) selectSubtab(next.id);
                }
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  const prev =
                    ABOUT_SUBTABS[
                      (subIndex - 1 + ABOUT_SUBTABS.length) %
                        ABOUT_SUBTABS.length
                    ];
                  if (prev) selectSubtab(prev.id);
                }
              }}
            >
              {ABOUT_SUBTABS.map((tab) => {
                const isActive = aboutSubtab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`subtab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="about-panel"
                    tabIndex={isActive ? 0 : -1}
                    className={isActive ? "active" : ""}
                    onClick={() => selectSubtab(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          )}

          <main
            id="main-panel"
            role="tabpanel"
            aria-labelledby={`tab-${mainTab}`}
            className="content-viewport"
            key={`${mainTab}-${transitionKey}`}
          >
            {mainTab === "about" && (
              <div
                id="about-panel"
                role="tabpanel"
                aria-labelledby={`subtab-${aboutSubtab}`}
                className="about-content panel-slide"
              >
                {aboutSubtab === "about-me" && (
                  <AboutMePanel
                    revealKey={`${replayKey}-${transitionKey}`}
                    audioEnabled={audioEnabled}
                  />
                )}
                {aboutSubtab === "tech-stack" && (
                  <>
                    <h1 className="sr-only">Tech Stack</h1>
                    <SkillsPanel
                      dataset={techData as SkillEntry[]}
                      mode="tech"
                      audioEnabled={audioEnabled}
                    />
                  </>
                )}
                {aboutSubtab === "skills" && (
                  <>
                    <h1 className="sr-only">Hard and Soft Skills</h1>
                    <SkillsPanel
                      dataset={skillsData as SkillEntry[]}
                      mode="skills"
                      audioEnabled={audioEnabled}
                    />
                  </>
                )}
              </div>
            )}

            {mainTab === "projects" && (
              <div className="panel-slide">
                <ProjectsPage
                  audioEnabled={audioEnabled}
                  onSelectPeriod={setSelectedPeriod}
                />
              </div>
            )}

            {mainTab === "edu-exp" && (
              <div className="panel-slide">
                <EducationExperiencePage
                  audioEnabled={audioEnabled}
                  onSelectPeriod={setSelectedPeriod}
                />
              </div>
            )}
          </main>

          <footer className="device-footer">
            <div className="footer-cell">
              <span className="footer-label">{formattedDate}</span>
              <strong className="footer-val">{aboutData.location}</strong>
            </div>

            <div className="footer-cell">
              <span className="footer-label">{formattedTime}</span>
              <strong className="footer-val">
                {mainTab === "about"
                  ? `${ABOUT_SUBTABS[subIndex]?.label ?? "ABOUT"}`
                  : selectedPeriod || MAIN_TABS[mainTabIndex]?.label}
              </strong>
            </div>

            <div className="footer-cell footer-actions-cell">
              <button
                type="button"
                className="footer-toggle"
                aria-pressed={crtOn}
                onClick={() => setCrtOn((value) => !value)}
              >
                CRT: {crtOn ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                className="footer-toggle"
                aria-pressed={audioEnabled}
                onClick={() => setAudioEnabled((value) => !value)}
              >
                AUDIO: {audioEnabled ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                className="footer-toggle"
                onClick={() => {
                  setReplayKey((key) => key + 1);
                  setShowIntro(true);
                }}
              >
                REBOOT
              </button>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
