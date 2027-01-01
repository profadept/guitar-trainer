"use strict";
if (document.documentElement.dataset.gtAssets === "pending" &&
    document.querySelectorAll("link[data-gt-multi-css]").length === 4 && Array.from(document.querySelectorAll("link[data-gt-multi-css]")).every(link => link.dataset.gtCssState === "loaded" && link.sheet) &&
    document.getElementById("gt-writer-source")?.dataset.gtLegacyState === "verified" && document.getElementById("gt-writer-source").textContent.length > 0) {
  document.getElementById("gt-multi-asset-status").remove();
  document.getElementById("gt-multi-asset-guard").remove();
  delete document.documentElement.dataset.gtAssets;
"use strict";
var __GT_V8_REFERENCE_BUNDLE__ = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target2, all) => {
    for (var name in all)
      __defProp(target2, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/main.mjs
  var main_exports = {};
  __export(main_exports, {
    CHORDS: () => CHORDS,
    CORRECTIVE_STAGES: () => CORRECTIVE_STAGES,
    ENGINES: () => ENGINES,
    FULL_F_RETENTION: () => FULL_F_RETENTION,
    FULL_F_STAGES: () => FULL_F_STAGES,
    KEYS: () => KEYS,
    M735_LESSONS: () => M735_LESSONS,
    M735_TRACKS: () => M735_TRACKS,
    SOLFEGE_NOTES: () => SOLFEGE_NOTES,
    SOLFEGE_STAGES: () => SOLFEGE_STAGES,
    WARMUPS: () => WARMUPS,
    backupStatusContents: () => backupStatusContents,
    backupStatusMarkup: () => backupStatusMarkup,
    bindLegacyState: () => bindLegacyState,
    buildCoachingReport: () => buildCoachingReport,
    coachingOverviewMarkup: () => coachingOverviewMarkup,
    coachingReportText: () => coachingReportText,
    correctionCue: () => correctionCue,
    createAssessment: () => createAssessment,
    createBackupControls: () => createBackupControls,
    createBackupExport: () => createBackupExport,
    createBackups: () => createBackups,
    createDailyObservation: () => createDailyObservation,
    createDailyPlanner: () => createDailyPlanner,
    createExerciseGuide: () => createExerciseGuide,
    createExerciseResolver: () => createExerciseResolver,
    createGuidedLifecycle: () => createGuidedLifecycle,
    createGuidedResultRenderer: () => createGuidedResultRenderer,
    createGuidedTaskRenderer: () => createGuidedTaskRenderer,
    createLegacyAssessment: () => createLegacyAssessment,
    createLegacyGates: () => createLegacyGates,
    createLegacyLog: () => createLegacyLog,
    createLegacyNotifications: () => createLegacyNotifications,
    createLegacyPlanning: () => createLegacyPlanning,
    createLegacyPracticeActions: () => createLegacyPracticeActions,
    createLegacyRenderCoordination: () => createLegacyRenderCoordination,
    createLegacyRepertoireActions: () => createLegacyRepertoireActions,
    createLegacyTodayActions: () => createLegacyTodayActions,
    createLessons: () => createLessons,
    createListeningPractice: () => createListeningPractice,
    createMetronome: () => createMetronome,
    createNavigation: () => createNavigation,
    createOptionalWorkflow: () => createOptionalWorkflow,
    createPlanControls: () => createPlanControls,
    createPlayback: () => createPlayback,
    createPracticeLocks: () => createPracticeLocks,
    createPracticeResults: () => createPracticeResults,
    createPracticeStore: () => createPracticeStore,
    createPracticeSummary: () => createPracticeSummary,
    createPracticeTimer: () => createPracticeTimer,
    createProgressMetrics: () => createProgressMetrics,
    createProgressScreen: () => createProgressScreen,
    createProgressStatistics: () => createProgressStatistics,
    createProgression: () => createProgression,
    createSettingsScreen: () => createSettingsScreen,
    createSkillsScreen: () => createSkillsScreen,
    createSongPractice: () => createSongPractice,
    createSongsScreen: () => createSongsScreen,
    createStateLoader: () => createStateLoader,
    createStateOwner: () => createStateOwner,
    createStorageCoordination: () => createStorageCoordination,
    createTechnique: () => createTechnique,
    createTimerCoordination: () => createTimerCoordination,
    createTodayScreen: () => createTodayScreen,
    createWeeklyPlans: () => createWeeklyPlans,
    describeBackupStatus: () => describeBackupStatus,
    downloadBrowserFile: () => downloadBrowserFile,
    escapeMarkup: () => escapeMarkup,
    freshEng: () => freshEng,
    freshPair: () => freshPair,
    freshState: () => freshState,
    importOptional: () => importOptional,
    initializeCore: () => initializeCore,
    localDateStamp: () => localDateStamp,
    mountBackupRestoreNotice: () => mountBackupRestoreNotice,
    mountStartupRecovery: () => mountStartupRecovery,
    pairsForKey: () => pairsForKey,
    parseOptional: () => parseOptional,
    parseSongStatusAction: () => parseSongStatusAction,
    pickingSequence: () => pickingSequence,
    renderChord: () => renderChord,
    reportPeriod: () => reportPeriod,
    requestPersistentStorage: () => requestPersistentStorage,
    solfegeStage: () => solfegeStage,
    splitStages: () => splitStages,
    startApplication: () => startApplication,
    startWriterGate: () => startWriterGate,
    timedStage: () => timedStage
  });

  // src/storage/writer-lease.mjs
  var WRITER_LOCK = "guitar-trainer:gt4:writer";
  function createWriterLease({
    getLocks,
    delay = (ms2) => new Promise((resolve) => setTimeout(resolve, ms2)),
    onLost = () => {
    }
  }) {
    let status2 = "idle";
    let release = null;
    function attempt(manager) {
      return new Promise((resolve) => {
        let called = false;
        let granted = false;
        function failed() {
          if (granted && status2 === "owned") {
            status2 = "lost";
            release = null;
            try {
              onLost();
            } catch {
            }
          }
          resolve("failed");
        }
        try {
          const request = manager.request(
            WRITER_LOCK,
            { mode: "exclusive", ifAvailable: true },
            (lock) => {
              called = true;
              if (status2 !== "waiting") {
                resolve("retired");
                return;
              }
              if (!lock) {
                resolve("busy");
                return;
              }
              granted = true;
              const hold = new Promise((done) => {
                release = done;
              });
              status2 = "owned";
              resolve("owned");
              return hold;
            }
          );
          Promise.resolve(request).then(() => {
            if (!called || granted && status2 === "owned") failed();
          }, failed);
        } catch {
          failed();
        }
      });
    }
    async function acquire() {
      if (status2 !== "idle") return status2;
      status2 = "waiting";
      let manager;
      try {
        manager = getLocks();
      } catch {
      }
      if (!manager || typeof manager.request !== "function") {
        status2 = "unavailable";
        return status2;
      }
      for (const wait of [0, 100, 250]) {
        if (wait) await delay(wait);
        if (status2 !== "waiting") return status2;
        const result2 = await attempt(manager);
        if (status2 !== "waiting") return status2;
        if (result2 !== "busy") {
          status2 = "failed";
          return status2;
        }
      }
      status2 = "busy";
      return status2;
    }
    function retire() {
      status2 = "retired";
      const done = release;
      release = null;
      if (done) done();
    }
    function assertOwned() {
      if (status2 !== "owned")
        throw Error("This app no longer owns practice storage. Reopen the app before saving.");
    }
    return {
      acquire,
      retire,
      assertOwned,
      get status() {
        return status2;
      },
      get owned() {
        return status2 === "owned";
      }
    };
  }

  // src/ui/writer-gate.mjs
  function startWriterGate({ document, window, getLocks, getStorage, launch }) {
    const root = document.documentElement;
    root.dataset.gtWriterStatus = "waiting";
    const shell = Array.from(document.body.children).filter((el) => el.tagName !== "SCRIPT").map((el) => {
      const original = { el, style: el.getAttribute("style"), inert: el.hasAttribute("inert") };
      el.style.setProperty("display", "none", "important");
      el.inert = true;
      return original;
    });
    const panel = document.createElement("main");
    panel.id = "gt-writer-gate";
    panel.style.cssText = "max-width:30rem;margin:2rem auto;padding:1rem;overflow-wrap:anywhere;";
    function element2(tag, text) {
      const el = document.createElement(tag);
      el.textContent = text;
      panel.append(el);
      return el;
    }
    function button2(id2, label) {
      const el = element2("button", label);
      el.id = id2;
      el.type = "button";
      el.className = "coach-secondary coach-full";
      el.style.marginTop = "0.75rem";
      return el;
    }
    const title = element2("h1", "Opening saved practice");
    title.tabIndex = -1;
    const detail = element2("p", "Checking exclusive access to your saved practice\u2026");
    const retry = button2("gt-writer-retry", "Retry startup");
    const raw = button2("gt-writer-download", "Download emergency copy");
    retry.hidden = true;
    raw.hidden = true;
    retry.disabled = true;
    raw.disabled = true;
    const status2 = element2("p", "");
    status2.setAttribute("role", "status");
    status2.id = "gt-writer-message";
    document.body.append(panel);
    let launched = false;
    function blocked(reason) {
      root.dataset.gtWriterStatus = "blocked";
      title.textContent = reason === "busy" ? "Guitar Trainer is open elsewhere" : "Practice storage access is paused";
      detail.textContent = reason === "busy" ? "Another browser tab or installed app window has write access. Finish and save your practice there, close that window, then retry here." : "Exclusive write access could not be established. Reopen in a supported browser on HTTPS or localhost. Practice and backup replacement are paused.";
      retry.hidden = false;
      raw.hidden = false;
      retry.disabled = false;
      raw.disabled = false;
      if (!launched) document.body.replaceChildren(panel);
      else {
        for (const child of Array.from(document.body.children)) {
          if (child === panel || child.tagName === "SCRIPT") continue;
          child.inert = true;
          child.style.setProperty("display", "none", "important");
        }
        document.body.append(panel);
      }
      status2.textContent = "Do not clear site data. A raw emergency copy is read-only and may contain different revisions if another app is saving.";
      title.focus();
    }
    const lease = createWriterLease({ getLocks, onLost: () => blocked("lost") });
    retry.addEventListener("click", () => {
      if (root.dataset.gtWriterStatus === "blocked") window.location.reload();
    });
    raw.addEventListener("click", () => {
      if (root.dataset.gtWriterStatus !== "blocked") return;
      try {
        const storage = getStorage();
        const captured = (/* @__PURE__ */ new Date()).toISOString();
        const copy2 = {
          format: "guitar-trainer-raw-recovery-1",
          captured,
          origin: window.location.origin,
          storage: { gt4: storage.getItem("gt4"), gt4pending: storage.getItem("gt4pending") }
        };
        const url = window.URL.createObjectURL(
          new window.Blob([JSON.stringify(copy2, null, 2)], { type: "application/json" })
        );
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "guitar-trainer-emergency-" + captured.slice(0, 10).replaceAll("-", "") + ".json";
        document.body.append(anchor);
        try {
          anchor.click();
        } finally {
          anchor.remove();
          window.setTimeout(() => window.URL.revokeObjectURL(url), 1e3);
        }
        status2.textContent = "Emergency download requested. Verify the file is saved; keep it private. Prefer a normal backup from the owning app.";
      } catch {
        status2.textContent = "Emergency download failed or storage is unreadable. Retry without clearing site data.";
      }
    });
    window.addEventListener("pagehide", (event) => {
      if (event.isTrusted && !launched) lease.retire();
    });
    window.addEventListener("pageshow", (event) => {
      if (event.isTrusted && event.persisted) window.location.reload();
    });
    void lease.acquire().then((result2) => {
      if (result2 !== "owned" || !lease.owned) {
        if (lease.status !== "retired") blocked(result2);
        return;
      }
      launched = true;
      panel.remove();
      for (const { el, style, inert } of shell) {
        if (style === null) el.removeAttribute("style");
        else el.setAttribute("style", style);
        el.inert = inert;
      }
      try {
        launch();
        if (document.getElementById("gt-startup-recovery"))
          root.dataset.gtWriterStatus = "recovery";
        else if (root.dataset.gtWriterStatus !== "ready") {
          lease.retire();
          blocked("failed");
        }
      } catch {
        lease.retire();
        blocked("failed");
      } finally {
        window.addEventListener("pagehide", (event) => {
          if (!event.isTrusted) return;
          lease.retire();
          document.body.inert = true;
          root.dataset.gtWriterStatus = "retired";
        });
      }
    }).catch(() => {
      if (lease.status !== "retired") blocked("failed");
    });
    return lease;
  }

  // src/music/reference.mjs
  var CHORDS = {
    G: "320003",
    C: "x32010",
    D: "xx0232",
    Em: "022000",
    F: "xx3211",
    Am: "x02210",
    A: "x02220",
    E: "022100",
    Dm: "xx0231",
    B7: "x21202"
  };
  var KEYS = [
    { id: "G", track: "A", loop: ["G", "C", "D", "Em"] },
    { id: "C", track: "A", loop: ["C", "F", "G", "Am"] },
    { id: "D", track: "B", loop: ["D", "G", "A", "Em"] },
    { id: "A", track: "B", loop: ["A", "D", "E", "Dm"] },
    { id: "E", track: "B", loop: ["E", "A", "B7", "Am"] }
  ];
  var ENGINES = [
    { n: 1, name: "Modern worship", sig: "4/4", pat: "\u2193 \u2193\u2191 \u2193 \u2193\u2191" },
    { n: 2, name: "Sunday march", sig: "4/4", pat: "\u2193 \u2193 \u2193\u2191 \u2193\u2191" },
    {
      n: 3,
      name: "Hymn engine",
      sig: "3/4",
      pat: "\u2193 \u2193\u2191 \u2193\u2191",
      note: "Hit beat 1 hard \xB7 metronome in 3"
    },
    {
      n: 4,
      name: "Nigerian syncopation",
      sig: "4/4",
      pat: "\u2193 \u2193\u2191 \xD7\u2191 \u2193\u2191",
      note: "\xD7 = muted/ghost"
    },
    { n: 5, name: "Minor anchor", sig: "4/4", pat: "\u2193\u2191 \u2193\u2191 \u2193 \u2193" },
    {
      n: 6,
      name: "6/8 worship sway",
      sig: "6/8",
      pat: "\u2193 _ \u2193 \u2193 _ \u2193",
      note: "Counts 1-6 \xB7 felt in 2 \xB7 accents beats 1 & 4 \xB7 _ = silent count"
    },
    {
      n: 7,
      name: "16th-note praise",
      sig: "4/4",
      pat: "\u2193 \u2193\u2191\u2193\u2191 \u2193 \u2193\u2191\u2193\u2191"
    },
    {
      n: 8,
      name: "Highlife primer",
      sig: "4/4",
      pat: "\u2193 \xD7 \u2191 \u2193\u2191",
      note: "\xD7 = mute-chop"
    }
  ];
  var WARMUPS = [
    {
      name: "1-2-3-4 calibration",
      desc: "Up and down the neck, all strings. Strict alternate picking.",
      sec: 120
    },
    {
      name: "Ninja: index-middle",
      desc: "Index-middle crosses up and down the fretboard.",
      sec: 120
    },
    { name: "Ninja: middle-ring", desc: "Middle-ring crosses up and down the fretboard.", sec: 120 },
    { name: "Ninja: ring-pinky", desc: "Ring-pinky crosses up and down the fretboard.", sec: 120 },
    {
      name: "Rubber-stamp: E string",
      desc: "Root on low E, run the major scale shape chromatically up then down.",
      sec: 120
    },
    {
      name: "Rubber-stamp: A string",
      desc: "Root on A, run the major scale shape chromatically up then down.",
      sec: 120
    },
    {
      name: "Rubber-stamp: D string",
      desc: "Root on D, run the major scale shape chromatically up then down.",
      sec: 120
    },
    {
      name: "Rubber-stamp: G string",
      desc: "Root on G, run the major scale shape chromatically up then down.",
      sec: 120
    },
    {
      name: "Arpeggio / picking",
      desc: "Hold a chord (G, C, D, Em...). Pick strings individually to the metronome. Free to vary the pattern \u2014 low-to-high, double-picking, bass-then-top-3, etc.",
      sec: 180
    },
    {
      name: "Em minor pentatonic",
      desc: "Open-position box shape: E(open,3) A(open,2) D(open,2) G(open,2) B(open,3) e(open,3). Same 5 notes as G major pentatonic \u2014 works over your G loop.",
      sec: 180
    }
  ];

  // src/music/pairs.mjs
  function pairsForKey(k) {
    var p = [], L = k.loop;
    for (var i = 0; i < L.length; i++) {
      p.push(L[i] + "\u2192" + L[(i + 1) % L.length]);
    }
    return p;
  }

  // src/core/state-defaults.mjs
  function freshPair() {
    return {
      curBpm: 45,
      curStreak: 0,
      bestPassed: 0,
      curLevel: null,
      lastLevel: 2,
      bonus: {},
      sprintBest: 0,
      sprintDate: null,
      sprintMark: null
    };
  }
  function freshEng() {
    return { curBpm: 60, curStreak: 0, bestPassed: 0 };
  }
  function freshState() {
    var s = {
      chords: {},
      pairs: {},
      engines: {},
      songs: [],
      log: [],
      lastDay: null,
      streak: 0,
      total: 0
    };
    KEYS.forEach(function(k) {
      s.chords[k.id] = {};
      k.loop.forEach(function(c) {
        s.chords[k.id][c] = false;
      });
      s.pairs[k.id] = {};
      pairsForKey(k).forEach(function(p) {
        s.pairs[k.id][p] = freshPair();
      });
      s.engines[k.id] = {};
      ENGINES.forEach(function(en) {
        s.engines[k.id][en.n] = freshEng();
      });
    });
    return s;
  }

  // src/core/state-owner.mjs
  function createStateOwner(initialState) {
    let current = initialState;
    return {
      get: () => current,
      replace(next) {
        current = next;
      }
    };
  }
  function bindLegacyState(target2, owner) {
    if ("state" in target2) throw Error("Legacy state binding already exists");
    Object.defineProperty(target2, "state", {
      enumerable: true,
      configurable: false,
      get: owner.get,
      set: owner.replace
    });
  }

  // src/storage/state-loader.mjs
  function createStateLoader({ todayKey, unlockStreak, random = Math.random }) {
    function migratePair(pair2) {
      if (pair2 && typeof pair2.curStreak === "number") {
        if (typeof pair2.curBpm !== "number") pair2.curBpm = 45;
        if (typeof pair2.bestPassed !== "number") pair2.bestPassed = 0;
        if (typeof pair2.sprintBest !== "number") pair2.sprintBest = 0;
        if (pair2.sprintDate === void 0) pair2.sprintDate = null;
        if (pair2.sprintMark === void 0) pair2.sprintMark = null;
        if (pair2.curLevel === void 0) pair2.curLevel = null;
        if (typeof pair2.lastLevel !== "number") pair2.lastLevel = 2;
        if (!pair2.bonus || typeof pair2.bonus !== "object") pair2.bonus = {};
        return pair2;
      }
      const next = freshPair();
      if (pair2 && typeof pair2.bpm === "number") next.curBpm = pair2.bpm;
      if (pair2 && typeof pair2.streak === "number") next.curStreak = pair2.streak;
      if (pair2 && pair2.streak >= unlockStreak && typeof pair2.bpm === "number")
        next.bestPassed = pair2.bpm;
      return next;
    }
    function migrateEng(engine) {
      if (engine && typeof engine.curStreak === "number") {
        if (typeof engine.curBpm !== "number") engine.curBpm = 60;
        if (typeof engine.bestPassed !== "number") engine.bestPassed = 0;
        return engine;
      }
      return freshEng();
    }
    function migrateSong(song) {
      if (!song || typeof song !== "object") return;
      if (typeof song.id !== "string") song.id = "s" + random().toString(36).slice(2, 9);
      if (typeof song.name !== "string") song.name = "(untitled)";
      if (typeof song.key !== "string") song.key = "";
      if (typeof song.chords !== "string") song.chords = "";
      if (typeof song.mins !== "number" || Number.isNaN(song.mins) || song.mins < 0) song.mins = 0;
      if (typeof song.strum !== "string") song.strum = "";
      if (!["learning", "comfortable", "ready"].includes(song.status)) song.status = "learning";
      if (typeof song.todayCount !== "number" || song.todayCount < 0) song.todayCount = 0;
      if (typeof song.countDay !== "string") song.countDay = null;
      if (typeof song.totalCount !== "number" || song.totalCount < 0) song.totalCount = 0;
      const day2 = todayKey();
      if (song.countDay !== day2) {
        song.todayCount = 0;
        song.countDay = day2;
      }
    }
    function isRecord(value) {
      return value !== null && typeof value === "object" && !Array.isArray(value);
    }
    function recognizable(state) {
      if (!isRecord(state)) return false;
      if (!["chords", "pairs", "engines", "log", "songs", "streak", "total", "lastDay"].some(
        (key) => Object.prototype.hasOwnProperty.call(state, key)
      ))
        return false;
      if (Object.prototype.hasOwnProperty.call(state, "log") && (!Array.isArray(state.log) || state.log.some((record) => !isRecord(record) || typeof record.type !== "string")))
        return false;
      for (const key of ["chords", "pairs", "engines"]) {
        if (state[key] == null) continue;
        if (!isRecord(state[key])) return false;
        if (Object.values(state[key]).some((value) => value != null && !isRecord(value)))
          return false;
      }
      if (state.coach != null && (!isRecord(state.coach) || state.coach.version !== 1 || !isRecord(state.coach.pairs) || !Array.isArray(state.coach.unlockedKeys)))
        return false;
      return true;
    }
    function migrateState(state) {
      if (!state.chords) state.chords = {};
      if (!state.pairs) state.pairs = {};
      if (!state.engines) state.engines = {};
      if (!state.log) state.log = [];
      if (typeof state.streak !== "number") state.streak = 0;
      if (typeof state.total !== "number") state.total = 0;
      for (const key of KEYS) {
        const id2 = key.id;
        if (!state.chords[id2]) state.chords[id2] = {};
        for (const chord of key.loop) {
          if (typeof state.chords[id2][chord] !== "boolean") state.chords[id2][chord] = false;
        }
        if (!state.pairs[id2]) state.pairs[id2] = {};
        for (const pair2 of pairsForKey(key))
          state.pairs[id2][pair2] = migratePair(state.pairs[id2][pair2]);
        if (!state.engines[id2]) state.engines[id2] = {};
        for (const { n } of ENGINES) state.engines[id2][n] = migrateEng(state.engines[id2][n]);
      }
      if (!Array.isArray(state.songs)) state.songs = [];
      state.songs.forEach(migrateSong);
      delete state.engBpm;
      return state;
    }
    function inspect(read, readPending = () => null) {
      let raw, pendingRaw;
      try {
        raw = read();
        pendingRaw = readPending();
        if (raw === null) {
          if (pendingRaw !== null)
            return { status: "blocked", reason: "orphan-pending", raw, state: null };
          return { status: "missing", raw, pendingRaw, state: freshState() };
        }
      } catch {
        return { status: "blocked", reason: "read-failed", state: null };
      }
      if (typeof raw !== "string")
        return { status: "blocked", reason: "invalid-state", raw, state: null };
      let state;
      try {
        state = JSON.parse(raw);
      } catch {
        return { status: "blocked", reason: "invalid-json", raw, state: null };
      }
      if (!recognizable(state))
        return { status: "blocked", reason: "invalid-state", raw, state: null };
      try {
        return { status: "ready", raw, pendingRaw, state: migrateState(state) };
      } catch {
        return { status: "blocked", reason: "migration-failed", raw, state: null };
      }
    }
    function load(read, readPending) {
      const result2 = inspect(read, readPending);
      if (result2.status === "blocked")
        throw Error("Saved progress requires recovery: " + result2.reason);
      return result2.state;
    }
    return { load, inspect, migratePair, migrateEng, migrateSong };
  }

  // src/storage/backups.mjs
  function createBackups({ migratePair, migrateEng, migrateSong, inspect }) {
    function exportFile(state, exported, dayStamp) {
      const payload = { app: "guitar-trainer", version: 7, exported, state };
      return {
        name: "guitar-trainer-backup-" + dayStamp + ".json",
        content: JSON.stringify(payload, null, 2),
        type: "application/json"
      };
    }
    function normalize(data) {
      const incoming = data && data.state ? data.state : data;
      if (!incoming || typeof incoming !== "object" || Array.isArray(incoming) || !incoming.pairs || !incoming.chords || !Array.isArray(incoming.log)) {
        throw Error("Not a valid Guitar Trainer backup.");
      }
      const s = JSON.parse(JSON.stringify(incoming));
      if (!s.log.every(
        (e) => e && typeof e === "object" && typeof e.type === "string" && (!e.secs || Number.isFinite(e.secs) && e.secs >= 0)
      )) {
        throw Error("Invalid practice record.");
      }
      if (!s.pairs || typeof s.pairs !== "object" || !s.chords || typeof s.chords !== "object") {
        throw Error("Missing skill data.");
      }
      if (s.coach && (s.coach.version !== 1 || !s.coach.pairs || !Array.isArray(s.coach.unlockedKeys))) {
        throw Error("Unsupported CRS state.");
      }
      if (!Number.isInteger(s.total) || s.total < 0) s.total = s.log.length;
      if (!Number.isInteger(s.streak) || s.streak < 0) s.streak = 0;
      if (!s.engines || typeof s.engines !== "object") s.engines = {};
      if (!Array.isArray(s.songs)) s.songs = [];
      for (const key of KEYS) {
        const id2 = key.id;
        if (!s.chords[id2] || typeof s.chords[id2] !== "object") s.chords[id2] = {};
        for (const chord of key.loop) {
          if (typeof s.chords[id2][chord] !== "boolean") s.chords[id2][chord] = false;
        }
        if (!s.pairs[id2] || typeof s.pairs[id2] !== "object") s.pairs[id2] = {};
        for (const pair2 of pairsForKey(key)) s.pairs[id2][pair2] = migratePair(s.pairs[id2][pair2]);
        if (!s.engines[id2] || typeof s.engines[id2] !== "object") s.engines[id2] = {};
        for (const { n } of ENGINES) s.engines[id2][n] = migrateEng(s.engines[id2][n]);
      }
      for (const song of s.songs) {
        if (!song || typeof song.id !== "string" || typeof song.name !== "string") {
          throw Error("Invalid song data.");
        }
        migrateSong(song);
      }
      if (s.coach) {
        for (const [key, c] of Object.entries(s.coach.pairs)) {
          if (!c || !Number.isFinite(c.working) || !Array.isArray(c.days) || !c.daily || !Array.isArray(c.failDays) || !Array.isArray(c.maintenanceFailDays) || !Array.isArray(c.retentionHistory) || !Array.isArray(c.stableHistory) || !Array.isArray(c.adjustments)) {
            throw Error("Invalid consolidation state for " + key);
          }
        }
      }
      return s;
    }
    function restore(text, actions) {
      let prepared;
      let phase = "readiness";
      try {
        actions.assertReady();
        phase = "validation";
        const parsed = JSON.parse(String(text).replace(/^\uFEFF/, ""));
        if (parsed && typeof parsed === "object" && Object.prototype.hasOwnProperty.call(parsed, "state")) {
          if (parsed.app !== void 0 && parsed.app !== "guitar-trainer")
            throw Error("Wrong backup application.");
          if (parsed.version !== void 0 && (!Number.isInteger(parsed.version) || parsed.version < 1 || parsed.version > 7)) {
            throw Error("Unsupported backup version.");
          }
        }
        if (inspect(() => JSON.stringify(parsed?.state ?? parsed)).status !== "ready") {
          throw Error("Not a recognizable Guitar Trainer practice state.");
        }
        const incoming = normalize(parsed);
        phase = "confirmation";
        if (!actions.confirm(incoming.log.length)) return "cancelled";
        phase = "readiness";
        actions.assertReady();
        phase = "preparation";
        prepared = actions.prepare(incoming);
        if (inspect(() => JSON.stringify(prepared)).status !== "ready") {
          throw Error("The prepared backup could not be loaded safely.");
        }
        phase = "readiness";
        actions.assertReady();
        phase = "persistence";
        actions.persist(prepared);
      } catch (error) {
        actions.failed(error, phase);
        return "rejected";
      }
      try {
        actions.adopt(prepared);
        actions.finish(prepared);
      } catch (error) {
        actions.refreshFailed(error);
        return "committed-refresh-required";
      }
      return "committed";
    }
    return { exportFile, normalize, restore };
  }

  // src/storage/practice-store.mjs
  var KEY = "gt4";
  var PENDING = "gt4pending";
  var REOPEN = "Backup was saved, but refresh did not finish. Reopen the app before saving again.";
  var CONFLICT = "Another tab changed practice storage. Export a standard backup of this tab\u2019s unsaved state (keep both copies), close it and reopen the latest saved app.";
  function createPracticeStore(getStorage, initialRaw, { assertOwner = () => {
  }, initialPending } = {}) {
    const trackPending = initialPending !== void 0;
    let lastPending = initialPending;
    let lastStored = initialRaw;
    let readFailed = false;
    let conflicted = false;
    let warned = false;
    let reloadRequired = false;
    let restorePhase = null;
    let deferredRevision;
    let deferredError;
    if (initialRaw === void 0) {
      try {
        lastStored = getStorage().getItem(KEY);
      } catch {
        readFailed = true;
      }
    }
    function observeChange(event) {
      if (event.key !== KEY && !(trackPending && (event.key === PENDING || event.key === null))) {
        return false;
      }
      if (conflicted || readFailed || reloadRequired) return true;
      try {
        assertOwner();
        checkRevisions(getStorage());
        return false;
      } catch {
        conflicted = true;
        return true;
      }
    }
    function assertWritable() {
      assertOwner();
      if (readFailed) throw Error("Storage was unreadable at startup. Reopen the app before saving.");
      if (reloadRequired) throw Error(REOPEN);
      if (conflicted) throw Error(CONFLICT);
    }
    function checkRevisions(storage, requireNoPending = false) {
      if (trackPending || requireNoPending) {
        const pending = storage.getItem(PENDING);
        if (trackPending && pending !== lastPending) {
          conflicted = true;
          throw Error(CONFLICT);
        }
        if (requireNoPending && pending !== null) {
          throw Error("Pending timer data needs recovery. Finish or review it before importing.");
        }
      }
      if (storage.getItem(KEY) !== lastStored) {
        conflicted = true;
        throw Error(CONFLICT);
      }
    }
    function persist(next, { requireNoPending = false, skipIdentical = false } = {}) {
      assertWritable();
      const storage = getStorage();
      checkRevisions(storage, requireNoPending);
      assertOwner();
      if (skipIdentical && next === lastStored) return;
      storage.setItem(KEY, next);
      lastStored = next;
      warned = false;
    }
    function readPending() {
      assertWritable();
      if (!trackPending) throw Error("Pending revision was not pinned at startup.");
      checkRevisions(getStorage());
      return lastPending;
    }
    function writePending(value) {
      try {
        assertWritable();
        if (!trackPending) throw Error("Pending revision was not pinned at startup.");
        if (restorePhase === "prepare")
          throw Error("Cannot modify pending data while preparing a backup.");
        const storage = getStorage();
        checkRevisions(storage);
        if (value === lastPending) return;
        if (restorePhase === "refresh")
          throw Error("Cannot modify pending data during backup refresh.");
        assertOwner();
        if (value === null) storage.removeItem(PENDING);
        else storage.setItem(PENDING, value);
        lastPending = value;
      } catch (error) {
        if (restorePhase === "refresh")
          deferredError = error || Error("Deferred pending update failed.");
        throw error;
      }
    }
    function write(state) {
      if (restorePhase === "refresh") {
        try {
          assertWritable();
          deferredRevision = JSON.stringify(state);
        } catch (error) {
          deferredError = error || Error("Deferred save failed.");
          throw error;
        }
        return;
      }
      assertWritable();
      if (restorePhase === "prepare") throw Error("Cannot save while preparing a backup.");
      persist(JSON.stringify(state));
    }
    function prepareRestore(prepare) {
      assertWritable();
      if (restorePhase) throw Error("A backup operation is already in progress.");
      restorePhase = "prepare";
      try {
        return prepare();
      } finally {
        restorePhase = null;
      }
    }
    function writeRestore(state) {
      if (restorePhase) throw Error("A backup operation is already in progress.");
      persist(JSON.stringify(state), { requireNoPending: true });
    }
    function refreshRestored(refresh) {
      assertWritable();
      if (restorePhase) throw Error("A backup operation is already in progress.");
      restorePhase = "refresh";
      deferredRevision = lastStored;
      deferredError = null;
      let next;
      try {
        refresh();
        if (deferredError) throw deferredError;
        next = deferredRevision;
      } catch (error) {
        reloadRequired = true;
        throw error;
      } finally {
        restorePhase = null;
        deferredRevision = void 0;
        deferredError = null;
      }
      try {
        persist(next, { requireNoPending: true, skipIdentical: true });
      } catch (error) {
        reloadRequired = true;
        throw error;
      }
    }
    function requireReload() {
      reloadRequired = true;
    }
    function save(state, notify) {
      try {
        write(state);
      } catch (error) {
        if (warned) return;
        warned = true;
        try {
          notify(error);
        } catch {
        }
      }
    }
    return {
      write,
      save,
      readPending,
      writePending,
      observeChange,
      prepareRestore,
      writeRestore,
      refreshRestored,
      requireReload,
      get conflicted() {
        try {
          assertOwner();
        } catch {
          return true;
        }
        return conflicted || readFailed || reloadRequired;
      },
      get reloadRequired() {
        return reloadRequired;
      }
    };
  }

  // src/core/startup.mjs
  function initializeCore({
    todayKey,
    unlockStreak,
    assertOwner,
    getStorage,
    target: target2,
    mountRecovery
  }) {
    assertOwner();
    const loader = createStateLoader({ todayKey, unlockStreak });
    const initial = loader.inspect(
      () => getStorage().getItem("gt4"),
      () => getStorage().getItem("gt4pending")
    );
    if (initial.status === "blocked") {
      mountRecovery({
        getStorage,
        initial,
        assertOwner,
        inspect: loader.inspect,
        normalize: createBackups(loader).normalize
      });
      throw Error("Guitar Trainer startup paused for storage recovery");
    }
    const owner = createStateOwner(initial.state);
    bindLegacyState(target2, owner);
    const store = createPracticeStore(getStorage, initial.raw, {
      assertOwner,
      initialPending: initial.pendingRaw
    });
    return { loader, initial, owner, store };
  }

  // src/plans/slot-identity.mjs
  function signature(t) {
    return [
      t.id,
      t.type,
      t.seconds,
      t.key || "",
      t.pair || "",
      t.level || "",
      t.drill ?? "",
      t.engine || "",
      t.song || "",
      t.slot || "",
      t.title || "",
      ...t.learningObjective ? ["objective:" + t.learningObjective] : [],
      ...t.stageSeconds ? ["stages:" + t.stageSeconds.join(",")] : [],
      ...t.stagePulse ? ["pulse:" + t.stagePulse.join(",")] : [],
      ...t.reviewOn ? ["review:" + t.reviewOn] : [],
      ...t.songCorrection ? ["song-correction:" + JSON.stringify(t.songCorrection), "bpm:" + (t.bpm ?? "")] : [],
      ...t.rhythmExercise ? ["rhythm:" + JSON.stringify(t.rhythmExercise), "bpm:" + t.bpm] : [],
      ...t.lifecycleAction ? ["lifecycle:" + t.lifecycleAction] : []
    ].join("|");
  }
  function allocationDay(day2) {
    return typeof day2 === "string" ? day2.replace(
      /^(\d{4})-(\d{1,2})-(\d{1,2})$/,
      (_, y, m, d) => y + "-" + m.padStart(2, "0") + "-" + d.padStart(2, "0")
    ) : day2;
  }
  function dayAfter(a, b) {
    const x = allocationDay(a), y = allocationDay(b);
    return /^\d{4}-\d{2}-\d{2}$/.test(x) && /^\d{4}-\d{2}-\d{2}$/.test(y) && x > y;
  }
  function planForDay(coach, day2) {
    const date = allocationDay(day2);
    return [coach?.plan, ...(coach?.planHistory || []).slice().reverse()].find(
      (p) => p?.v === 2 && p.weekOf <= date && p.until >= date && p.days?.[date]
    ) || null;
  }
  function matchesSlot(row, t, day2, planId, key = t.rawSignature || signature(t)) {
    if (allocationDay(row.dayKey) !== allocationDay(day2) || row.coachCompleted !== true || row.coachTaskId !== t.id || planId && row.coachPlanId && row.coachPlanId !== planId || row.coachTaskKey && row.coachTaskKey !== key)
      return false;
    return row.secs >= t.seconds || row.coachTaskKey === key && row.plannedSecs === t.seconds && (row.listeningVersion === 1 || row.songReviewVersion === 1);
  }
  function restMatches(state, t, day2, key, planId = planForDay(state.coach, day2)?.id) {
    return (Array.isArray(state.coach?.allocationRests) ? state.coach.allocationRests : []).some(
      (r) => allocationDay(r.day) === allocationDay(day2) && r.taskId === t.id && r.signature === key && r.plannedSecs === t.seconds && (!planId || !r.planId || r.planId === planId)
    );
  }
  function duplicateGuidedSlot(state, active, t, ts, uuid, opts) {
    if (!active || active.id !== uuid || !t.rawSignature || !t.planId || opts?.extra || t.v7Extra)
      return false;
    const date = new Date(ts);
    const day2 = [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");
    const raw = { ...t, seconds: active.task.seconds };
    return state.log.some((row) => matchesSlot(row, raw, day2, t.planId)) || restMatches(state, raw, day2, t.rawSignature, t.planId);
  }

  // src/practice/retention-protection.mjs
  function sameDay(a, b) {
    return typeof a === "string" && typeof b === "string" && allocationDay(a) === allocationDay(b);
  }
  function localProtectionDay(now = /* @__PURE__ */ new Date()) {
    return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  }
  function pairProtection(c, day2) {
    if (!c) return null;
    const pending = c.retentionDue ? "pending" : null;
    const record = Array.isArray(c.retentionHistory) ? c.retentionHistory.findLast((r) => sameDay(r?.day, day2)) : null;
    if (record && typeof record.passed === "boolean") return record.passed ? "verified" : pending;
    return sameDay(c.retentionDoneDay, day2) && c.stableStatus === "verified" ? "verified" : pending;
  }
  function techniqueRetainedToday(w, day2) {
    return Array.isArray(w?.history) && w.history.some((r) => sameDay(r?.day, day2));
  }
  function techniqueProtection(w, day2, minDays) {
    if (!w) return null;
    if (techniqueRetainedToday(w, day2)) return "verified";
    if (w.status === "maintenance" || w.days?.length >= minDays) return "pending";
    return null;
  }

  // src/media/song-issues.mjs
  var extraSongIssues = Object.freeze([
    "Skipped strokes / silent beats",
    "Picking / string selection",
    "Unknown / mixed difficulty"
  ]);
  var baseSongIssues = Object.freeze([
    "Pattern changes",
    "Steady pulse",
    "Chord changes",
    "Dynamics",
    "Entrances / stops",
    "Listening / independence",
    "Sixteenth-note rhythm"
  ]);
  var songIssues = Object.freeze([...baseSongIssues, ...extraSongIssues]);
  function sourceIdentity(x) {
    if (x?.kind === "youtube" && typeof x.videoId === "string" && /^[\w-]{11}$/.test(x.videoId))
      return { kind: "youtube", videoId: x.videoId };
    if (x?.kind === "local" && typeof x.sha256 === "string" && /^[a-f0-9]{64}$/.test(x.sha256))
      return { kind: "local", sha256: x.sha256 };
    return ["local", "youtube", "external"].includes(x?.kind) ? { kind: x.kind, unidentified: true } : null;
  }
  function pairChoices(loop) {
    const chords = [...new Set((loop || []).filter((c) => Object.hasOwn(CHORDS, c)))];
    return chords.flatMap((a) => chords.filter((b) => a !== b).map((b) => a + "\u2192" + b));
  }
  function optionalIndex(value, length) {
    if (value === "" || value == null) return null;
    const i = Number(value);
    return Number.isInteger(i) && i >= 0 && i < length ? i : null;
  }
  function normalizeSongTarget(raw, song, loop, marks = [], recordingIdentity = null) {
    if (!songIssues.includes(raw?.issue)) return null;
    const out = { issue: raw.issue };
    const sections2 = song?.sections || [];
    const sectionIndex = optionalIndex(raw.sectionIndex, sections2.length);
    if (sectionIndex !== null) {
      out.sectionIndex = sectionIndex;
      out.sectionName = String(sections2[sectionIndex].name || "").slice(0, 160);
      out.sectionConfidence = "learner-selected";
    }
    if (raw.issue === "Chord changes" && pairChoices(loop).includes(raw.pair)) out.pair = raw.pair;
    const markIndex = optionalIndex(raw.markIndex, marks.length);
    if (markIndex !== null) {
      const mark = marks[markIndex];
      out.markIndex = markIndex;
      if (Number.isFinite(mark?.mediaTime) && mark.mediaTime >= 0) {
        out.markPosition = {
          seconds: mark.mediaTime,
          source: sourceIdentity(mark.source),
          confidence: mark.source?.kind === "external" ? "external-estimate" : "marked-position",
          ...mark.section ? { approximateSection: String(mark.section).slice(0, 160) } : {}
        };
      }
    }
    if (raw.manualTime !== "" && raw.manualTime != null) {
      const sec2 = Number(raw.manualTime);
      if (Number.isFinite(sec2) && sec2 >= 0 && sec2 <= 86400) {
        out.manualTime = sec2;
        out.manualPosition = {
          seconds: sec2,
          source: sourceIdentity(recordingIdentity),
          confidence: "learner-reported"
        };
      }
    }
    const source = sourceIdentity(recordingIdentity);
    if (source) out.recordingIdentity = source;
    return out;
  }
  function targetLabel(t) {
    if (!t || typeof t !== "object") return "Unknown difficulty";
    return [
      t.issue,
      t.sectionName || (t.sectionUnavailable ? "Section not available" : null),
      t.pair,
      t.markPosition ? (t.markPosition.confidence === "external-estimate" ? "external estimate " : "marked ") + t.markPosition.seconds + "s" : null,
      t.manualPosition ? "reported " + t.manualPosition.seconds + "s" : null
    ].filter(Boolean).join(" \xB7 ");
  }
  function targetRowsMarkup(song, loop, marks, targets, escape) {
    const row = (target2 = {}) => {
      const options = (values, selected, empty) => '<option value="">' + empty + "</option>" + values.map(
        ([value, label]) => '<option value="' + escape(String(value)) + '"' + (String(selected ?? "") === String(value) ? " selected" : "") + ">" + escape(label) + "</option>"
      ).join("");
      return '<fieldset class="coach-details" data-gt-song-target><legend>Difficulty target</legend><label class="coach-label">Difficulty<select data-gt-song-field="issue">' + options(
        songIssues.map((x) => [x, x]),
        target2.issue,
        "Choose difficulty"
      ) + '</select></label><label class="coach-label">Section (optional; learner identified)<select data-gt-song-field="sectionIndex">' + options(
        (song?.sections || []).map((s, i) => [
          i,
          String(s.name || "Section") + " (" + (i + 1) + ")"
        ]),
        target2.sectionIndex,
        "Unknown / whole song"
      ) + '</select></label><label class="coach-label">Actual chord switch (only for chord changes)<select data-gt-song-field="pair">' + options(
        pairChoices(loop).map((x) => [x, x]),
        target2.pair,
        "Unknown / not applicable"
      ) + "</select></label>" + (marks.length ? '<label class="coach-label">Link existing mark (optional)<select data-gt-song-field="markIndex">' + options(
        marks.map((m, i) => [i, "Mark " + (i + 1) + " \xB7 " + m.mediaTime + "s"]),
        target2.markIndex,
        "No mark"
      ) + "</select></label>" : "") + '<label class="coach-label">Reported recording position in seconds (optional)<input type="number" min="0" max="86400" step="0.1" data-gt-song-field="manualTime" value="' + escape(String(target2.manualTime ?? "")) + '"></label><button type="button" class="coach-secondary" data-gt-song-target-remove>Remove target</button></fieldset>';
    };
    return {
      row,
      html: '<details class="coach-details" data-gt-song-targets' + (targets.length ? " open" : "") + '><summary>Target specific difficulties (optional)</summary><p class="coach-small">Add as many relevant observations as needed. Sections, marks and reported positions do not verify timing. Choose a pair only if you actually struggled with it.</p><div data-gt-song-rows>' + targets.map(row).join("") + '</div><button type="button" class="coach-secondary coach-full" data-gt-song-target-add>Add difficulty target</button></details>'
    };
  }
  function readSongTargets(form, song, loop, marks, identity) {
    const rows = [...form.querySelectorAll("[data-gt-song-target]")];
    return rows.map((row) => {
      const value = (field) => row.querySelector('[data-gt-song-field="' + field + '"]')?.value;
      return normalizeSongTarget(
        {
          issue: value("issue"),
          sectionIndex: value("sectionIndex"),
          pair: value("pair"),
          markIndex: value("markIndex"),
          manualTime: value("manualTime")
        },
        song,
        loop,
        marks,
        identity
      );
    }).filter(Boolean);
  }
  function recommendations(reviews) {
    const map = /* @__PURE__ */ new Map();
    const add = (target2, weight, index, reviewOrdinal) => {
      const key = JSON.stringify([
        target2.issue,
        target2.sectionIndex ?? null,
        target2.sectionName ?? null,
        target2.pair ?? null,
        target2.recordingIdentity ?? null,
        target2.markPosition ?? null,
        target2.manualPosition ?? null
      ]);
      const old = map.get(key);
      if (old) {
        if (!old.seen.has(reviewOrdinal)) {
          old.weight += weight;
          old.seen.add(reviewOrdinal);
        }
      } else map.set(key, { target: target2, weight, stageIndex: index, seen: /* @__PURE__ */ new Set([reviewOrdinal]) });
    };
    for (const [ordinal, r] of (reviews || []).entries()) {
      if (r.rating === "untested") continue;
      const weight = r.rating === "hard" ? 3 : r.rating === "some" ? 2 : 1;
      const targets = (Array.isArray(r.songTargets) ? r.songTargets : []).filter(
        (t) => songIssues.includes(t?.issue)
      );
      const marked = [];
      for (const m of r.difficultyMarks || []) {
        const issue = m.reason === "Pattern too difficult" ? "Pattern changes" : m.reason === "Chord guidance" ? "Chord changes" : null;
        if (!issue || targets.some((t) => t.issue === issue)) continue;
        const target2 = { issue };
        if (Number.isFinite(m.mediaTime) && m.mediaTime >= 0)
          target2.markPosition = {
            seconds: m.mediaTime,
            source: sourceIdentity(m.source),
            confidence: m.source?.kind === "external" ? "external-estimate" : "marked-position"
          };
        if (m.section) target2.sectionName = String(m.section).slice(0, 160);
        marked.push(target2);
      }
      for (const t of targets) add(t, weight, r.index, ordinal);
      for (const t of marked) add(t, r.issues?.includes(t.issue) ? weight : 1, r.index, ordinal);
      for (const issue of r.issues || [])
        if (songIssues.includes(issue) && ![...targets, ...marked].some((t) => t.issue === issue))
          add({ issue }, weight, r.index, ordinal);
      if (["some", "hard"].includes(r.rating) && !(r.issues || []).length && !targets.length && !marked.length)
        add({ issue: "Unknown / mixed difficulty" }, weight, r.index, ordinal);
    }
    return [...map.values()].sort(
      (a, b) => b.weight - a.weight || songIssues.indexOf(a.target.issue) - songIssues.indexOf(b.target.issue)
    ).map(({ target: target2, stageIndex }) => ({
      ...target2,
      ...Number.isInteger(stageIndex) ? { stageIndex } : {},
      confidence: "learner-report"
    }));
  }
  function eligibleSongPair(pair2, loop, state, day2) {
    if (!pairChoices(loop).includes(pair2))
      return { reason: "Pair outside the existing playable chord set" };
    const [a, b] = pair2.split("\u2192");
    const matches = Object.entries(state.coach?.pairs || {}).filter(([id2]) => {
      const p = id2.split("|")[1];
      return p === pair2 || p === b + "\u2192" + a;
    });
    if (matches.some(([, p]) => pairProtection(p, day2)))
      return { reason: "Pair retention protected" };
    const known2 = (chord) => KEYS.some(
      ({ id: id2, loop: chords }) => chords.includes(chord) && (state.coach?.unlockedKeys?.includes(id2) || state.chords?.[id2]?.[chord] === true)
    );
    return known2(a) && known2(b) ? { ids: matches.map(([id2]) => id2), chords: [a, b] } : { reason: "Pair not established as familiar" };
  }
  function noteSongRehearsal(schedule, state, timestamp) {
    const c = schedule?.correction733;
    if (c?.rehearsalIds?.length && Number.isFinite(timestamp))
      c.lastRehearsalAt = Math.max(c.lastRehearsalAt || 0, timestamp);
    for (const id2 of c?.rehearsalIds || []) {
      const pair2 = state.coach?.pairs?.[id2];
      if (pair2) pair2.lastTargetedAt = Math.max(pair2.lastTargetedAt || 0, timestamp);
    }
  }
  function songCoverage(a, match) {
    const u = a.s71, c = u.coverage737;
    if (!a.task.v7Stages[u.index]?.run)
      return { status: "not-applicable", reason: "Not a full recording pass stage" };
    let reason;
    if (a.task.interrupted) reason = "Interrupted attempt";
    else if (u.mediaMode === "external") reason = "External playback cannot verify coverage";
    else if (!c || c.index !== u.index) reason = "Coverage evidence missing";
    else if (!match(a.task, u.recordingIdentity, c.duration))
      reason = "Recording identity or duration not verified";
    else if (!c.valid) reason = "Playback continuity or speed not verified";
    else if (!(c.started <= 0.3)) reason = "Recording did not start from the beginning";
    else if (u.endReason !== "recording-ended" || !(c.last >= c.duration - 0.4))
      reason = "Recording end not fully covered";
    return {
      status: reason ? "unverified" : "verified",
      reason: reason || "Matched recording with uninterrupted start-to-end coverage"
    };
  }
  function coachSongCorrection(x) {
    if (!x || !songIssues.includes(x.issue)) throw Error("Unknown song correction issue.");
    const out = { issue: x.issue };
    if (x.sectionIndex !== void 0) {
      if (!Number.isInteger(x.sectionIndex) || x.sectionIndex < 0 || x.sectionIndex > 999)
        throw Error("Invalid song section index.");
      out.sectionIndex = x.sectionIndex;
    }
    if (x.pair !== void 0) {
      const pair2 = typeof x.pair === "string" ? x.pair.replace(/->/g, "\u2192") : "";
      const [a, b, ...rest] = pair2.split("\u2192");
      if (x.issue !== "Chord changes" || rest.length || !Object.hasOwn(CHORDS, a) || !Object.hasOwn(CHORDS, b) || a === b)
        throw Error("Invalid song correction chord pair.");
      out.pair = pair2;
    }
    return out;
  }

  // src/practice/rhythm-transition.mjs
  var rhythmPatterns = Object.freeze({
    quarters: Object.freeze(["\u2193\u2014", "\u2193\u2014", "\u2193\u2014", "\u2193\u2014"]),
    eighths: Object.freeze(["\u2193\u2191", "\u2193\u2191", "\u2193\u2191", "\u2193\u2191"]),
    "skip-strokes": Object.freeze(["\u2193\u2014", "\u2193\u2191", "\u2014\u2191", "\u2193\u2191"]),
    "skip-beats": Object.freeze(["\u2193\u2191", "\u2014\u2014", "\u2193\u2191", "\u2193\u2014"])
  });
  var labels = {
    quarters: "Quarter notes",
    eighths: "Continuous eighths",
    "skip-strokes": "Skipped strokes",
    "skip-beats": "Silent beat"
  };
  function rhythmAssignment(raw, isPair) {
    const r = raw.rhythmExercise;
    if (!r || !["muted", "chord", "changes"].includes(r.mode) || !Object.hasOwn(rhythmPatterns, r.patternA) || !Object.hasOwn(rhythmPatterns, r.patternB) || r.patternA === r.patternB || !Number.isInteger(raw.bpm) || raw.bpm < 30 || raw.bpm > 250)
      throw Error("Rhythm transition requires two different patterns, a mode and BPM 30\u2013250.");
    const config = { mode: r.mode, patternA: r.patternA, patternB: r.patternB };
    if (r.mode !== "muted") {
      const key = KEYS.find((k) => k.id === r.key);
      if (!key) throw Error("Rhythm transition requires a known key.");
      config.key = key.id;
      if (r.mode === "chord") {
        if (!key.loop.includes(r.chord)) throw Error("Choose a chord in the assigned key.");
        config.chord = r.chord;
      } else {
        const pair2 = typeof r.pair === "string" ? r.pair.replace(/->/g, "\u2192") : "";
        if (pair2.split("\u2192").length !== 2 || pair2.split("\u2192").some((c) => !key.loop.includes(c)) || !isPair(key.id + "|" + pair2) || r.readyForChanges !== true)
          throw Error("Chord changes require a known pair and explicit coach readiness.");
        config.pair = pair2;
        config.readyForChanges = true;
      }
    }
    return config;
  }
  function resolveRhythm(t, host, day2) {
    let config;
    try {
      config = rhythmAssignment(t, () => true);
    } catch {
      return {
        ...t,
        type: "theory",
        title: "Rhythm reflection",
        focus: "Invalid or outdated rhythm assignment. Ask the coach to revise it; no physical practice required.",
        noMetro: true,
        ungraded: true,
        substitution: "Invalid rhythm assignment"
      };
    }
    let reason;
    if (config.mode !== "muted" && !host.chords(config.key) && !host.engines(config.key))
      reason = "Chord gate locked";
    if (!reason && config.mode === "changes" && (!host.pair(config.key, config.pair) || pairProtection(host.pair(config.key, config.pair), day2)))
      reason = "Target pair protected; no chord-change rehearsal";
    const actual2 = reason ? { mode: "muted", patternA: config.patternA, patternB: config.patternB } : config;
    const focus = (actual2.mode === "muted" ? "Lightly mute the strings. " : actual2.mode === "chord" ? "Hold " + actual2.chord + " comfortably. " : "Change chord only at the start of the next four-bar cycle. ") + "Count 1 & 2 & 3 & 4 & evenly. Play two bars A, then two bars B. Keep the down/up hand motion through every dash without touching the strings. Count one mistake per rhythm error, not its consequences. Resume from bar 1 after a pause.";
    return {
      ...t,
      title: "Rhythm transitions \xB7 " + labels[actual2.patternA] + " / " + labels[actual2.patternB],
      focus: focus + (t.focus ? "\nCoach: " + t.focus : ""),
      rhythmExercise: actual2,
      ...actual2.mode === "changes" ? { key: actual2.key, pair: actual2.pair } : {},
      ...reason ? { substitution: reason } : {},
      purpose: "rhythm-transition",
      sig: "4/4",
      noMetro: false,
      ungraded: false
    };
  }
  function rhythmCue(config, bar, beat) {
    const phase = bar % 4;
    const cycle = Math.floor(bar / 4);
    const pair2 = config.mode === "changes" ? config.pair.split("\u2192") : null;
    const chord = pair2 ? pair2[cycle % 2] : config.chord || "Muted strings";
    return {
      pattern: phase < 2 ? "A" : "B",
      bar: phase + 1,
      beat: beat + 1,
      chord,
      next: phase === 3 ? "A" : phase === 1 ? "B" : phase < 2 ? "A" : "B",
      nextChord: pair2 && phase === 3 ? pair2[(cycle + 1) % 2] : chord
    };
  }
  function rhythmMarkup(t, escape, cells) {
    const r = t.rhythmExercise;
    const c = rhythmCue(r, 0, 0);
    return '<div data-gt-rhythm><p class="coach-small" data-gt-rhythm-current>' + escape("A \xB7 bar 1 of 4 \xB7 beat 1 \xB7 " + c.chord) + '</p><p class="coach-small" data-gt-rhythm-next>' + escape("Next bar: A \xB7 " + c.nextChord) + "</p>" + ["A", "B"].map((p) => {
      const id2 = r["pattern" + p];
      return '<div data-gt-rhythm-pattern="' + p + '"><strong>' + p + " \xB7 " + labels[id2] + "</strong>" + cells(rhythmPatterns[id2], ["1 &", "2 &", "3 &", "4 &"]).replaceAll("data-v61-beat", "data-gt-rhythm-beat").replaceAll("data-v61-sub", "data-gt-rhythm-sub") + "</div>";
    }).join("") + '<p class="coach-small">\u2193 down \xB7 \u2191 up \xB7 \u2014 silent movement (no contact). Listen to the quarter-note click; count the &amp; evenly between clicks. A A B B, repeat.</p></div>';
  }
  function updateRhythmCue(document, task, bar, beat) {
    const panel = document.querySelector("[data-gt-rhythm]");
    if (!panel || !task?.rhythmExercise) return;
    const c = rhythmCue(task.rhythmExercise, bar, beat);
    panel.querySelector("[data-gt-rhythm-current]").textContent = c.pattern + " \xB7 bar " + c.bar + " of 4 \xB7 beat " + c.beat + " \xB7 " + c.chord;
    panel.querySelector("[data-gt-rhythm-next]").textContent = "Next bar: " + c.next + " \xB7 " + c.nextChord;
    for (const group2 of panel.querySelectorAll("[data-gt-rhythm-pattern]")) {
      for (const cell of group2.querySelectorAll("[data-gt-rhythm-beat]"))
        cell.classList.toggle(
          "v61-lit",
          group2.dataset.gtRhythmPattern === c.pattern && Number(cell.dataset.gtRhythmBeat) === beat
        );
    }
  }
  function rhythmEvidence(t, entry) {
    return {
      version: 1,
      ...t.rhythmExercise,
      bpm: t.bpm,
      meter: "4/4",
      mistakes: entry.mistakes,
      cause: entry.mistakeCause,
      ...entry.mistakeCauses ? { causes: [...entry.mistakeCauses] } : {},
      ...entry.primaryCause ? { primaryCause: entry.primaryCause } : {},
      hand: entry.hand,
      interrupted: entry.interrupted,
      confidence: "self-report"
    };
  }

  // src/plans/correction-scheduling.mjs
  function correctionOrder(roster, completed, activeId) {
    const finished = new Set(completed.map((t) => t.id));
    const pendingCorrection = (t) => t.type === "corrective" && !finished.has(t.id) && t.id !== activeId;
    const corrections = roster.filter(pendingCorrection);
    if (!corrections.length) return roster;
    const others = roster.filter((t) => !pendingCorrection(t));
    const physical = [
      "warmup",
      "pair",
      "engine",
      "song",
      "sprint",
      "chord-drill",
      "rhythm-transition"
    ];
    const lastPhysical = others.findLastIndex(
      (t) => physical.includes(t.type) && !finished.has(t.id)
    );
    const anchor = Math.max(
      lastPhysical,
      others.findLastIndex((t) => finished.has(t.id) || t.id === activeId)
    );
    return [...others.slice(0, anchor + 1), ...corrections, ...others.slice(anchor + 1)];
  }
  var validCorrectionSeconds = (seconds2) => Number.isInteger(seconds2) && seconds2 >= 60 && seconds2 <= 1800;
  function correctionStageSeconds(seconds2, requested) {
    if (!validCorrectionSeconds(seconds2)) return null;
    if (requested !== void 0)
      return Array.isArray(requested) && requested.length === 3 && requested.every((s) => Number.isInteger(s) && s >= 10) && requested.reduce((a, b) => a + b, 0) === seconds2 ? [...requested] : null;
    const base = Math.floor(seconds2 / 3);
    return [base, base, seconds2 - base * 2];
  }
  function validStagePulse(requested) {
    return requested === void 0 || Array.isArray(requested) && requested.length === 3 && requested[0] === "off" && requested.every((s) => s === "off" || s === "auto");
  }

  // src/plans/plan-revision.mjs
  function revisionError(old, next, state, today, equal) {
    if (!old || old.id !== next.id || !next.dailyBudgets)
      return "Revision must amend the current plan ID with explicit daily budgets.";
    if (next.revision !== (old.revision || 0) + 1)
      return "Revision must be exactly one greater than the current revision.";
    if (old.weekOf !== next.weekOf || old.until !== next.until)
      return "A revision must preserve the original date range.";
    if (!equal(old.baseline, next.baseline) || !equal(old.approvedLessons737, next.approvedLessons737) || !equal(old.subdivisionCapSeconds, next.subdivisionCapSeconds))
      return "A schedule revision cannot change assessment baselines, lesson approvals or subdivision cap.";
    if (today > old.until) return "An expired plan cannot be revised.";
    const modes2 = ["normal", "short", "rest"];
    for (const date of Object.keys(old.days)) {
      if (date < today && !equal(old.days[date], next.days[date]))
        return "Earlier dated schedules are immutable.";
      if (date <= today && !equal(old.listening?.[date], next.listening?.[date]))
        return "Earlier and current listening assignments are immutable.";
    }
    if (today < old.weekOf || today > old.until) return null;
    const rows = (state.log || []).filter(
      (r) => allocationDay(r.dayKey) === today && r.coachTaskId && (!r.coachPlanId || r.coachPlanId === old.id)
    );
    const rests = (Array.isArray(state.coach?.allocationRests) ? state.coach.allocationRests : []).filter((r) => allocationDay(r.day) === today && (!r.planId || r.planId === old.id));
    const abandoned = (Array.isArray(state.coach?.abandonedAttempts732) ? state.coach.abandonedAttempts732 : []).filter((a) => allocationDay(a.day) === today && (!a.task?.planId || a.task.planId === old.id));
    const used = new Set(
      [
        ...rows.map((r) => r.coachTaskId),
        ...rests.map((r) => r.taskId),
        ...abandoned.map((a) => a.task?.id)
      ].filter((id2) => typeof id2 === "string" && id2)
    );
    for (const id2 of used) {
      const parts = id2.split("+");
      for (const mode of modes2) {
        const before = old.days[today]?.[mode] || [];
        const after = next.days[today]?.[mode] || [];
        const original = parts.map((part) => before.find((t) => t.id === part));
        const revised = parts.map((part) => after.find((t) => t.id === part));
        if (original.some(Boolean) && !equal(original, revised))
          return "A previously attempted, completed or resolved slot cannot be changed.";
        if (!original.some(Boolean) && revised.some(Boolean))
          return "Previously used slot IDs cannot be introduced in another mode.";
        if (parts.length > 1 && original.every(Boolean)) {
          const start = after.findIndex((t) => t.id === parts[0]);
          if (parts.some((part, i) => after[start + i]?.id !== part))
            return "Completed merged song slots must remain adjacent.";
        }
      }
    }
    return null;
  }

  // src/media/lesson-catalog.mjs
  var M735_TRACKS = ["rhythm", "song", "pitch", "harmony", "fretboard"];
  var M735_LESSONS = {
    rhythm: [
      {
        name: "Quarter vs eighth notes",
        choices: ["One sound per beat", "Two sounds per beat"],
        counts: [1, 2],
        tip: "Tap your foot on each strong metronome click (60 BPM). First hear one click per beat, then a softer extra tick halfway between beats. Keep your foot speed unchanged."
      },
      {
        name: "Two vs four subdivisions",
        choices: ["Two sounds per beat", "Four sounds per beat"],
        counts: [2, 4],
        tip: "Keep tapping on the strong metronome click at 60 BPM. Compare two evenly spaced clicks per beat with four (1 e & a)."
      },
      {
        name: "Two vs three subdivisions",
        choices: ["Two sounds per beat", "Three sounds per beat"],
        counts: [2, 3],
        tip: "Compare two evenly spaced clicks (1 &) with three (1 la li). The strong metronome click stays at 60 BPM."
      },
      {
        name: "Accent recognition",
        choices: ["Beats 1 and 3", "Beats 2 and 4"],
        counts: [0, 1],
        tip: "Count four equally spaced metronome clicks. Notice which clicks are emphasized. Keep tapping every beat at 60 BPM."
      }
    ],
    pitch: [
      {
        name: "Pitch direction",
        choices: ["Pitch rises", "Pitch falls"],
        tip: "Listen to the first note, then the second. Decide which direction the pitch moves."
      },
      {
        name: "Tonic and third",
        choices: ["Do to Mi", "Do to Sol"],
        tip: "The first note is Do (G). Compare the sound of Do\u2013Mi (G\u2013B) and Do\u2013Sol (G\u2013D). Sing gently in a comfortable octave if desired."
      }
    ],
    harmony: [
      {
        name: "Major vs minor",
        choices: ["Major", "Minor"],
        tip: "Compare a G major chord (G B D) with G minor (G B\u266D D). Listen to the middle note changing; the root and fifth stay the same."
      },
      {
        name: "Tonic vs dominant",
        choices: ["G major (I)", "D major (V)"],
        tip: "Listen to G major (G B D), then D major (D F\u266F A). Notice the contrast between home and dominant."
      }
    ],
    fretboard: [
      {
        name: "Low E string notes",
        choices: ["G", "A"],
        tip: "Low E string: fret 3 = G, fret 5 = A. Picture the fretboard while listening. No guitar needed."
      },
      {
        name: "A string notes",
        choices: ["B", "D"],
        tip: "A string: fret 2 = B, fret 5 = D. Picture these positions without playing."
      }
    ]
  };

  // src/media/question-set.mjs
  var SET_VERSION = 1;
  var SET_SIZE = 5;
  function hasQuestionSet(t) {
    return !!t?.module735 && Object.hasOwn(t.module735, "questionSet");
  }
  function hash(s) {
    let h = 2166136261;
    for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return h >>> 0;
  }
  function makeQuestionSet(t, mode = "acquisition") {
    const seed = t.module735.token;
    let n = hash(seed + "|questions-v1") || 1;
    const next = (max) => {
      n ^= n << 13;
      n ^= n >>> 17;
      n ^= n << 5;
      return (n >>> 0) % max;
    };
    const answers = [0, 0, 1, 1, next(2)];
    for (let i = answers.length - 1; i > 0; i--) {
      const j = next(i + 1);
      [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    const durations = answers.map(() => 8 + 4 * next(2));
    if (t.seconds < 108) durations.fill(8);
    const intro = mode === "acquisition" ? t.seconds >= 108 ? 48 : 12 : 0;
    return {
      version: SET_VERSION,
      mode,
      items: answers.map((answer, i) => ({
        answer,
        seconds: durations[i],
        intro: i === 0 ? intro : 0,
        reverse: next(2) === 1,
        variant: next(5)
      }))
    };
  }
  function validQuestionSet(t) {
    const s = t?.module735?.questionSet;
    return !!s && Number.isInteger(t.seconds) && t.seconds >= 60 && typeof t.listening?.id === "string" && !!t.listening.id && Object.hasOwn(M735_LESSONS, t.module735.track) && Number.isInteger(t.module735.lesson) && !!M735_LESSONS[t.module735.track][t.module735.lesson] && typeof t.module735.token === "string" && t.module735.token.length > 0 && ["acquisition", "retention", "practice"].includes(s.mode) && JSON.stringify(s) === JSON.stringify(makeQuestionSet(t, s.mode));
  }
  function questionTask(t, index = 0) {
    if (!hasQuestionSet(t) || !validQuestionSet(t)) return t;
    const m = t.module735, q = m.questionSet.items[index];
    if (!q) return t;
    const module735 = { ...m };
    delete module735.questionSet;
    return {
      ...t,
      seconds: q.seconds + q.intro,
      module735: {
        ...module735,
        token: m.token + "-q" + index,
        answer: q.answer,
        question: {
          version: SET_VERSION,
          index,
          intro: q.intro,
          reverse: q.reverse,
          variant: q.variant
        }
      }
    };
  }
  function activeSample(a) {
    return questionTask(a.task, a.l72?.index || 0);
  }

  // src/media/generated-assessment.mjs
  function isGenerated(t) {
    return !!t?.module735 && t.module735.track !== "song";
  }
  function sampleKey(t) {
    const m = t.module735;
    return JSON.stringify([
      t.listening.id,
      m.token,
      m.track,
      m.lesson,
      m.answer,
      m.audioRevision ?? null,
      t.seconds,
      ...m.soundRevision === void 0 ? [] : [m.soundRevision],
      ...m.question ? [
        m.question.version,
        m.question.index,
        m.question.intro,
        m.question.reverse,
        m.question.variant
      ] : []
    ]);
  }
  function blindStartMs(t) {
    if (t.module735.question) return t.module735.question.intro * 1e3;
    if (t.module735.track === "rhythm" && t.module735.audioRevision === 736)
      return Math.floor(t.seconds * 3 / 4) * 1e3;
    const start = 2 * Math.floor(t.seconds / 4);
    return (t.module735.track === "rhythm" ? start : Math.ceil(start / 4) * 4) * 1e3;
  }
  function phaseAt(t, pos) {
    if (pos >= t.seconds * 1e3) return "complete";
    if (pos >= blindStartMs(t)) return "blind";
    const quarter = (t.module735.question ? Math.floor(t.module735.question.intro / 4) : Math.floor(t.seconds / 4)) * 1e3;
    if (pos < quarter) return "teaching-a";
    if (pos < quarter * 2) return "teaching-b";
    return "comparison";
  }
  function newEvidence(a, retries = 0) {
    const t = activeSample(a);
    return {
      version: 2,
      attemptId: a.id,
      sampleKey: sampleKey(t),
      endMs: t.seconds * 1e3,
      blindStartMs: blindStartMs(t),
      phase: phaseAt(t, 0),
      coveredMs: 0,
      status: "pending",
      reason: null,
      retries,
      interruptions: 0,
      blindPolicy: 1,
      replayCount: 0,
      replayCoveredMs: 0,
      replayStatus: "none",
      hintUsed: false,
      // Independence is determined only when a response is submitted.
      independent: false
    };
  }
  function evidenceMatches(t, e) {
    return !!e && [1, 2].includes(e.version) && typeof e.attemptId === "string" && !!e.attemptId && e.sampleKey === sampleKey(t) && e.endMs === t.seconds * 1e3 && Number.isFinite(e.coveredMs) && e.coveredMs >= 0 && e.coveredMs <= e.endMs && e.blindStartMs === blindStartMs(t) && e.blindStartMs < e.endMs && e.phase === phaseAt(t, e.coveredMs) && Number.isInteger(e.retries) && e.retries >= 0 && Number.isInteger(e.interruptions) && e.interruptions >= 0 && (e.version === 1 || e.blindPolicy === 1 && typeof e.hintUsed === "boolean" && typeof e.independent === "boolean" && [0, 1].includes(e.replayCount) && Number.isInteger(e.replayCoveredMs) && (e.replayCount === 0 ? e.replayStatus === "none" && e.replayCoveredMs === 0 : e.coveredMs === e.endMs && e.replayCoveredMs >= e.blindStartMs && e.replayCoveredMs <= e.endMs && ["pending", "valid", "invalid"].includes(e.replayStatus) && (e.replayStatus !== "valid" || e.replayCoveredMs === e.endMs)));
  }
  function validEvidence(t, e) {
    return evidenceMatches(t, e) && e.status === "valid" && e.coveredMs === e.endMs && (e.version === 1 || ["none", "valid"].includes(e.replayStatus));
  }
  function replayPending(e) {
    return e?.version === 2 && e.replayStatus === "pending";
  }
  function playbackFrontier(e) {
    return replayPending(e) ? e.replayCoveredMs : e.coveredMs;
  }
  function independentResponse(t, e, answer) {
    return validEvidence(t, e) && e.version === 2 && !e.hintUsed && !e.retries && ["0", "1"].includes(answer);
  }
  function blindVisual(t, pos) {
    if (t.module735.question) return pos * 1e3 >= Math.max(0, blindStartMs(t) - 350);
    const cutoff = t.module735.track === "rhythm" ? blindStartMs(t) : 2 * Math.floor(t.seconds / 4) * 1e3;
    return pos * 1e3 >= Math.max(0, cutoff - 350);
  }
  function invalidate(a, reason) {
    const u = a.l72;
    if (!evidenceMatches(activeSample(a), u.assessment) || u.assessment.attemptId !== a.id)
      u.assessment = newEvidence(a);
    if (replayPending(u.assessment)) u.assessment.replayStatus = "invalid";
    u.assessment.status = "invalid";
    u.assessment.independent = false;
    u.assessment.reason = reason;
  }
  function createGeneratedPlayback(ports) {
    let segment = null;
    let attached = false;
    const now = () => ports.performance.now();
    const current = () => {
      const a = (0, ports.crActive)();
      return a && isGenerated(a.task) && a.status === "running" && segment?.active === a && segment.evidence === a.l72?.assessment ? a : null;
    };
    const source = (a) => {
      const ident = (0, ports.p72Identity)();
      return ident?.kind === "local" && ident.sha256 === "module-" + activeSample(a).module735.token && ports.p72?.generatedSampleKey === sampleKey(activeSample(a)) && (!ports.p72V || ports.p72V.playbackRate === void 0 || ports.p72V.playbackRate === 1);
    };
    function fail(a, reason) {
      invalidate(a, reason);
      (0, ports.l72Finish)(reason);
    }
    function observe(a, allowPaused = false) {
      const u = a.l72, e = u.assessment, clock = now(), pos = Math.round((0, ports.p72Position)() * 1e3);
      if (!current() || !evidenceMatches(activeSample(a), e) || !source(a) || segment.mediaSrc !== void 0 && ports.p72V?.src !== segment.mediaSrc) {
        fail(a, "sample-identity-changed");
        return;
      }
      if (ports.document.hidden || a.day !== (0, ports.crISO)() || clock < segment.lastWall || clock - segment.lastWall > 3500) {
        fail(a, "unobserved-playback");
        return;
      }
      const status2 = (0, ports.p72State)();
      if (status2 === "changed") return fail(a, "sample-identity-changed");
      if (!["playing", "ended"].includes(status2) && !(allowPaused && status2 === "paused")) {
        if (segment.advanced) return (0, ports.l72Pause)("Playback paused or buffering.");
        if (ports.Date.now() - u.waitSince > 15e3)
          return (0, ports.l72Pause)("Playback not ready. Resume when ready.");
        segment.startWall = segment.lastWall = clock;
        return;
      }
      const gap = clock - segment.lastWall, delta = pos - segment.lastPos;
      if (!Number.isFinite(pos) || delta < -1 || delta > gap + 250 || pos - segment.startPos > clock - segment.startWall + 250) {
        fail(a, "unexpected-position-change");
        return;
      }
      const isReplay = replayPending(e);
      const frontier = playbackFrontier(e);
      const covered = Math.max(frontier, Math.min(e.endMs, pos));
      u.actualMs += covered - frontier;
      if (isReplay) e.replayCoveredMs = covered;
      else {
        e.coveredMs = covered;
        e.phase = phaseAt(activeSample(a), covered);
      }
      u.mediaPos = covered / 1e3;
      u.left = e.endMs - covered;
      a.remainingMs = u.left;
      segment.lastPos = pos;
      segment.lastWall = clock;
      if (delta > 0.5) {
        segment.advanced = true;
        u.waitSince = ports.Date.now();
      }
      (0, ports.crTimerFlags)(a);
      if (covered >= e.endMs) {
        if (isReplay) e.replayStatus = "valid";
        e.status = "valid";
        (0, ports.l72Finish)("sample-complete");
        return;
      }
      if (status2 === "ended") return fail(a, "sample-ended-early");
      if (ports.Date.now() - u.waitSince > 15e3)
        return (0, ports.l72Pause)("Playback stopped. Resume when ready.");
      const el = (0, ports.p72El)("l72Clock");
      if (el) el.textContent = (0, ports.fmt)(Math.ceil(u.left / 1e3));
      const label = (0, ports.p72El)("l72Status");
      if (label) label.textContent = "Listening \xB7 " + (0, ports.fmt)(Math.floor(u.mediaPos));
      if (!allowPaused && clock - segment.persistWall >= 3e3) {
        segment.persistWall = clock;
        if (!(0, ports.l72Save)())
          (0, ports.l72Pause)("Storage error. Export backup before continuing.");
      }
    }
    function attach() {
      if (attached || !ports.p72V?.addEventListener) return;
      attached = true;
      ports.p72V.addEventListener("seeking", () => {
        const a = current();
        if (!a) return;
        if (!segment.advanced && Math.abs((0, ports.p72Position)() * 1e3 - segment.startPos) <= 1)
          return;
        fail(a, "unexpected-seek");
      });
      ports.p72V.addEventListener("ratechange", () => {
        const a = current();
        if (a && ports.p72V.playbackRate !== 1) fail(a, "playback-rate-changed");
      });
      ports.p72V.addEventListener("ended", () => {
        const a = current();
        if (a && (0, ports.p72State)() === "ended") observe(a);
      });
      ports.p72V.addEventListener("waiting", () => {
        const a = current();
        if (a && segment.advanced && (0, ports.p72State)() === "waiting")
          (0, ports.l72Pause)("Buffering. Resume when ready.");
      });
      ports.p72V.addEventListener("pause", () => {
        const a = current();
        if (a && (0, ports.p72State)() === "paused") (0, ports.l72Pause)("Playback paused.");
      });
    }
    return {
      source,
      begin(a) {
        attach();
        const pos = playbackFrontier(a.l72.assessment);
        segment = {
          active: a,
          evidence: a.l72.assessment,
          startPos: pos,
          lastPos: pos,
          startWall: now(),
          lastWall: now(),
          mediaSrc: ports.p72V?.src,
          advanced: false,
          persistWall: now()
        };
        return segment;
      },
      owns(ticket) {
        return segment === ticket && !!current();
      },
      stop() {
        segment = null;
      },
      tick(a) {
        observe(a);
      },
      flush(a) {
        if (current() !== a) return;
        if (!source(a) || segment.mediaSrc !== void 0 && ports.p72V?.src !== segment.mediaSrc)
          return fail(a, "sample-identity-changed");
        const status2 = (0, ports.p72State)();
        if (ports.document.hidden || a.day !== (0, ports.crISO)() || !["playing", "paused", "ended"].includes(status2)) {
          if (Math.abs((0, ports.p72Position)() * 1e3 - playbackFrontier(a.l72.assessment)) > 1)
            fail(a, "unobserved-playback");
          return;
        }
        if (status2 === "playing" || status2 === "ended" || status2 === "paused") {
          if (now() - segment.lastWall > 3500) return fail(a, "unobserved-playback");
          const pos = Math.round((0, ports.p72Position)() * 1e3);
          if (pos < playbackFrontier(a.l72.assessment) - 1)
            return fail(a, "unexpected-position-change");
          if (pos > playbackFrontier(a.l72.assessment) + 0.5 || status2 === "ended") observe(a, true);
        }
      }
    };
  }

  // src/media/question-set-grade.mjs
  function gradeQuestionSet(t, reviews, attemptId) {
    const result2 = {
      status: "set-incomplete",
      score: 0,
      max: SET_SIZE,
      correct: null,
      independent: false,
      independentItems: 0,
      assistedItems: 0,
      invalidItems: 0,
      unansweredItems: 0,
      items: [],
      expected: null
    };
    if (!validQuestionSet(t) || !Array.isArray(reviews) || reviews.length !== SET_SIZE || typeof attemptId !== "string" || !attemptId)
      return result2;
    let all = true;
    for (let i = 0; i < SET_SIZE; i++) {
      const q = questionTask(t, i), r = reviews[i], e = r?.assessment;
      const valid = r?.index === i && e?.version === 2 && e.attemptId === attemptId && validEvidence(q, e) && r.source?.kind === "local" && r.source.sha256 === "module-" + q.module735.token && r.hintShown === e.hintUsed && Number.isFinite(r.activeMs) && r.activeMs >= e.endMs + (e.replayCount ? e.endMs - e.blindStartMs : 0) && r.mediaPosition === e.endMs / 1e3;
      const answer = r?.answers?.answer;
      let kind = "invalid", correct = null;
      if (valid && ["0", "1"].includes(answer)) {
        const independent = independentResponse(q, e, answer);
        if (e.independent === independent) {
          correct = Number(answer) === q.module735.answer;
          kind = independent ? "independent" : "assisted";
        }
      } else if (valid && !e.independent && (answer === "" || answer === void 0))
        kind = "unanswered";
      if (kind === "independent") {
        result2.independentItems++;
        if (correct) result2.score++;
      } else {
        all = false;
        if (kind === "assisted") result2.assistedItems++;
        else if (kind === "unanswered") result2.unansweredItems++;
        else result2.invalidItems++;
      }
      result2.items.push({ kind, correct, answer: q.module735.answer });
    }
    result2.independent = all;
    result2.correct = all ? result2.score >= 4 : null;
    result2.status = all ? "set-independent" : result2.invalidItems ? "set-invalid" : result2.assistedItems ? "set-assisted" : "set-unassessed";
    return result2;
  }
  function classifySetRecord(row) {
    if (!hasQuestionSet(row)) return null;
    const t = {
      module735: row.module735,
      seconds: row.plannedSecs,
      listening: { id: row.listeningId }
    };
    const e = row.assessmentEvidence, g = row.listeningGrade;
    const grade2 = gradeQuestionSet(t, row.stageReviews, row.coachSessionId);
    const active = Array.isArray(row.stageReviews) ? row.stageReviews.reduce((n, r) => n + (Number.isFinite(r?.activeMs) ? r.activeMs : 0), 0) : 0;
    const matches = validQuestionSet(t) && grade2.items.length === SET_SIZE && Number.isFinite(row.ts) && row.coachCompleted === true && !row.interrupted && e?.version === 3 && e.attemptId === row.coachSessionId && e.mode === t.module735.questionSet?.mode && Number.isFinite(e.startedAt) && e.startedAt <= row.ts && e.startedAt >= 0 && row.assessmentActiveMs === active && e.independent === grade2.independent && g?.status === grade2.status && g?.score === grade2.score && g?.max === SET_SIZE && g?.correct === grade2.correct && g?.independent === grade2.independent && row.module735.correct === grade2.correct && JSON.stringify(g?.items) === JSON.stringify(grade2.items);
    return matches ? grade2 : null;
  }
  function recentArchive(archives, track, lesson, from, to) {
    return (archives || []).some(
      (a) => a?.questionTrack === track && a.questionLesson === lesson && a.actualMs > 0 && Number.isFinite(a.questionArchivedAt) && a.questionArchivedAt >= from && a.questionArchivedAt <= to
    );
  }
  function questionSetMode(rows, track, lesson, day2, now, dayMs3, archives = []) {
    const last = rows.filter((r) => r.module735?.track === track && r.module735.lesson === lesson).sort((a, b) => b.ts - a.ts)[0];
    if (classifySetRecord(last)?.correct === true) {
      if (recentArchive(archives, track, lesson, last.ts, now)) return "acquisition";
      if (dayAfter(day2, last.dayKey) && now - last.ts >= dayMs3) return "retention";
      return "practice";
    }
    return "acquisition";
  }
  function setCheckpoint(rows, dayMs3, archives = []) {
    const sorted = rows.slice().sort((a, b) => a.ts - b.ts);
    let reached = false;
    for (let i = 0; i < sorted.length; i++) {
      const r = sorted[i], g = classifySetRecord(r), p = sorted[i - 1];
      if (g?.independent && g.correct === false) reached = false;
      if (g?.correct === true && r.module735.questionSet.mode === "retention" && p && classifySetRecord(p)?.correct === true && dayAfter(r.dayKey, p.dayKey) && r.assessmentEvidence.startedAt - p.ts >= dayMs3 && !recentArchive(
        archives,
        r.module735.track,
        r.module735.lesson,
        p.ts,
        r.assessmentEvidence.startedAt
      ))
        reached = true;
    }
    return reached;
  }

  // src/media/assessment-report.mjs
  var ASSESSMENT_LABELS = Object.freeze({
    independent: "Independent assessment",
    assisted: "Assisted assessment",
    unassessed: "Not assessed",
    invalid: "Invalid playback",
    provisional: "Unverified evidence",
    legacy: "Legacy \xB7 unverified"
  });
  function taskFromRecord(row) {
    const m = row.module735;
    if (!Number.isInteger(row.plannedSecs) || row.plannedSecs < 4 || !Object.hasOwn(M735_LESSONS, m.track) || !Number.isInteger(m.lesson) || !M735_LESSONS[m.track]?.[m.lesson] || ![0, 1].includes(m.answer) || typeof m.token !== "string" || !m.token || typeof row.listeningId !== "string" || !row.listeningId)
      return null;
    return { module735: m, seconds: row.plannedSecs, listening: { id: row.listeningId } };
  }
  function isGeneratedRecord(row) {
    return !!row?.module735 && ["rhythm", "pitch", "harmony", "fretboard"].includes(row.module735.track);
  }
  function sameEvidence(a, b) {
    return !!b && Object.keys(a).every((k) => a[k] === b[k]) && Object.keys(b).every((k) => b[k] === a[k]);
  }
  function classifyAssessment(row) {
    if (!isGeneratedRecord(row)) return null;
    const e = row.assessmentEvidence, grade2 = row.listeningGrade;
    const review = Array.isArray(row.stageReviews) ? row.stageReviews[0] : null;
    const t = taskFromRecord(row);
    const recordedCorrect = typeof row.module735.correct === "boolean" ? row.module735.correct : null;
    const result2 = {
      track: row.module735.track,
      kind: "provisional",
      recordedCorrect,
      correct: null,
      version: [1, 2, 3].includes(e?.version) ? e.version : null,
      replayCount: null,
      hintUsed: null,
      retries: null,
      legacyEarlyEndpoint: false
    };
    if (hasQuestionSet(row)) {
      const g = classifySetRecord(row);
      if (g) {
        result2.kind = g.independent ? "independent" : g.invalidItems ? "invalid" : g.assistedItems ? "assisted" : "unassessed";
        result2.correct = g.correct;
        result2.setScore = g.score;
        result2.setMax = g.max;
        result2.independentItems = g.independentItems;
      }
      return result2;
    }
    if (!Object.hasOwn(row, "assessmentEvidence")) {
      result2.kind = "legacy";
      result2.legacyEarlyEndpoint = !!t && typeof review?.mediaPosition === "number" && Number.isFinite(review.mediaPosition) && review.mediaPosition >= 0 && review.mediaPosition * 1e3 < blindStartMs(t);
      return result2;
    }
    if (grade2?.status === "invalid-playback" || e?.status === "invalid") {
      result2.kind = "invalid";
      return result2;
    }
    if (!t || !row.coachCompleted || row.interrupted || typeof row.coachSessionId !== "string" || row.coachSessionId !== e?.attemptId || !validEvidence(t, e) || row.stageReviews?.length !== 1 || review?.index !== 0 || !sameEvidence(e, review?.assessment) || review.source?.kind !== "local" || review.source.sha256 !== "module-" + t.module735.token || !Number.isFinite(row.assessmentActiveMs) || row.assessmentActiveMs < e.endMs + (e.version === 2 && e.replayCount ? e.endMs - e.blindStartMs : 0))
      return result2;
    if (e.version === 1) return result2;
    const answer = review.answers?.answer;
    result2.replayCount = e.replayCount;
    result2.hintUsed = e.hintUsed;
    result2.retries = e.retries;
    if (!["0", "1"].includes(answer)) {
      if (grade2?.status === "unassessed" && grade2.correct == null && grade2.score == null && recordedCorrect === null && !e.independent)
        result2.kind = "unassessed";
      return result2;
    }
    const correct = Number(answer) === t.module735.answer;
    const independent = independentResponse(t, e, answer);
    if (row.module735.answerSubmitted !== answer || grade2?.correct !== correct || recordedCorrect !== correct || grade2.score !== Number(correct) || grade2.max !== 1 || grade2.independent !== independent || e.independent !== independent || grade2.status !== (independent ? "independent-review" : "assisted-review") || review.hintShown !== e.hintUsed)
      return result2;
    result2.kind = independent ? "independent" : "assisted";
    result2.correct = correct;
    return result2;
  }
  function summarizeAssessments(log) {
    const empty = () => ({
      total: 0,
      independent: 0,
      independentCorrect: 0,
      independentIncorrect: 0,
      assisted: 0,
      unassessed: 0,
      invalid: 0,
      provisional: 0,
      legacy: 0,
      legacyEarlyEndpoint: 0,
      questionSets: 0,
      independentSets: 0,
      passedSets: 0,
      independentSetItems: 0,
      correctSetItems: 0
    });
    const totals = empty(), tracks = Object.fromEntries(
      ["rhythm", "pitch", "harmony", "fretboard"].map((track) => [track, empty()])
    );
    for (const row of log || []) {
      const r = classifyAssessment(row);
      if (!r) continue;
      for (const count of [totals, tracks[r.track]]) {
        count.total++;
        count[r.kind]++;
        if (r.kind === "independent")
          count[r.correct ? "independentCorrect" : "independentIncorrect"]++;
        if (r.legacyEarlyEndpoint) count.legacyEarlyEndpoint++;
        if (hasQuestionSet(row)) {
          count.questionSets++;
          if (r.kind === "independent") {
            count.independentSets++;
            if (r.correct) count.passedSets++;
          }
          count.independentSetItems += r.independentItems || 0;
          count.correctSetItems += r.setScore || 0;
        }
      }
    }
    return { reportVersion: 1, totals, tracks };
  }

  // src/media/lesson-allocation.mjs
  var DEFAULT_SUBDIVISION_CAP_SECONDS = 300;
  function subdivisionCapMs(plan) {
    const n = plan?.subdivisionCapSeconds;
    return (Number.isInteger(n) && n >= 0 && n <= DEFAULT_SUBDIVISION_CAP_SECONDS ? n : DEFAULT_SUBDIVISION_CAP_SECONDS) * 1e3;
  }
  function isDedicatedSubdivision(t) {
    if (!t || !["ear", "theory"].includes(t.type)) return false;
    if (typeof t.subdivisionDedicated === "boolean") return t.subdivisionDedicated;
    if (t.module735) return ["rhythm", "song"].includes(t.module735.track);
    if (t.lesson737 || t.learningReview)
      return (t.lesson737?.kind || t.learningReview?.kind) === "rhythm";
    return /subdivis|quarter vs eighth|two vs four|two sounds per beat|four sounds per beat/i.test(
      [t.title, t.head, t.focus].filter(Boolean).join(" ")
    );
  }
  function sameDay2(a, b) {
    return allocationDay(a) === allocationDay(b);
  }
  function historicalRaw(state, row) {
    const plans = [
      state.coach?.plan,
      ...Array.isArray(state.coach?.planHistory) ? state.coach.planHistory : []
    ];
    const plan = plans.find((p) => p?.id === row.coachPlanId);
    const modes2 = plan?.days?.[allocationDay(row.dayKey)];
    return modes2 ? Object.values(modes2).flat().find((t) => t?.id === row.coachTaskId) : null;
  }
  function dedicatedRow(state, row) {
    if (isDedicatedSubdivision(row)) return true;
    return row?.listeningVersion === 1 && !row.module735 && row.subdivisionDedicated !== false && isDedicatedSubdivision(historicalRaw(state, row));
  }
  function ms(n, fallback = 0) {
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  }
  function archiveTrack(a) {
    if (a.allocationTrack || a.questionTrack) return a.allocationTrack || a.questionTrack;
    const match = /^module-.*-(rhythm|song|pitch|fretboard|harmony)-[0-9]+$/.exec(a.assignment || "");
    return match?.[1];
  }
  function usedSubdivisionMs(state, day2) {
    const seen = /* @__PURE__ */ new Set();
    let total = 0;
    for (const row of state.log || []) {
      if (!sameDay2(row.dayKey, day2) || !dedicatedRow(state, row)) continue;
      const id2 = row.coachSessionId;
      if (id2 && seen.has(id2)) continue;
      if (id2) seen.add(id2);
      total += ms(row.allocationActiveMs, ms(row.assessmentActiveMs, ms(row.secs) * 1e3));
    }
    for (const a of Array.isArray(state.coach?.listeningArchive) ? state.coach.listeningArchive : []) {
      if (!sameDay2(a.day, day2) || !(a.subdivisionDedicated === true || a.subdivisionDedicated !== false && ["rhythm", "song"].includes(archiveTrack(a))) || a.id && seen.has(a.id))
        continue;
      if (a.id) seen.add(a.id);
      total += ms(a.actualMs);
    }
    return total;
  }
  function remainingSubdivisionMs(state, day2, plan, active) {
    return Math.max(
      0,
      subdivisionCapMs(plan) - usedSubdivisionMs(state, day2) - (sameDay2(active?.day, day2) && isDedicatedSubdivision(active.task) ? ms(active.l72?.actualMs) : 0)
    );
  }
  function nominalAudioMs(t) {
    return hasQuestionSet(t) && validQuestionSet(t) ? t.module735.questionSet.items.reduce((n, q) => n + (q.intro + q.seconds) * 1e3, 0) : ms(t.seconds) * 1e3;
  }
  function futureAudioMs(a) {
    const t = a.task;
    return hasQuestionSet(t) && validQuestionSet(t) ? t.module735.questionSet.items.slice(a.l72.index + 1).reduce((n, q) => n + (q.intro + q.seconds) * 1e3, 0) : 0;
  }
  function canSpendSubdivision(state, day2, plan, a, currentMs) {
    if (a?.task?.allocationPolicy !== 1 || !isDedicatedSubdivision(a.task)) return true;
    return Number.isFinite(currentMs) && currentMs >= 0 && currentMs + futureAudioMs(a) <= remainingSubdivisionMs(
      state,
      day2,
      Number.isInteger(a.task.allocationCapSeconds) ? { subdivisionCapSeconds: a.task.allocationCapSeconds } : plan,
      a
    );
  }
  function activityTrack(row) {
    return row?.allocationTrack || row?.module735?.track || row?.lesson737?.kind || row?.learningReview?.kind || (row?.solfegeStageReviews ? "sol" : null) || (row?.subdivisionDedicated ? "song" : null);
  }
  function pickLesson(candidates, state, day2, plan, preferred) {
    const available = remainingSubdivisionMs(state, day2, plan);
    const logs = state.log || [], archive = Array.isArray(state.coach?.listeningArchive) ? state.coach.listeningArchive : [];
    const scored = [];
    for (const t of candidates) {
      const track = activityTrack(t);
      const lesson = t.module735?.lesson;
      if (isDedicatedSubdivision(t) && nominalAudioMs(t) > available) continue;
      const rows = logs.filter((r) => activityTrack(r) === track);
      if (rows.some((r) => sameDay2(r.dayKey, day2) || dayAfter(r.dayKey, day2)) || archive.some(
        (a) => (sameDay2(a.day, day2) || dayAfter(a.day, day2)) && a.actualMs > 0 && archiveTrack(a) === track
      ))
        continue;
      const last = rows.filter((r) => lesson === void 0 || r.module735?.lesson === lesson).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0];
      const g = last && classifyAssessment(last);
      const priority = t.module735?.questionSet?.mode === "retention" ? 0 : g?.kind === "independent" && g.correct === false ? 1 : 2;
      scored.push({
        t,
        priority,
        preferred: preferred && track === preferred ? 0 : 1,
        last: last?.ts || 0
      });
    }
    scored.sort((a, b) => a.preferred - b.preferred || a.priority - b.priority || a.last - b.last);
    return scored[0]?.t || null;
  }
  function allocationRest(t) {
    const out = {
      ...t,
      type: "theory",
      title: "Rest \xB7 no useful eligible lesson",
      focus: "The available objectives have been covered or are protected. Rest without logging practice time.",
      allocationPolicy: 1,
      allocationRest: true,
      subdivisionDedicated: false,
      ungraded: true,
      noMetro: true,
      purpose: "theory",
      v72Kind: "listening",
      listening: {
        id: "allocation-rest-" + t.id,
        title: "Rest",
        artist: "Guided recovery",
        start: 0,
        reference: null
      }
    };
    delete out.module735;
    delete out.lesson737;
    return out;
  }

  // src/plans/weekly.mjs
  function canonical(value) {
    if (Array.isArray(value)) return value.map(canonical);
    if (value && typeof value === "object")
      return Object.fromEntries(
        Object.keys(value).sort().map((k) => [k, canonical(value[k])])
      );
    return value;
  }
  var samePlan = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
  var meters = ["4/4", "3/4", "6/8", "2/4", "12/8", "9/8", "5/4", "7/8"];
  function validPulse(r) {
    return Number.isFinite(r.bpm) && r.bpm >= 20 && r.bpm <= 300 && meters.includes(r.meter) && [2, 3, 4].includes(r.subdivision);
  }
  function assignment(x) {
    if (!x || typeof x !== "object" || !/^[-\w]{1,80}$/.test(x.id || "") || typeof x.title !== "string" || !x.title.trim() || typeof x.artist !== "string" || !x.artist.trim())
      throw Error("Invalid listening assignment");
    const y = {
      id: x.id,
      title: x.title.slice(0, 120),
      artist: x.artist.slice(0, 120),
      youtubeId: x.youtubeId || "",
      start: x.start ?? 0,
      reference: null
    };
    if (y.youtubeId && !/^[\w-]{11}$/.test(y.youtubeId)) throw Error("Invalid YouTube video ID");
    if (!Number.isFinite(y.start) || y.start < 0 || y.start > 3600)
      throw Error("Invalid listening start");
    if (x.reference) {
      const r = x.reference;
      if (r.verified !== true || typeof r.evidence !== "string" || !r.evidence.trim() || !validPulse(r) || !(/^[\w-]{11}$/.test(r.youtubeId || "") || /^[a-f0-9]{64}$/.test(r.sha256 || "")))
        throw Error("Invalid verified listening reference");
      if (r.youtubeId && r.youtubeId !== y.youtubeId)
        throw Error("Reference video must match assignment");
      y.reference = {
        verified: true,
        evidence: r.evidence.slice(0, 500),
        bpm: r.bpm,
        meter: r.meter,
        subdivision: r.subdivision,
        youtubeId: r.youtubeId || "",
        sha256: r.sha256 || "",
        alternatives: Array.isArray(r.alternatives) ? r.alternatives.filter((a) => a && validPulse(a)).slice(0, 4) : []
      };
    }
    return y;
  }
  function createWeeklyPlans(runtime) {
    const { blocks, dayMs: dayMs3, crValidDate, crDateOfISO, crISO, crIsPairKey, crClampBpm, crFallback } = runtime;
    function task(x, flexible = false) {
      const t = { id: x.id, block: x.block, type: x.type, seconds: x.seconds };
      switch (x.type) {
        case "warmup":
          if (x.drill !== "barre" && (!Number.isInteger(x.drill) || !WARMUPS[x.drill]))
            throw Error("Unknown warm-up drill.");
          t.drill = x.drill;
          break;
        case "pair": {
          const pair2 = String(x.pair || "").replace(/->/g, "\u2192");
          if (!crIsPairKey(x.key + "|" + pair2)) throw Error("Unknown chord pair.");
          if (![1, 2, 3, 4].includes(x.level)) throw Error("Specify pattern level 1\u20134.");
          if (!["consolidate", "maintenance"].includes(x.purpose))
            throw Error("Pair purpose must be consolidate or maintenance.");
          if (x.purpose === "consolidate" && (x.level !== 2 || x.seconds !== 180))
            throw Error("CRS tests require L2 and 180 seconds.");
          Object.assign(t, { key: x.key, pair: pair2, level: x.level, purpose: x.purpose });
          break;
        }
        case "engine":
          if (!runtime.current().engines[x.key] || !Number.isInteger(x.engine) || !ENGINES[x.engine - 1])
            throw Error("Unknown engine.");
          if (x.seconds < 120) throw Error("Engine task must be at least 120 seconds.");
          t.key = x.key;
          t.engine = x.engine;
          break;
        case "corrective":
          if (!flexible && (x.seconds !== 180 || ![1, 2, 3, 4].includes(x.slot)))
            throw Error("Corrective drill must be 3 minutes with slot 1\u20134.");
          if (flexible && x.block !== "correction")
            throw Error("Corrective tasks belong in the correction block.");
          if (flexible && (!Number.isSafeInteger(x.slot) || x.slot < 1))
            throw Error("Corrective slot must be a positive integer.");
          t.slot = x.slot;
          if (!flexible && (x.stageSeconds !== void 0 || x.stagePulse !== void 0))
            throw Error("Custom correction stages require explicit daily budgets.");
          if (flexible && x.stageSeconds !== void 0) {
            const stages = correctionStageSeconds(x.seconds, x.stageSeconds);
            if (!stages)
              throw Error(
                "Correction needs three stage durations totaling the slot (minimum 10 seconds each)."
              );
            t.stageSeconds = stages;
          }
          if (flexible && x.stagePulse !== void 0) {
            if (!validStagePulse(x.stagePulse))
              throw Error("Correction stage pulse must use off/auto; diagnosis is off.");
            t.stagePulse = [...x.stagePulse];
          }
          if (x.key !== void 0 || x.pair !== void 0) {
            const pair2 = typeof x.pair === "string" ? x.pair.replace(/->/g, "\u2192") : "";
            if (typeof x.key !== "string" || !crIsPairKey(x.key + "|" + pair2))
              throw Error("Unknown corrective chord pair.");
            t.key = x.key;
            t.pair = pair2;
          }
          break;
        case "rhythm-transition":
          t.rhythmExercise = rhythmAssignment(x, crIsPairKey);
          t.bpm = x.bpm;
          break;
        case "song":
          if (typeof x.song !== "string" || !x.song.trim()) throw Error("Song name required.");
          t.song = x.song.slice(0, 120);
          if (x.songCorrection !== void 0) {
            t.songCorrection = coachSongCorrection(x.songCorrection);
            if (x.bpm !== void 0) {
              if (!Number.isInteger(x.bpm) || x.bpm < 30 || x.bpm > 250)
                throw Error("BPM must be 30\u2013250.");
              t.bpm = x.bpm;
            }
          }
          break;
        case "ear":
        case "theory":
        case "chord-drill":
          if (typeof x.title !== "string" || !x.title.trim() || typeof x.focus !== "string" || !x.focus.trim())
            throw Error("Listening/theory task needs title and instructions.");
          t.title = x.title.slice(0, 120);
          break;
        default:
          throw Error("Unsupported task " + x.type);
      }
      if (x.reviewOn !== void 0) {
        if (!(x.type === "warmup" && (x.drill !== "barre" || x.seconds === 120) || x.type === "pair" && x.purpose === "maintenance" && x.level === 2 && x.seconds >= 120) || typeof x.reviewOn !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(x.reviewOn) || !crValidDate(x.reviewOn))
          throw Error("Review date requires a valid dated technical or L2 maintenance slot.");
        t.reviewOn = x.reviewOn;
      }
      if (x.lifecycleAction !== void 0) {
        if (x.lifecycleAction !== "redevelop" || x.type !== "warmup" || t.reviewOn !== void 0)
          throw Error("Redevelopment action requires a technical slot without a review date.");
        t.lifecycleAction = "redevelop";
      }
      if (x.learningObjective !== void 0) {
        if (!["ear", "theory"].includes(x.type) || !["rhythm", "pitch", "fretboard", "sol", "harmony", "song"].includes(x.learningObjective))
          throw Error("Invalid coach learning objective.");
        t.learningObjective = x.learningObjective;
      }
      if (x.focus) t.focus = String(x.focus).slice(0, 1500);
      if (x.bpm != null && ["warmup", "engine"].includes(x.type)) {
        if (!Number.isInteger(x.bpm) || x.bpm < 30 || x.bpm > 250) throw Error("BPM must be 30\u2013250.");
        t.bpm = x.bpm;
      }
      return t;
    }
    function schedule(day2, mode, list2, budget) {
      const flexible = budget !== void 0;
      if (!Array.isArray(list2) || !list2.length && budget !== 0 || list2.length > 100)
        throw Error(day2 + " " + mode + " needs an ordered list.");
      const ids = /* @__PURE__ */ new Set();
      let prev = -1, total = 0;
      const tasks = list2.map((x) => {
        if (!x || typeof x.id !== "string" || !/^[\w-]{1,80}$/.test(x.id) || ids.has(x.id))
          throw Error(day2 + " " + mode + ": invalid or duplicate task id.");
        ids.add(x.id);
        const rank = blocks.findIndex((b) => b[0] === x.block);
        if (rank < 0 || !flexible && rank < prev)
          throw Error(day2 + " " + mode + ": invalid block order.");
        prev = rank;
        if (!Number.isInteger(x.seconds) || x.seconds < 60 || x.seconds > 1800)
          throw Error("Task duration must be 60\u20131800 seconds.");
        total += x.seconds;
        if (mode === "rest" && !["ear", "theory"].includes(x.type))
          throw Error("Recovery mode cannot require physical guitar practice.");
        return task(x, flexible);
      });
      const target2 = mode === "normal" ? 4200 : mode === "short" ? 1800 : 600;
      const extended = mode === "normal" && total === 4560;
      if (flexible && total !== budget)
        throw Error(day2 + " " + mode + " schedule must exactly match its declared seconds budget.");
      if (!flexible && total !== target2 && !extended)
        throw Error(
          day2 + " " + mode + " must total " + target2 / 60 + " minutes (received " + total / 60 + ")."
        );
      const slots = tasks.filter((t) => t.type === "corrective").map((t) => t.slot);
      if (new Set(slots).size !== slots.length || !flexible && slots.length > 4)
        throw Error("Duplicate corrective slot.");
      if (!flexible && extended && slots.some((v, i) => i > 0 && v <= slots[i - 1]))
        throw Error("76-minute routine requires ordered corrective blocks, when assigned.");
      const counts = {};
      for (const t of tasks) {
        if (t.type === "pair" && t.purpose === "consolidate") {
          const key = t.key + "|" + t.pair;
          counts[key] = (counts[key] || 0) + 1;
          if (counts[key] > 2) throw Error("At most two qualifying tests per pair per day.");
        }
      }
      return tasks;
    }
    function validate2(o) {
      if (!o || o.v !== 2 || typeof o.id !== "string" || !/^[a-zA-Z0-9_-]{1,80}$/.test(o.id))
        throw Error("Plan v2 requires a unique id.");
      if (!crValidDate(o.weekOf) || !crValidDate(o.until) || o.until < o.weekOf || crDateOfISO(o.until) - crDateOfISO(o.weekOf) > 30 * dayMs3)
        throw Error("Invalid plan start/end dates (maximum 31 days).");
      if (!o.days || typeof o.days !== "object" || Array.isArray(o.days))
        throw Error("Plan needs dated days.");
      const out = {
        v: 2,
        id: o.id,
        weekOf: o.weekOf,
        until: o.until,
        note: String(o.note || "").slice(0, 1200),
        baseline: {},
        days: {}
      };
      if (o.dailyBudgets !== void 0) {
        if (!o.dailyBudgets || typeof o.dailyBudgets !== "object" || Array.isArray(o.dailyBudgets))
          throw Error("Daily budgets must be dated objects of seconds.");
        out.dailyBudgets = {};
      }
      if (o.revision !== void 0) {
        if (!out.dailyBudgets || !Number.isSafeInteger(o.revision) || o.revision < 1)
          throw Error(
            "A plan revision requires explicit daily budgets and a positive revision number."
          );
        out.revision = o.revision;
      }
      if (o.subdivisionCapSeconds !== void 0) {
        if (!Number.isInteger(o.subdivisionCapSeconds) || o.subdivisionCapSeconds < 0 || o.subdivisionCapSeconds > 300)
          throw Error("Dedicated subdivision cap must be 0\u2013300 seconds.");
        out.subdivisionCapSeconds = o.subdivisionCapSeconds;
      }
      if (o.baseline && typeof o.baseline === "object") {
        for (const [key, v] of Object.entries(o.baseline)) {
          const normalized = key.replace(/->/g, "\u2192");
          if (!crIsPairKey(normalized) || !Number.isInteger(v) || v < 30 || v > 250)
            throw Error("Invalid baseline " + key);
          out.baseline[normalized] = v;
        }
      }
      for (const date = crDateOfISO(o.weekOf); crISO(date) <= o.until; date.setDate(date.getDate() + 1)) {
        const day2 = crISO(date), d = o.days[day2];
        if (!d) throw Error("Missing dated schedule " + day2);
        const modes2 = {};
        if (out.dailyBudgets) {
          const budgets = o.dailyBudgets[day2];
          if (!budgets || !["normal", "short", "rest"].every(
            (m) => Number.isSafeInteger(budgets[m]) && budgets[m] >= 0 && budgets[m] <= 86400
          ))
            throw Error("Each date needs explicit normal, short and rest budgets in seconds.");
          if (budgets.short > budgets.normal || budgets.rest > budgets.short)
            throw Error(
              "Recovery budget must not exceed short budget, which must not exceed normal."
            );
          out.dailyBudgets[day2] = Object.fromEntries(
            ["normal", "short", "rest"].map((m) => [m, budgets[m]])
          );
        }
        for (const mode of ["normal", "short", "rest"])
          modes2[mode] = schedule(day2, mode, d[mode], out.dailyBudgets?.[day2][mode]);
        out.days[day2] = modes2;
      }
      if (out.dailyBudgets && Object.keys(o.dailyBudgets).some((d) => !out.days[d]))
        throw Error("Daily budget date outside plan.");
      if (o.listening != null) {
        if (typeof o.listening !== "object" || Array.isArray(o.listening))
          throw Error("Listening must be dated assignments");
        out.listening = {};
        for (const [day2, x] of Object.entries(o.listening)) {
          if (!out.days[day2]) throw Error("Listening date outside plan");
          out.listening[day2] = assignment(x);
        }
      }
      if (o.approvedLessons737 !== void 0) {
        const a = o.approvedLessons737;
        if (!a || typeof a !== "object" || Array.isArray(a) || Object.entries(a).some(
          ([k, v]) => !runtime.lessons()[k] || !Number.isInteger(v) || v < 0 || v >= runtime.lessons()[k].length
        ))
          throw Error("Invalid approved lesson index.");
        out.approvedLessons737 = { ...a };
      }
      return out;
    }
    function convert(p) {
      const start = crDateOfISO(p.weekOf), end = new Date(start.getTime());
      end.setDate(end.getDate() + 6);
      const out = {
        v: 2,
        id: "legacy-" + p.weekOf,
        weekOf: p.weekOf,
        until: crISO(end),
        note: "Converted legacy plan: " + (p.note || "") + " \xB7 CRS controls switch BPM; maintenance uses the new time budget.",
        baseline: {},
        days: {}
      };
      for (const key of Object.keys(p.bpm || {})) {
        if (crIsPairKey(key)) out.baseline[key] = crClampBpm(p.bpm[key]);
      }
      for (let i = 0; i < 7; i++) {
        const d = new Date(start.getTime());
        d.setDate(d.getDate() + i);
        const day2 = crISO(d), dow = d.getDay(), modes2 = crFallback(day2);
        const k = [2, 4, 6].includes(dow) ? "D" : "G";
        for (const list2 of Object.values(modes2)) {
          list2.filter((t) => t.block === "maintenance" && t.type === "pair").forEach((t, j) => {
            if (p.switches?.[k] && runtime.current().pairs[k][p.switches[k][j]])
              t.pair = p.switches[k][j];
          });
          for (const t of list2) {
            if (t.type === "engine" && p.engines?.[k]?.length) {
              t.engine = p.engines[k][0];
              const bpm = p.bpm && p.bpm[k + "|" + t.engine];
              if (bpm) t.bpm = crClampBpm(bpm);
            }
            if (t.type === "song" && p.songs?.[dow]?.length) t.song = p.songs[dow][0];
          }
        }
        out.days[day2] = modes2;
      }
      return validate2(out);
    }
    function parse(text) {
      try {
        const input = JSON.parse(String(text).replace(/^\uFEFF/, ""));
        if (input.v === 1) {
          const old = runtime.parseLegacy(text);
          if (old.err) throw Error(old.err);
          return { plan: convert(old.plan), legacy: true };
        }
        return { plan: validate2(input) };
      } catch (e) {
        return { err: e.message || "Invalid plan JSON" };
      }
    }
    function apply(text) {
      if (runtime.busy()) {
        runtime.notify(
          "Finish first",
          "Save or discard your active practice before changing the plan."
        );
        return;
      }
      const result2 = parse(text);
      if (result2.err) {
        runtime.notify("Plan not applied", runtime.escape(result2.err));
        return;
      }
      const coach = runtime.ensure(), plan = result2.plan, old = coach.plan;
      const existing = [old, ...coach.planHistory || []].find((p) => p?.id === plan.id);
      const amendment = !!(existing && old?.id === plan.id && plan.revision && !samePlan(old, plan));
      if (amendment) {
        const err = revisionError(old, plan, runtime.current(), crISO(), samePlan);
        if (err) {
          runtime.notify("Plan not applied", runtime.escape(err));
          return;
        }
      } else if (plan.revision && old?.id !== plan.id) {
        runtime.notify("Plan not applied", "A revision must reference the currently installed plan.");
        return;
      } else if (existing && !samePlan(existing, plan)) {
        runtime.notify(
          "Plan not applied",
          "This plan ID already belongs to another schedule. Use a new unique plan ID."
        );
        return;
      }
      if (plan.weekOf <= crISO() && plan.until >= crISO() && (runtime.current().log.some(
        (e) => allocationDay(e.dayKey) === allocationDay(runtime.today()) && e.coachTaskId
      ) || (Array.isArray(coach.allocationRests) ? coach.allocationRests : []).some(
        (r) => allocationDay(r.day) === crISO()
      )) && !amendment && (!old || old.id !== plan.id || !samePlan(old, plan))) {
        runtime.notify(
          "Plan not applied",
          "Today already contains guided work. Apply a plan starting on a future date."
        );
        return;
      }
      const snapshot = runtime.copy(runtime.current());
      try {
        if (old && old.id !== plan.id) {
          coach.planHistory = coach.planHistory.filter((q) => q.id !== old.id);
          coach.planHistory.push(old);
        }
        coach.plan = plan;
        runtime.save();
        runtime.show(plan);
        runtime.notify(
          "Plan applied",
          result2.legacy ? "Legacy plan converted to the 70 / 30 / 10-minute CRS format." : "Dated coach plan saved. Existing progress is unchanged."
        );
      } catch {
        runtime.replace(snapshot);
        runtime.notify("Plan not saved", "Storage error. Export backup and retry.");
      }
    }
    return { assignment, validate: validate2, convert, parse, apply };
  }

  // src/plans/daily.mjs
  function createDailyPlanner(host) {
    function plan() {
      return planForDay(host.ensure(), host.iso());
    }
    function fallback(day2) {
      const dow = host.dateOfISO(day2).getDay(), src = dow === 6 ? "2026-12-05" : dow === 0 ? "2026-12-06" : dow === 2 || dow === 4 ? "2026-12-05" : "2026-12-04";
      const modes2 = host.copy(host.pilot().days[src]);
      if (dow !== 0) {
        const rot = host.rotation()[dow];
        if (rot)
          Object.keys(modes2).forEach((mode) => {
            const list2 = modes2[mode];
            list2.forEach((t) => {
              if (t.id === "wu-ninja") t.drill = rot.n[0];
            });
            const stamps = list2.filter((t) => /^wu-rub/.test(t.id));
            stamps.forEach((t, i) => {
              t.drill = rot.r[i];
              t.id = "wu-rub" + rot.r[i];
            });
          });
      }
      return modes2;
    }
    function roster(mode) {
      const p = plan(), modes2 = p ? p.days[host.iso()] : fallback(host.iso());
      return modes2[mode || host.mode()] || [];
    }
    function mergeSongSlots(list2) {
      const active = host.active(), out = [];
      for (let i = 0; i < list2.length; i++) {
        const t = list2[i], n = list2[i + 1];
        if (t.type === "song" && n && n.type === "song" && t.song === n.song && t.seconds === 360 && n.seconds === 360) {
          const merged = Object.assign({}, t, { id: t.id + "+" + n.id, seconds: 720 });
          const oldActive = active && (active.task.id === t.id || active.task.id === n.id);
          if (host.done(merged) || !oldActive && !host.done(t) && !host.done(n)) {
            out.push(merged);
            i++;
            continue;
          }
        }
        out.push(t);
      }
      return out;
    }
    return { plan, fallback, roster, mergeSongSlots };
  }

  // src/practice/correction-catalog.mjs
  var CAUSE_DETAILS = [
    ["placement", "Finger placement / formation"],
    ["clarity", "Buzzing or muted strings"],
    ["pressure", "Excess pressure (without pain)"],
    ["timing", "Lost pulse / late change"],
    ["picking", "Wrong string / picking movement"],
    ["strumming", "Strumming pattern / accents"],
    ["wrong-chord", "Wrong chord / shape"],
    ["transition", "Slow or uneven transition"],
    ["unknown", "Another or uncertain problem"]
  ];
  var RHYTHM_CAUSE_DETAILS = [
    ["pattern-change", "Hesitation when changing rhythm pattern"],
    ["dynamics", "Uncontrolled accents / dynamics"]
  ];
  function mixedDetails(value) {
    const selected = [...CAUSE_DETAILS, ...RHYTHM_CAUSE_DETAILS].map(([id2]) => id2).filter((id2) => Array.isArray(value?.mistakeCauses) && value.mistakeCauses.includes(id2));
    return selected.length ? {
      mistakeCauses: selected,
      ...selected.includes(value.primaryCause) ? { primaryCause: value.primaryCause } : {}
    } : {};
  }
  function mixedCauseMarkup(d) {
    const { mistakeCauses = [], primaryCause } = mixedDetails(d);
    const choices = [
      ...CAUSE_DETAILS,
      ...RHYTHM_CAUSE_DETAILS.filter(([id2]) => mistakeCauses.includes(id2))
    ];
    return '<fieldset class="cr-mixed-causes coach-details"><legend>Which difficulties occurred?</legend><p class="coach-small">Select all that apply. Keep one total mistake count; no separate counts.</p>' + choices.map(
      ([id2, label]) => '<label class="coach-check"><input type="checkbox" data-cr-detail="' + id2 + '"' + (mistakeCauses.includes(id2) ? " checked" : "") + "> " + label + "</label>"
    ).join("") + '<label class="coach-label">Main issue to isolate (optional)<select class="cr-primary-cause"><option value="">Not sure / no main issue</option>' + choices.map(
      ([id2, label]) => '<option value="' + id2 + '"' + (id2 === primaryCause ? " selected" : "") + (mistakeCauses.includes(id2) ? "" : " disabled") + ">" + label + "</option>"
    ).join("") + "</select></label></fieldset>";
  }
  var isolation = {
    placement: "Release and reform slowly. Check finger position and minimum pressure before sounding.",
    clarity: "Sound intended strings individually. Change one finger or pressure at a time; identify the unclear string yourself.",
    pressure: "Release completely between attempts. Use the lightest comfortable pressure that produces a clear note. Rest if tension returns.",
    timing: "Count a slow, steady pulse aloud. Reduce movement or pattern complexity until the pulse stays even.",
    picking: "Choose two adjacent intended strings. Look at the picking hand, then alternate slowly with small movements.",
    strumming: "Mute the strings gently and rehearse the assigned stroke directions and accents without chord changes.",
    "wrong-chord": "Name the intended chord before forming it. Check the shape against the chord guide without speed.",
    transition: "Isolate the movement between positions. Release, move deliberately, and reform without rushing.",
    diagnostic: "Try one easy repetition. Separate movement, clarity and rhythm; identify the first observable problem. Isolate just that movement, string or pulse. If still uncertain, stay slow and record what you noticed. Do not guess."
  };
  function correctionRecipe(target2) {
    if (!target2 || !["pair", "engine", "technique", "barre"].includes(target2.kind) || target2.tension)
      return null;
    const details = mixedDetails(target2);
    let cause = target2.cause;
    if (cause === "mixed")
      cause = details.primaryCause || (details.mistakeCauses?.length === 1 ? details.mistakeCauses[0] : "diagnostic");
    if (cause === "fretting" || cause === "buzzing" || cause === "muting") cause = "clarity";
    if (cause === "wrong")
      cause = target2.kind === "pair" ? "wrong-chord" : target2.techId === "8" ? "picking" : "diagnostic";
    if (cause === "strumming" && target2.techId === "8") cause = "picking";
    if (!Object.hasOwn(isolation, cause)) cause = "diagnostic";
    if (target2.kind === "barre" && !["placement", "clarity", "pressure", "diagnostic"].includes(cause))
      cause = "clarity";
    const engine = ENGINES.find((e) => e.n === target2.engine);
    const loop = KEYS.find((k) => k.id === target2.key)?.loop;
    const activity = target2.kind === "pair" ? "Alternate " + target2.pair + " slowly; use one controlled downstroke before returning to the assigned L2 pattern." : target2.kind === "engine" ? "Count " + (engine?.sig || "the assigned meter") + ": " + (engine?.pat || "assigned strokes") + ". " + (engine?.note || "") + " Start with one chord, then use the familiar progression" + (loop ? " (" + loop.join("\u2013") + ")" : "") + "." : target2.kind === "barre" ? "Form full F (133211) briefly, sound each string individually, release and rest between formations. No speed target." : target2.techId === "8" ? "Hold the familiar G chord; pick the intended strings individually, then resume the familiar arpeggio slowly." : "Use a short familiar portion of " + target2.label + "; isolate two movements before returning to the assigned exercise.";
    return {
      id: target2.kind + ":" + cause,
      version: 1,
      cause,
      stages: [
        {
          seconds: 60,
          name: "Diagnose",
          task: "Identify the actual difficulty at an easy pace. " + (target2.kind === "barre" ? "Use brief comfortable formations, with release and rest." : activity)
        },
        {
          seconds: 60,
          name: "Isolate",
          task: isolation[cause] + (target2.kind === "barre" ? " Release frequently; never sustain painful pressure." : "")
        },
        {
          seconds: 60,
          name: "Reintegrate and review",
          task: activity + " Keep the pulse comfortable. Note any remaining difficulty; do not mark mastery. Stop physical practice if pain occurs."
        }
      ]
    };
  }
  function noteCorrectionRehearsal(coach, task, ts) {
    if (task?.type !== "corrective" || !task.correctionRecipe) return;
    const target2 = task.correctionTarget;
    const profile = target2?.kind === "barre" ? coach?.fullF : target2?.kind === "technique" ? coach?.tech?.[target2.techId] : null;
    if (profile) profile.lastAt = Math.max(profile.lastAt || 0, ts);
  }
  function configureCorrection(task, recipe) {
    const durations = correctionStageSeconds(task.seconds, task.stageSeconds);
    if (!recipe || !durations || !validStagePulse(task.stagePulse)) return null;
    const target2 = task.correctionTarget;
    const observed2 = target2?.evidence?.bpm;
    const usable = Number.isFinite(observed2) && observed2 >= 20 && observed2 <= 250 && target2.kind !== "barre" && !["pressure", "diagnostic"].includes(recipe.cause);
    const meter = target2?.kind === "engine" ? ENGINES.find((e) => e.n === target2.engine)?.sig : "4/4";
    const bpm = usable ? Math.max(
      20,
      Math.min(250, Math.floor(Math.min(observed2, task.bpm || observed2) - (task.bpm ? 0 : 2)))
    ) : null;
    const rhythmicIsolation = ["timing", "strumming", "picking"].includes(recipe.cause);
    const defaults = ["off", rhythmicIsolation ? "auto" : "off", "auto"];
    return {
      ...recipe,
      version: 2,
      stages: recipe.stages.map((s, i) => {
        const automatic = (task.stagePulse || defaults)[i] === "auto";
        return {
          ...s,
          seconds: durations[i],
          pulse: i > 0 && (i !== 1 || rhythmicIsolation) && automatic && bpm && ["4/4", "3/4", "6/8"].includes(meter) ? { bpm, meter } : null
        };
      })
    };
  }

  // src/plans/exercise-resolver.mjs
  function createExerciseResolver(host) {
    function base(raw, now) {
      if (!raw) return null;
      let t = Object.assign({}, raw, {
        rawSignature: host.signature(raw),
        planId: host.plan() ? host.plan().id : "fallback"
      });
      const day2 = host.iso();
      now = now || host.now();
      if (t.type === "rhythm-transition") return resolveRhythm(t, host, day2);
      if (t.type === "warmup") {
        if (t.drill === "barre") {
          t.title = host.barreName();
          t.focus = "Gentle squeeze and release. Use the side of the index only with comfortable pressure. Stop if pain or skin irritation develops.";
          t.noMetro = true;
          t.ungraded = true;
        } else {
          const w = host.warmups()[t.drill];
          t.title = w.name;
          t.focus = w.desc;
          t.bpm = t.bpm || host.lastBpm("warmup", w.name) || host.warmupTargets()[t.drill] || 60;
          if (t.drill === 8)
            t.focus = "Rung 1 on G: strings 6\u20135\u20134\u20133\u20132\u20131\u20132\u20133\u20134\u20135\u20136. One note per beat, relaxed alternate picking; hold the G shape still.";
          if (t.drill === 9)
            t.focus = "Open Em pentatonic: E 0\u20133, A 0\u20132, D 0\u20132, G 0\u20132, B 0\u20133, e 0\u20133; alternate picking, even tone.";
        }
      } else if (t.type === "pair") {
        if (!host.chords(t.key) && !host.engines(t.key))
          return Object.assign(t, {
            type: "chord-drill",
            title: "Chord formation \xB7 Key " + t.key,
            focus: "The chord gate is not clean yet. Check each chord individually, without speed testing. Use Skills to confirm chord shapes when ready.",
            ungraded: true,
            noMetro: true,
            substitution: "Chord gate remains locked"
          });
        const c = host.pair(t.key, t.pair);
        t.bpm = c.working;
        t.title = t.pair + " \xB7 Key " + t.key;
        t.focus = "Maintain the pulse. Alternate the two chords once per beat (as in the previous app): two downstrokes per beat, eight per bar at L2. Count one mistake per failed change; do not double-count its resulting strums.";
        if (t.level !== 2)
          t.focus = "Use the assigned strumming level. No L2 qualification at other patterns.";
        host.resolvePair(t, c, day2, now);
      } else if (t.type === "corrective") {
        t = host.correction(t);
      } else if (t.type === "engine") {
        if (!host.engines(t.key))
          return Object.assign(t, {
            type: "theory",
            title: "Rhythm study \xB7 Key " + t.key,
            focus: "The engine gate is locked. Count the pattern silently and listen for the accents; do not claim a rhythm-engine pass.",
            noMetro: true,
            ungraded: true,
            substitution: "Engine gate locked"
          });
        const en = host.engineDefinitions()[t.engine - 1], ed = host.state().engines[t.key][t.engine];
        t.title = "Key " + t.key + " \xB7 E" + en.n + " " + en.name;
        t.bpm = t.bpm || ed.curBpm;
        t.sig = en.sig;
        t.focus = en.pat + (en.note ? " \xB7 " + en.note : "") + "\nMaintain the groove and steady chord changes.";
      } else if (t.type === "song") {
        const song = host.findSong(t);
        t.title = song ? song.name : t.song;
        t.songId = song ? song.id : null;
        t.noMetro = true;
        t.focus = (t.focus || "Play steadily.") + (song ? "\nKey/capo: " + song.key + " \xB7 chords: " + song.chords + " \xB7 pattern: " + song.strum : "\nSong not in repertoire: use your own chord chart.");
      }
      if (t.type === "ear" || t.type === "theory" || t.type === "chord-drill") {
        t.noMetro = true;
        t.ungraded = true;
      }
      if (t.type === "corrective") {
        t.noMetro = true;
        t.ungraded = true;
      }
      return t;
    }
    function technique(previous) {
      return function(raw, now) {
        let t = previous(raw, now);
        if (!t || t.type !== "warmup") return t;
        const id2 = t.drill, w = host.tech(id2, t.bpm), day2 = host.iso();
        t.techId = String(id2);
        t.techStage = w.stage;
        t.techPattern = w.pattern;
        t.techStatus = w.status;
        t.techPurpose = "development";
        t.techBpm = w.working;
        t.techMinDays = id2 === 8 ? 2 : 3;
        if (id2 === "barre") {
          t.ungraded = false;
          t.noMetro = true;
          delete t.bpm;
          t.focus = "Form your small F shape (xx3211), then check D, G, B and high e individually. Count each unclear required string per check; release pressure between checks. Stop if pain. Full six-string F is a later coach-approved stage.";
          t.techMinDays = 3;
        } else {
          t.bpm = w.working;
          if (id2 === 8) {
            t.title = "Arpeggio \xB7 Rung " + w.stage + (w.stage === 2 ? w.pattern ? "B" : "A" : "");
            t.focus = w.stage === 1 ? "Hold G. Pick " + host.sequence(w).join("\u2013") + ". One note per beat, alternate picking." : w.stage === 2 ? "Hold G. Repeat " + host.sequence(w).join("\u2013") + ". One note per beat." : w.stage === 3 ? "One bar each: G, C, D, Em. Bass\u20133\u20132\u20131; bass strings 6,5,4,6. Keep the pulse." : "One bar each: G, C, D, Em. Alternate bass\u20133\u20132\u20133 and bass\u20133\u20132\u20131 each bar. One note per beat. Keep tone even.";
          }
        }
        t = host.resolveTechnique(t, w, day2, now);
        return t;
      };
    }
    function repertoire(previous) {
      return function(raw, now) {
        if (!raw) return null;
        now = now || host.now();
        if (raw.type === "warmup" && raw.drill === "barre") {
          let t2 = Object.assign({}, raw, {
            rawSignature: host.signature(raw),
            planId: host.plan() ? host.plan().id : "fallback",
            title: "Full F major \xB7 133211",
            focus: "Fresh formations with release; test every string. No BPM target. Stop for pain.",
            noMetro: true,
            ungraded: false,
            v7Kind: "fullF",
            v7Stages: raw.seconds === 120 ? host.fullFStages() : [
              {
                seconds: raw.seconds,
                name: "Gentle full F preparation",
                task: "Form gently, release, test individual strings. No speed target."
              }
            ]
          });
          const w = host.fullF(), day2 = host.iso();
          t2 = host.resolveFullF(t2, w, day2, now);
          return t2;
        }
        const t = previous(raw, now);
        if (t.type === "song") {
          const song = host.song(host.state().songs.find((s) => s.id === t.songId) || t.song);
          if (song) {
            t.v7Kind = "song";
            t.libraryIndex = song.index;
            t.title = song.data.title;
            t.v7Stages = t.songCorrection ? [
              {
                name: "Targeted song correction",
                seconds: t.seconds,
                task: "Isolate the assigned difficulty.",
                run: false,
                ear: false,
                guide: true
              }
            ] : host.songStages(song, t.seconds);
            t.focus = "Follow the current stage. Section times are approximate; manually select cues from the recording. Do not practise deferred shapes or target pairs awaiting retention.";
            t.noMetro = true;
            t.ungraded = false;
          } else if (t.songCorrection) {
            return {
              ...t,
              type: "theory",
              title: "Song correction reflection",
              focus: "Song is not in the available repertoire. Ask the coach to identify it; do not guess a chord or section.",
              noMetro: true,
              ungraded: true,
              substitution: "Song correction requires a recognized song"
            };
          }
        }
        if (t.type === "corrective") {
          t.v7Kind = t.correctionRecipe ? "cause-correction" : "correction";
          t.v7Stages = t.correctionRecipe?.stages || host.correctionStages();
        }
        if (t.type === "engine") {
          const loops = {
            G: [
              ["G", "C", "D", "Em"],
              ["G", "D", "Em", "C"],
              ["C", "Em", "G", "D"]
            ],
            D: [
              ["D", "G", "A", "Em"],
              ["D", "A", "Em", "G"],
              ["G", "Em", "D", "A"]
            ],
            A: [
              ["A", "D", "E", "Dm"],
              ["A", "E", "D", "A"],
              ["D", "Dm", "A", "E"]
            ]
          };
          const choices = loops[t.key] || [host.keys().find((k) => k.id === t.key).loop];
          const ix = Math.floor(host.dateOfISO(host.iso()).getTime() / 864e5) % choices.length;
          t.v7Progression = choices[ix].slice();
          t.v7BeatsPerChord = host.engineDefinitions()[t.engine - 1].sig === "6/8" ? 6 : host.engineDefinitions()[t.engine - 1].sig === "3/4" ? 3 : 4;
          t.focus = "One bar per chord; keep the same tempo and original rhythm. This progression stays fixed for the session.";
        }
        return t;
      };
    }
    function listening(previous) {
      return function(raw, now) {
        const t = previous(raw, now);
        if (!t || raw?.type !== "ear" || raw.block !== "ear" || !["ear-main", "ear-short", "rest-ear"].includes(raw.id))
          return t;
        let x = host.plan()?.listening?.[host.iso()] || (host.iso() === "2026-12-05" ? host.pilotListening() : null);
        if (!x || ![120, 300, 360].includes(t.seconds)) return t;
        try {
          x = host.listeningAssignment(x);
        } catch {
          return t;
        }
        return Object.assign(t, {
          v72Kind: "listening",
          ...isDedicatedSubdivision(raw) ? { subdivisionDedicated: true } : {},
          listening: x,
          title: "Listening \xB7 " + x.title,
          noMetro: true,
          ungraded: true
        });
      };
    }
    function correctionDuration(previous) {
      return function(raw, now) {
        const t = previous(raw, now);
        if (t?.type !== "corrective") return t;
        if (!t.correctionTarget && t.key && t.pair && (t.seconds !== 180 || raw.type === "corrective")) {
          t.correctionTarget = {
            id: "pair|" + t.key + "|" + t.pair,
            kind: "pair",
            key: t.key,
            pair: t.pair,
            label: t.key + " " + t.pair,
            cause: "unknown"
          };
          t.correctionRecipe = correctionRecipe(t.correctionTarget);
        }
        if (validCorrectionSeconds(t.seconds) && t.correctionRecipe) {
          const recipe = configureCorrection(t, t.correctionRecipe);
          if (recipe)
            return {
              ...t,
              correctionRecipe: recipe,
              v7Kind: "cause-correction",
              v7Stages: recipe.stages,
              noMetro: true,
              ungraded: true
            };
        } else if (t.seconds === 180 && !t.correctionRecipe && raw.stageSeconds === void 0 && raw.stagePulse === void 0)
          return t;
        return {
          ...t,
          type: "theory",
          correctionRecipe: void 0,
          correctionTarget: void 0,
          v7Kind: void 0,
          v7Stages: void 0,
          noMetro: true,
          ungraded: true,
          title: "Technique reflection",
          focus: "Invalid corrective allocation. Reflect hands-free and ask the coach to revise the slot.",
          substitution: "Correction requires valid duration and stage settings."
        };
      };
    }
    function attemptLimit(previous) {
      return function(raw, now) {
        const t = previous(raw, now);
        if (t?.type === "pair" && t.purpose === "consolidate" && host.day(host.pair(t.key, t.pair), host.iso()).attempts.length >= 2) {
          t.purpose = "reinforcement";
          t.focus += " Daily qualification attempt limit reached; this is reinforcement only.";
        }
        return t;
      };
    }
    function replacement(previous) {
      return function(raw, now) {
        return host.replacement(previous(raw, now), raw);
      };
    }
    function generatedLesson(previous) {
      return function(raw, now) {
        const t = previous(raw, now);
        return t?.u733Replacement && typeof t.u733Replacement === "object" ? host.chooseLesson(t) : t;
      };
    }
    function handsFree(previous) {
      return function(raw, now) {
        const t = previous(raw, now);
        if (!t || t.allocationPolicy === 1) return t;
        if (t.learningObjective && ["ear", "theory"].includes(t.type)) return host.chooseLesson(t);
        if (host.isSolfege(t)) return t;
        if (host.isListening(t)) {
          if (!t.module735 && isDedicatedSubdivision(t)) return host.chooseLesson(t);
          return t;
        }
        if (t.ungraded && ["ear", "theory"].includes(t.type)) {
          const p = {
            ...t,
            u733Replacement: {
              protected: t.substitution ? "Original technical slot" : "Hands-free activity"
            }
          };
          return host.chooseLesson(p);
        }
        return t;
      };
    }
    function finalFlag(previous) {
      return function(raw, now) {
        const t = previous(raw, now);
        if (t?.noMetro && !host.isListening(t) && !host.isSong(t))
          t.u733Replacement = t.u733Replacement || true;
        return t;
      };
    }
    return {
      base,
      technique,
      repertoire,
      listening,
      correctionDuration,
      attemptLimit,
      replacement,
      generatedLesson,
      handsFree,
      finalFlag
    };
  }

  // src/plans/optional.mjs
  function readTask(a, i, catalog) {
    if (!a || !catalog.has(a.action) || !Number.isInteger(a.seconds) || a.seconds < 60 || a.seconds > 600 || a.seconds % 30 !== 0)
      throw Error(
        "Task " + (i + 1) + ": choose an existing exercise and 60\u2013600 seconds in 30-second steps."
      );
    const kind = a.action.split("|")[0];
    if (kind === "corrective" && a.seconds !== 180)
      throw Error(
        "Standard correction requires 180 seconds; use Silent switches for other durations."
      );
    if (a.bpm != null && (!Number.isInteger(a.bpm) || a.bpm < 30 || a.bpm > 250))
      throw Error("Task " + (i + 1) + ": BPM must be 30\u2013250.");
    if (a.level != null && (!Number.isInteger(a.level) || a.level < 1 || a.level > 4))
      throw Error("Invalid rhythm level.");
    if (a.quiet != null && typeof a.quiet !== "boolean") throw Error("Invalid quiet setting.");
    if (a.instructions != null && (typeof a.instructions !== "string" || a.instructions.length > 600))
      throw Error("Instructions must be text, maximum 600 characters.");
    if (kind === "corrective" && a.quiet)
      throw Error("Use Silent switches for no-metronome correction.");
    return {
      action: a.action,
      seconds: a.seconds,
      bpm: a.bpm ?? null,
      level: a.level ?? 2,
      quiet: !!a.quiet,
      instructions: a.instructions || ""
    };
  }
  function addStages(task, stages, index) {
    if (stages === void 0) return;
    const kind = task.action.split("|")[0];
    if (!["silent", "warmup", "pair", "engine"].includes(kind) || !(task.quiet || kind === "silent"))
      throw Error("Custom timed stages are available for quiet technical correction only.");
    if (!Array.isArray(stages) || !stages.length || stages.length > 12 || stages.some(
      (s) => !s || !Number.isInteger(s.seconds) || s.seconds < 5 || typeof s.action !== "string" || !s.action.trim() || s.action.length > 280
    ) || stages.reduce((sum, s) => sum + s.seconds, 0) !== task.seconds)
      throw Error(
        "Task " + (index + 1) + ": stage seconds must add up exactly to the task duration; each step needs a clear instruction."
      );
    task.stages = stages.map((s) => ({ seconds: s.seconds, action: s.action.trim() }));
  }
  function parseOptional(v, { format, limit, today, catalog }) {
    if (!v || v.format !== format || v.date !== today() || typeof v.id !== "string" || !/^[a-zA-Z0-9_-]{1,80}$/.test(v.id) || !Array.isArray(v.tasks) || !v.tasks.length || v.tasks.length > 20)
      throw Error("Use a dated extra-practice JSON for today, with 1\u201320 tasks.");
    const choices = new Map(catalog());
    const tasks = v.tasks.map((a, i) => readTask(a, i, choices));
    if (tasks.reduce((n, t) => n + t.seconds, 0) > limit)
      throw Error("Optional session limit: 20 minutes.");
    if (tasks.filter((t) => t.action === "barre").reduce((n, t) => n + t.seconds, 0) > 180)
      throw Error(
        "Extra full-F practice is limited to 3 minutes per list. Release and rest between formations."
      );
    tasks.forEach((task, i) => addStages(task, v.tasks[i].stages, i));
    return { format, id: v.id, date: v.date, tasks };
  }
  function importOptional(v, runtime) {
    if (!runtime.free())
      throw Error(
        "Complete Today and save pending attempts first; recovery locks optional practice."
      );
    const list2 = runtime.parse(v);
    for (const [i, task] of list2.tasks.entries()) {
      const reason = runtime.blocked(task);
      if (reason) throw Error(task.action + ": " + reason);
      runtime.build(task, list2, i);
    }
    if (runtime.current().log.some((e) => e.extraSessionId === list2.id) || runtime.queue()?.id === list2.id)
      throw Error("This session ID is already used. Resume it instead.");
    const old = runtime.ensure().extra734;
    if (old && old.date === runtime.today() && !old.cancelled && runtime.next(old) >= 0 && !runtime.confirm("Replace the unfinished optional list? Saved records remain."))
      return false;
    runtime.ensure().extra734 = list2;
    try {
      runtime.save();
    } catch (e) {
      runtime.ensure().extra734 = old;
      throw e;
    }
    runtime.refresh();
    return true;
  }

  // src/practice/correction-outcome.mjs
  var statuses = [
    ["resolved", "No longer noticed"],
    ["reduced", "Reduced, still present"],
    ["persists", "Still difficult"],
    ["uncertain", "Not sure"]
  ];
  var known = new Set(CAUSE_DETAILS.map(([id2]) => id2));
  var status = (x) => statuses.some(([id2]) => id2 === x);
  function reviewCauses(t) {
    const target2 = t?.correctionTarget;
    const ids = new Set(mixedDetails(target2).mistakeCauses || []);
    if (known.has(t?.correctionRecipe?.cause)) ids.add(t.correctionRecipe.cause);
    return CAUSE_DETAILS.filter(([id2]) => ids.has(id2));
  }
  function normalizeCorrectionReview(t, raw) {
    const causes2 = reviewCauses(t);
    const causeReviews = {};
    for (const [id2] of causes2)
      if (status(raw?.causeReviews?.[id2])) causeReviews[id2] = raw.causeReviews[id2];
    const newCause = known.has(raw?.newCause) && !causes2.some(([id2]) => id2 === raw.newCause) ? raw.newCause : null;
    return { status: status(raw?.status) ? raw.status : "not-assessed", causeReviews, newCause };
  }
  function correctionReviewMarkup(t, draft) {
    const v = normalizeCorrectionReview(t, draft);
    const opts = (items, selected, empty) => '<option value="">' + empty + "</option>" + items.map(
      ([id2, label]) => '<option value="' + id2 + '"' + (id2 === selected ? " selected" : "") + ">" + label + "</option>"
    ).join("");
    const causes2 = reviewCauses(t);
    return '<details class="coach-details" open><summary>What changed? (optional)</summary><p class="coach-small">Your observation, not a mastery test. Report each difficulty separately; do not estimate mistake counts.</p><label class="coach-label">Overall result<select data-cr-outcome>' + opts(statuses, v.status, "Not assessed") + "</select></label>" + causes2.map(
      ([id2, label]) => '<label class="coach-label">' + label + '<select data-cr-cause-review="' + id2 + '">' + opts(statuses, v.causeReviews[id2], "Not assessed") + "</select></label>"
    ).join("") + '<label class="coach-label">Different issue discovered (optional)<select data-cr-new-cause>' + opts(
      CAUSE_DETAILS.filter(([id2]) => !causes2.some(([c]) => c === id2)),
      v.newCause,
      "None reported"
    ) + '</select></label><p class="coach-small">Persistent or new issues may guide another allocated correction. Improvement needs later comparable practice; rest if tension returns.</p></details>';
  }
  function readCorrectionReview(t, form) {
    if (!form?.querySelector?.("[data-cr-outcome]")) return null;
    return normalizeCorrectionReview(t, {
      status: form.querySelector("[data-cr-outcome]").value,
      causeReviews: Object.fromEntries(
        [...form.querySelectorAll("[data-cr-cause-review]")].map((el) => [
          el.dataset.crCauseReview,
          el.value
        ])
      ),
      newCause: form.querySelector("[data-cr-new-cause]")?.value
    });
  }
  function correctionFollowUp(row) {
    if (row.hand !== "relaxed") return { action: "recover", repeat: false };
    if (row.interrupted || row.assisted || row.optionalPractice)
      return { action: "unverified", repeat: false };
    const v = row.correctionOutcome;
    if (v && v.version !== 1) return { action: "unverified", repeat: false };
    if (!v) {
      const repeat = Array.isArray(row.correctionStageReviews) && ["some difficulty", "very difficult"].includes(
        row.correctionStageReviews.find((x) => x?.stage === 3)?.rating
      );
      return { action: repeat ? "repeat-eligible" : "unverified", repeat };
    }
    const reviews = Object.fromEntries(
      CAUSE_DETAILS.filter(([id2]) => status(v.causeReviews?.[id2])).map(([id2]) => [
        id2,
        v.causeReviews[id2]
      ])
    );
    const remaining = Object.keys(reviews).filter((id2) => reviews[id2] === "persists");
    const targetCauses = Array.isArray(v.targetCauses) ? v.targetCauses.filter((id2) => known.has(id2)) : Object.keys(reviews);
    const fresh = known.has(v.newCause) && !targetCauses.includes(v.newCause) && !Object.hasOwn(reviews, v.newCause) ? v.newCause : null;
    if (fresh) remaining.unshift(fresh);
    if (remaining.length)
      return {
        action: fresh ? "change-recipe" : "repeat-eligible",
        repeat: true,
        cause: remaining.length === 1 ? remaining[0] : "mixed",
        mistakeCauses: remaining,
        ...fresh ? { primaryCause: fresh } : {}
      };
    if (v.status === "persists") return { action: "repeat-eligible", repeat: true, cause: "unknown" };
    if (v.status === "reduced" || Object.values(reviews).includes("reduced"))
      return { action: "reassess-later", repeat: false };
    if (v.status === "uncertain" || Object.values(reviews).includes("uncertain"))
      return { action: "unverified", repeat: false };
    if (v.status === "resolved" || targetCauses.length && targetCauses.every((id2) => reviews[id2] === "resolved"))
      return { action: "move-on", repeat: false };
    return { action: "unverified", repeat: false };
  }
  function correctionOutcome(t, draft, entry, opts) {
    const v = normalizeCorrectionReview(t, draft.correctionReview);
    const result2 = {
      version: 1,
      ...v,
      confidence: "self-report",
      targetCauses: reviewCauses(t).map(([id2]) => id2)
    };
    const follow = correctionFollowUp({
      ...entry,
      correctionOutcome: result2,
      assisted: !!t.u73Assisted,
      optionalPractice: !!(t.v7Extra || opts?.extra)
    });
    return { ...result2, recommendation: follow.action };
  }
  var followUpLabels = {
    recover: "Rest / review hand condition",
    unverified: "Outcome unverified",
    "repeat-eligible": "Remaining difficulty; eligible for allocated follow-up",
    "change-recipe": "Different difficulty; change isolation recipe",
    "reassess-later": "Improved; reassess in comparable practice",
    "move-on": "Reported resolved; move on, verify later"
  };

  // src/practice/weakness-ranking.mjs
  var keys = /* @__PURE__ */ new Set(["A", "G", "D"]);
  var isCount = (n) => Number.isInteger(n) && n >= 0;
  var isTempo = (n) => Number.isFinite(n) && n >= 20 && n <= 300;
  var dateNumber = (day2) => Date.parse(allocationDay(day2) + "T00:00:00Z");
  var dayMs = 864e5;
  var causes = /* @__PURE__ */ new Set([
    "fretting",
    "wrong",
    "timing",
    "mixed",
    "pressure",
    "buzzing",
    "muting",
    "picking",
    "strumming"
  ]);
  function pairSkill(key, pair2) {
    const loop = KEYS.find((k) => k.id === key)?.loop;
    if (!keys.has(key) || !loop?.some((c, i) => c + "\u2192" + loop[(i + 1) % loop.length] === pair2))
      return null;
    return { id: "pair|" + key + "|" + pair2, kind: "pair", key, pair: pair2, label: key + " " + pair2 };
  }
  function engineSkill(key, engine) {
    const e = ENGINES.find((x) => x.n === engine);
    return keys.has(key) && e ? {
      id: "engine|" + key + "|" + engine,
      kind: "engine",
      key,
      engine,
      label: key + " \xB7 " + e.name
    } : null;
  }
  function techniqueSkill(id2) {
    if (id2 === "barre") return { id: "barre|fullF", kind: "barre", label: "Full F" };
    const n = Number(id2);
    if (!/^\d+$/.test(String(id2)) || !Number.isInteger(n) || !WARMUPS[n]) return null;
    return { id: "technique|" + n, kind: "technique", techId: String(n), label: WARMUPS[n].name };
  }
  function skillForTask(t) {
    if (t?.type === "pair" || t?.type === "corrective") return pairSkill(t.key, t.pair);
    if (t?.type === "engine") return engineSkill(t.key, t.engine);
    if (t?.type === "warmup") return techniqueSkill(t.drill);
    return null;
  }
  function skillForRow(r) {
    if (r?.type === "corrective" && typeof r.correctionSkillId === "string") {
      const parts = r.correctionSkillId.split("|");
      const [kind, key, value] = parts;
      const skill = kind === "pair" ? pairSkill(key, value) : kind === "engine" ? engineSkill(key, Number(value)) : kind === "barre" && key === "fullF" ? techniqueSkill("barre") : kind === "technique" ? techniqueSkill(key) : null;
      if (skill?.id === r.correctionSkillId) return skill;
    }
    if (r?.type === "pair" || r?.type === "corrective") {
      const m = /^([AGD]) (.+)$/.exec(r.pairName || "") || /^(?:Key of |Corrective · Key )([AGD]) · (.+)$/.exec(r.head || "");
      return m ? pairSkill(m[1], m[2]) : null;
    }
    if (r?.type === "engine") {
      const m = /^Key of ([AGD]) · Eng ([1-8]) (.+)$/.exec(r.head || "");
      const skill = m && engineSkill(m[1], Number(m[2]));
      return skill && m[3] === ENGINES[skill.engine - 1].name ? skill : null;
    }
    if (r?.type === "warmup") {
      if (r.barreShape === "133211") return techniqueSkill("barre");
      if (String(r.techId) === "barre") return null;
      return techniqueSkill(r.techId);
    }
    return null;
  }
  function observed(row, skill) {
    if (row.coachCompleted !== true || !row.coachTaskId || row.interrupted || row.lost || row.assisted || row.optionalPractice || row.coachPurpose === "extra" || row.grade === "pending" || row.grade === "interrupted" || row.grade === "unknown" || ["silent", "quiet", "reflection", "solfege"].includes(row.trainingIntent) || !["relaxed", "tense"].includes(row.hand) || !Number.isFinite(row.ts) || !Number.isFinite(row.secs) || row.secs <= 0)
      return null;
    if (row.type === "corrective") return null;
    const purpose = skill.kind === "technique" ? row.techPurpose : row.coachPurpose;
    let count = row.mistakes, limit = row.secs < 180 ? 2 : 3, context;
    if (skill.kind === "barre") {
      if (row.testedStrings !== 6 || !isCount(row.clearStrings) || row.clearStrings > 6 || !Array.isArray(row.stringClarity) || row.stringClarity.length !== 6 || !row.stringClarity.every((s) => ["clear", "unclear"].includes(s)) || row.stringClarity.filter((s) => s === "clear").length !== row.clearStrings)
        return null;
      count = 6 - row.clearStrings;
      limit = 0;
      context = ["fullF", row.secs, purpose];
    } else {
      if (!isCount(count) || !isTempo(row.bpmVal)) return null;
      if (skill.kind === "pair") {
        if (row.level !== 2 || row.secs < 120 || !["maintenance", "consolidate", "retention", "reinforcement"].includes(purpose) || /L2 rhythm unconfirmed/.test(row.decision || ""))
          return null;
        context = [row.level, row.bpmVal, row.secs, purpose];
      } else if (skill.kind === "technique") {
        if (!Number.isInteger(row.techStage) || !Number.isInteger(row.techPattern) || !["development", "maintenance-test", "retention"].includes(purpose))
          return null;
        limit = skill.techId === "8" ? 0 : 2;
        context = [row.techStage, row.techPattern, row.bpmVal, row.secs, purpose];
      } else {
        if (row.secs < 120 || !row.meter || !row.rhythmPattern) return null;
        context = [
          row.meter,
          row.rhythmPattern,
          row.beatsPerChord ?? null,
          row.bpmVal,
          row.secs,
          purpose
        ];
      }
    }
    return {
      row,
      count,
      limit,
      context: JSON.stringify(context),
      purpose,
      excess: Math.max(0, count - limit)
    };
  }
  function practiceObservation(row) {
    const skill = skillForRow(row);
    return skill ? observed(row, skill) : null;
  }
  function validPairObservation(row, key, pair2) {
    const skill = pairSkill(key, pair2);
    return !!(skill && skillForRow(row)?.id === skill.id && observed(row, skill));
  }
  var newest = (a, b) => b.ts - a.ts || String(a?.coachSessionId || "").localeCompare(String(b?.coachSessionId || ""));
  function laterCorrection(rows, today, obs) {
    return rows.filter(
      (r) => r.type === "corrective" && r.coachCompleted === true && allocationDay(r.dayKey) === today && Number.isFinite(r.ts) && r.ts >= obs.row.ts
    ).sort(newest)[0];
  }
  function rankWeaknesses({ rows, day: day2, planId, skills, protection = () => null }) {
    const today = allocationDay(day2), n = dateNumber(today);
    if (!Number.isFinite(n)) return [];
    const allowed = new Map(skills.filter(Boolean).map((s) => [s.id, s]));
    const bySkill = /* @__PURE__ */ new Map();
    const seen = /* @__PURE__ */ new Set();
    const earliest = new Date(n - 7 * dayMs).toISOString().slice(0, 10);
    const recent = rows.filter((r) => {
      const d = allocationDay(r?.dayKey);
      return typeof d === "string" && d >= earliest && d <= today;
    }).sort(newest);
    for (const r of recent) {
      if (allocationDay(r.dayKey) === today && r.coachPlanId && r.coachPlanId !== planId) continue;
      const s = skillForRow(r);
      if (!s || !allowed.has(s.id)) continue;
      if (r.coachSessionId && seen.has(r.coachSessionId)) continue;
      if (r.coachSessionId) seen.add(r.coachSessionId);
      if (!bySkill.has(s.id)) bySkill.set(s.id, []);
      bySkill.get(s.id).push(r);
    }
    const out = [];
    for (const [id2, group2] of bySkill) {
      const skill = allowed.get(id2);
      const blocked = protection(skill);
      if (blocked) continue;
      const observations = group2.map((r) => observed(r, skill)).filter(Boolean);
      const current = observations.filter((o) => allocationDay(o.row.dayKey) === today);
      if (!current.length) continue;
      const contexts = /* @__PURE__ */ new Map();
      for (const o of current) if (!contexts.has(o.context)) contexts.set(o.context, o);
      const candidates = [];
      for (const o of contexts.values()) {
        if (o.excess === 0 && o.row.hand !== "tense") continue;
        const correction = laterCorrection(group2, today, o);
        const follow = correction ? correctionFollowUp(correction) : null;
        if (follow && !follow.repeat) continue;
        const history = /* @__PURE__ */ new Map();
        for (const prior of observations) {
          const d = allocationDay(prior.row.dayKey);
          if (d !== today && prior.context === o.context && !history.has(d)) history.set(d, prior);
        }
        const recurring = [...history.values()].filter(
          (v) => v.excess > 0 && v.row.hand === "relaxed"
        ).length;
        const maintenance2 = ["maintenance", "maintenance-test"].includes(o.purpose);
        const tension = o.row.hand === "tense" || current[0].row.hand === "tense";
        const band = tension ? 0 : o.excess >= 3 || maintenance2 && recurring > 0 ? 3 : 2;
        const cause = skill.kind === "barre" ? "clarity" : causes.has(o.row.mistakeCause) ? o.row.mistakeCause : "unknown";
        const bpm = o.row.bpmVal;
        const tempoStatus = !isTempo(bpm) ? "not-applicable" : isTempo(skill.stable) && bpm === skill.stable ? "established" : isTempo(skill.stable) && bpm > skill.stable ? "above-stable" : isTempo(skill.working) && bpm === skill.working ? "working" : "unverified-tempo";
        const reason = tension ? "Hand tension reported; use rest or hands-free diagnosis" : o.count + " errors / " + o.limit + " allowed" + (maintenance2 ? " \xB7 maintenance" : "") + (tempoStatus === "above-stable" ? " \xB7 above retained tempo" : "") + (recurring ? " \xB7 comparable difficulty on " + recurring + " previous day(s)" : "") + (correction ? " \xB7 follow-up still difficult" : "");
        candidates.push({
          ...skill,
          band,
          reason,
          cause: follow?.cause || cause,
          ...follow?.cause ? mixedDetails(follow) : cause === "mixed" ? mixedDetails(o.row) : {},
          ...follow ? {
            followUp: {
              sessionId: correction.coachSessionId || null,
              ts: correction.ts,
              action: follow.action
            }
          } : {},
          maintenance: maintenance2,
          recurring,
          evidence: {
            sessionId: o.row.coachSessionId || null,
            ts: o.row.ts,
            day: today,
            seconds: o.row.secs,
            bpm: o.row.bpmVal ?? null,
            count: o.count,
            limit: o.limit,
            purpose: o.purpose,
            tempoStatus,
            context: o.context,
            confidence: recurring ? "repeated-self-report" : "single-day-self-report"
          },
          tension,
          repeat: !!correction,
          excess: o.excess
        });
      }
      candidates.sort(compare);
      if (candidates.length) out.push(candidates[0]);
    }
    return out.sort(compare);
  }
  function compare(a, b) {
    return b.band - a.band || Number(a.repeat) - Number(b.repeat) || Number(b.maintenance) - Number(a.maintenance) || b.recurring - a.recurring || b.excess - a.excess || b.evidence.ts - a.evidence.ts || a.id.localeCompare(b.id);
  }
  function dailyWeaknesses(host, mode, protection) {
    const day2 = allocationDay(host.today()), coach = host.coach(), plan = planForDay(coach, day2);
    const rows = host.log();
    const roster = plan?.days?.[day2]?.[mode];
    const skills = plan ? Array.isArray(roster) ? roster.map(skillForTask) : [] : rows.filter(
      (r) => allocationDay(r.dayKey) === day2 && r.coachCompleted === true && r.coachTaskId
    ).map(skillForRow);
    const profiles = skills.filter(Boolean).map((s) => {
      const p = s.kind === "pair" ? coach?.pairs?.[s.key + "|" + s.pair] : s.kind === "technique" ? coach?.tech?.[s.techId] : null;
      return { ...s, stable: p?.stable, working: p?.working };
    });
    return rankWeaknesses({
      rows,
      day: day2,
      planId: plan?.id || "fallback",
      skills: profiles,
      protection
    });
  }

  // src/practice/skill-lifecycle.mjs
  var DAY = 864e5;
  var validDay = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d + "T00:00:00Z")) && (/* @__PURE__ */ new Date(d + "T00:00:00Z")).toISOString().slice(0, 10) === d;
  var uniqueDays = (dates) => [...new Set((Array.isArray(dates) ? dates : []).map(allocationDay).filter(validDay))].sort();
  function pairRetirementEligible(c) {
    return Number.isFinite(c?.stable) && c.stable === c.working && c.stableStatus === "verified" && !c.pending && !c.retentionDue && !c.maintenanceFailDays?.length && Array.isArray(c.retentionHistory) && c.retentionHistory.some((r) => r.passed === true && r.bpm === c.stable);
  }
  function maintenanceReviewFailed(w, day2) {
    w.maintenanceFailDays = uniqueDays([
      ...Array.isArray(w.maintenanceFailDays) ? w.maintenanceFailDays : [],
      day2
    ]);
    w.maintenanceCheckedDay = day2;
    return w.maintenanceFailDays.length >= 2 ? "Repeated maintenance difficulty \u2014 coach redevelopment review" : "Maintenance difficulty \u2014 keep retained history; next eligible coach review";
  }
  function maintenanceReviewPassed(w) {
    if (Object.hasOwn(w, "maintenanceFailDays")) w.maintenanceFailDays = [];
    if (Object.hasOwn(w, "maintenanceCheckedDay")) w.maintenanceCheckedDay = null;
  }
  function periodicReviewAttempted(rows, t, day2) {
    if (!validDay(t.reviewOn)) return false;
    return (rows || []).some((r) => {
      const d = allocationDay(r.dayKey);
      return r.coachCompleted === true && !r.optionalPractice && !r.assisted && typeof r.coachTaskKey === "string" && r.coachTaskKey.split("|").includes("review:" + t.reviewOn) && validDay(d) && d >= t.reviewOn && d <= day2 && (t.type === "pair" ? r.type === "pair" && r.pairName === t.key + " " + t.pair && r.coachPurpose === "maintenance" : r.type === "warmup" && (t.drill === "barre" ? r.barreShape === "133211" : String(r.techId) === String(t.drill)));
    });
  }
  function maintenanceCheckedToday(w, day2) {
    return validDay(allocationDay(day2)) && allocationDay(w?.maintenanceCheckedDay) === allocationDay(day2);
  }
  function redevelopmentAllowed(w, day2, now) {
    return w?.status === "maintenance" && !techniqueRetainedToday(w, day2) && !maintenanceCheckedToday(w, day2) && Number.isFinite(w.lastAt) && w.lastAt > 0 && Number.isFinite(now) && now - w.lastAt >= DAY;
  }
  function beginRedevelopment(w) {
    w.status = "development";
    w.days = [];
    w.due = null;
    w.failDays = [];
    maintenanceReviewPassed(w);
  }
  function evidence(rows, skill, profile, today, now, flags) {
    const contexts = /* @__PURE__ */ new Map();
    for (const r of rows) {
      const d = allocationDay(r.dayKey);
      if (!validDay(d) || d > today || !Number.isFinite(r.ts) || r.ts > now || Math.abs(Date.parse(d + "T00:00:00Z") - r.ts) >= 2 * DAY || !r.coachSessionId || r.ui737?.interruptions || r.ui737?.pausedMs)
        continue;
      const o = practiceObservation(r);
      if (!o) continue;
      if (skill.kind === "pair") {
        if (o.purpose !== "maintenance" || r.l2Confirmed !== true || r.bpmVal !== profile.working || !/^Maintenance (?:clean|needs review)/.test(r.decision || ""))
          continue;
      } else if (skill.kind === "technique") {
        if (o.purpose !== "maintenance-test" || r.bpmVal !== profile.working || r.techStage !== profile.stage || r.techPattern !== profile.pattern || !(r.retentionRestMs >= DAY || r.retentionPassed === true))
          continue;
      } else if (skill.kind === "barre") {
        if (r.maintenanceReview !== true || r.freshFormations !== true || r.secs !== 120 || !(r.retentionRestMs >= DAY || r.retentionPassed === true))
          continue;
      }
      if (!["clean", "mostly", "correction", "unstable", "done"].includes(r.grade) || skill.kind !== "barre" && r.grade === "done")
        continue;
      if (!contexts.has(o.context)) contexts.set(o.context, /* @__PURE__ */ new Map());
      const dates = contexts.get(o.context);
      const failure2 = o.count > o.limit || r.hand !== "relaxed";
      const previous = dates.get(d);
      dates.set(d, {
        day: d,
        failure: failure2 || !!previous?.failure,
        bpm: r.bpmVal,
        seconds: r.secs,
        count: failure2 ? o.count : previous?.failure ? previous.count : o.count
      });
    }
    const candidates = [];
    for (const dates of contexts.values()) {
      const recent = [...dates.values()].sort((a, b) => b.day.localeCompare(a.day));
      const run = recent.slice(
        0,
        recent.findIndex((r) => !r.failure) < 0 ? recent.length : recent.findIndex((r) => !r.failure)
      ).filter((r) => flags.includes(r.day));
      if (run.length >= 2) candidates.push(run);
    }
    return candidates.sort((a, b) => b[0].day.localeCompare(a[0].day))[0] || [];
  }
  function reviewDates(plan, today) {
    const out = /* @__PURE__ */ new Map();
    for (const [day2, modes2] of Object.entries(plan?.days || {})) {
      if (day2 < today) continue;
      for (const mode of ["normal", "short"]) {
        for (const t of modes2?.[mode] || []) {
          if (!validDay(t.reviewOn)) continue;
          const id2 = t.type === "pair" ? "pair|" + t.key + "|" + t.pair : t.drill === "barre" ? "barre|fullF" : "technique|" + t.drill;
          if (!out.has(id2) || t.reviewOn < out.get(id2)) out.set(id2, t.reviewOn);
        }
      }
    }
    return out;
  }
  function skillLifecycle(state, today, now = Date.now()) {
    const coach = state?.coach;
    if (!coach || !validDay(today)) return [];
    const groups = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map();
    for (const r of state.log || []) {
      if (!r?.coachSessionId) continue;
      counts.set(r.coachSessionId, (counts.get(r.coachSessionId) || 0) + 1);
    }
    for (const r of state.log || []) {
      if (!r || counts.get(r.coachSessionId) !== 1) continue;
      const s = skillForRow(r);
      if (!s) continue;
      if (!groups.has(s.id)) groups.set(s.id, []);
      groups.get(s.id).push(r);
    }
    const dates = reviewDates(coach.plan, today), out = [];
    function add(skill, w) {
      const rows = groups.get(skill.id) || [];
      const failures = evidence(rows, skill, w, today, now, uniqueDays(w.maintenanceFailDays));
      const isPair = skill.kind === "pair";
      const current = isPair ? w.working : skill.kind === "barre" ? null : w.working;
      const stable = skill.kind === "barre" ? null : w.stable ?? null;
      const due = dates.get(skill.id) || (!isPair && validDay(w.due) ? w.due : null);
      const protectedNow = isPair ? pairProtection(w, today) : techniqueRetainedToday(w, today) ? "verified" : null;
      const maintained = isPair ? pairRetirementEligible(w) : w.status === "maintenance";
      let stage = "acquisition", reason = "No verified current qualifying cycle.";
      const lastFailure = failures[0]?.day;
      const developmentStarted = lastFailure && rows.some((r) => {
        const o = practiceObservation(r);
        return o && ["consolidate", "development"].includes(o.purpose) && allocationDay(r.dayKey) > lastFailure && r.ts <= now && !r.ui737?.interruptions && !r.ui737?.pausedMs && (isPair ? r.bpmVal === current && r.l2Confirmed === true : true);
      });
      if (protectedNow === "pending" || protectedNow === "verified") {
        stage = "retention";
        reason = protectedNow === "pending" ? "Protect the next independent qualifying test." : "Retained today; no more targeted rehearsal today.";
      } else if (developmentStarted) {
        stage = "consolidation";
        reason = "Coach-assigned redevelopment underway. Earlier maintenance difficulty and retained history remain visible.";
      } else if (failures.length >= 2) {
        stage = isPair && stable == null ? "redevelopment recommended" : "revalidation recommended";
        reason = "Repeated comparable maintenance difficulty on " + failures.length + " independent dates. Coach: replace repetitive maintenance with targeted correction and development/revalidation; no automatic tempo or history change.";
      } else if (!isPair && !maintained && w.days?.length >= (skill.techId === "8" ? 2 : 3)) {
        stage = "retention";
        reason = "Protect the next independent qualifying test.";
      } else if (maintained && uniqueDays(w.maintenanceFailDays).length) {
        stage = "maintenance";
        reason = "Maintenance difficulty recorded; wait for an eligible coach review. Evidence is not sufficient to infer repeated comparable failure.";
      } else if (maintained) {
        stage = due && due > today ? "retired until review" : "maintenance";
        reason = due ? "Periodic coach review " + due + "; no daily targeted drill needed before the date." : "Current target retained; coach may schedule periodic checks instead of daily drills.";
      } else if (isPair && w.stableStatus === "revalidate") {
        stage = "revalidation recommended";
        reason = "Historical stable result is flagged for review; preserve its history.";
      } else if (w.pending || w.blockedDay === today || w.failDays?.length || rows.filter(
        (r) => r.coachCompleted === true && !r.interrupted && !r.assisted && !r.optionalPractice && r.ts <= now
      ).reduce((latest, r) => !latest || r.ts > latest.ts ? r : latest, null)?.type === "corrective") {
        stage = "correction";
        reason = "Diagnose the recorded difficulty before more qualifying practice.";
      } else if (w.days?.length || stable != null || rows.some((r) => practiceObservation(r))) {
        stage = "consolidation";
        reason = "Develop repeatable relaxed control at the current target.";
      }
      if (!rows.length && !w.days?.length && stable == null && !maintained && !due && !failures.length)
        return;
      if (due && !maintained && stage !== "retention")
        reason += " A coach review date alone does not establish retention or retirement eligibility.";
      out.push({ ...skill, stage, reason, current, stable, due, failures });
    }
    for (const [key, w] of Object.entries(coach.pairs || {})) {
      if (w && /^[A-G]\|[^|]+$/.test(key)) {
        const [k, pair2] = key.split("|");
        add({ id: "pair|" + key, kind: "pair", label: k + " \xB7 " + pair2 }, w);
      }
    }
    for (const [id2, w] of Object.entries(coach.tech || {})) {
      if (w && /^\d+$/.test(id2) && WARMUPS[Number(id2)])
        add(
          { id: "technique|" + id2, kind: "technique", techId: id2, label: WARMUPS[Number(id2)].name },
          w
        );
    }
    if (coach.fullF) add({ id: "barre|fullF", kind: "barre", label: "Full F" }, coach.fullF);
    return out;
  }

  // src/practice/guided-lifecycle.mjs
  function createGuidedLifecycle(host) {
    function newAttempt(task, prefix, shortId = false) {
      return {
        id: prefix + host.now() + "-" + (shortId ? host.random().toString(36).slice(2, 10) : host.random().toString(36).slice(2)),
        task,
        day: host.today(),
        remainingMs: task.seconds * 1e3,
        status: "paused",
        draft: null,
        createdAt: host.now(),
        started: false
      };
    }
    function prepareTempo(task) {
      host.setSig(task.sig || "4/4");
      host.setBpm(task.bpm);
    }
    function protectedAttempt(t, existing) {
      const day2 = host.today();
      if (t.key && t.pair && ["pair", "corrective", "sprint", "rhythm-transition"].includes(t.type)) {
        const c = host.pair(t.key, t.pair);
        if (!c) return true;
        const protection = pairProtection(c, day2);
        if (protection === "verified" || t.purpose === "retention" && c.retentionDue === false)
          return true;
        if (protection === "pending") {
          if (t.type !== "pair" || t.purpose !== "retention" || c.pending || c.blockedDay === day2)
            return true;
          if (existing && t.testStartedAt)
            return !(t.priorTargetedAt > 0 && t.testStartedAt - t.priorTargetedAt >= 864e5);
          return !host.ready(c, host.now());
        }
      }
      const target2 = t.correctionTarget;
      const coach = host.state()?.coach;
      if (t.type === "corrective" && target2?.kind === "technique")
        return !!techniqueProtection(
          coach?.tech?.[target2.techId],
          day2,
          target2.techId === "8" ? 2 : 3
        );
      if (t.type === "corrective" && target2?.kind === "barre")
        return !!techniqueProtection(coach?.fullF, day2, 3);
      if (t.type === "warmup") {
        const w = t.v7Kind === "fullF" ? coach?.fullF : coach?.tech?.[t.techId];
        if (techniqueRetainedToday(w, day2)) return true;
        if (maintenanceCheckedToday(w, day2)) return true;
        if (t.lifecycleAction === "redevelop" && w?.status === "maintenance") {
          return !redevelopmentAllowed(
            w,
            day2,
            existing && t.testStartedAt ? t.testStartedAt : host.now()
          );
        }
        const retention = t.techPurpose === "retention" || t.techPurpose === "maintenance-test" || t.fPurpose === "retention";
        if (!retention) return !!techniqueProtection(w, day2, t.techId === "8" ? 2 : 3);
        if (w && !(existing && t.testStartedAt))
          return !(w.lastAt > 0 && host.now() - w.lastAt >= 864e5);
      }
      return false;
    }
    function begin() {
      host.prepare();
      let a = host.active();
      const pending = host.pending();
      if (pending && pending !== "coach") {
        host.remind(pending);
        return;
      }
      if (host.running() && host.running() !== "coach") {
        host.notify("One timer at a time", "Pause your other timer first.");
        return;
      }
      if (a && a.status === "finished") {
        host.renderToday();
        return;
      }
      if (a && a.day !== host.today()) {
        host.notify(
          "New practice day",
          "Discard the unfinished previous-day attempt before starting."
        );
        return;
      }
      if (!a) {
        const t = host.current();
        if (!t) return;
        if (host.mode() === "rest" && t.type !== "ear" && t.type !== "theory") return;
        if (t.type === "pair" && t.purpose === "retention" && !host.ready(host.pair(t.key, t.pair), host.now())) {
          host.renderToday();
          return;
        }
        if (protectedAttempt(t, false)) {
          host.notify("Retention protected", "Choose an eligible hands-free activity instead.");
          return;
        }
        a = newAttempt(t, "crs-", true);
        host.setActive(a);
      }
      if (a.status === "running" || a.status === "countin") {
        host.pause();
        return;
      }
      if (host.mode() === "rest" && !["ear", "theory"].includes(a.task.type) || protectedAttempt(a.task, true)) {
        host.notify(
          "Protected / unavailable",
          "Do not resume targeted practice. Discard the unfinished attempt or use recovery mode."
        );
        return;
      }
      if (!a.started) a.started = true;
      if (!a.task.noMetro) prepareTempo(a.task);
      host.stopMetro();
      host.resetManualBpm();
      host.ensureAudio();
      host.start(a);
    }
    function focusButton(b) {
      if (b.hasAttribute("data-v61-open")) {
        host.setFocus(true);
        const t = host.current();
        if (t && !t.noMetro && !host.metroOn()) prepareTempo(t);
        host.renderToday();
        host.scroll();
      }
      if (b.hasAttribute("data-v61-home") && !host.active()) {
        host.setFocus(false);
        host.renderToday();
        host.scroll();
      }
    }
    function afterSave(save) {
      return function() {
        const before = host.active();
        save();
        if (before && !host.active()) {
          const next = host.current();
          if (next && !next.noMetro) prepareTempo(next);
          host.scroll();
        }
      };
    }
    function returnOnExit(fn) {
      return function(...args) {
        const a = host.active();
        const origin = a?.task.v7Extra ? a.task.u73Origin || "songs" : null;
        const result2 = fn(...args);
        if (a && !host.active()) {
          host.resetFocusDetails();
          if (origin && host.mode() !== "rest") {
            host.setView(origin);
            host.setFocus(false);
            host.show();
            host.library();
            host.scroll();
          }
        }
        return result2;
      };
    }
    function backFromPreparation() {
      const a = host.active();
      if (a && !a.started) {
        host.setActive(null);
        host.clearTimer();
        host.persist();
        host.lock();
        host.setView("skills");
        host.setFocus(false);
        host.renderAll();
        host.show();
      }
    }
    function discard(restart = false) {
      const a = host.active();
      if (!a) return;
      if (!host.confirm(
        (restart ? "Restart this attempt?" : "Discard and exit?") + " Unlogged work will not count as complete. Completed records and streak remain intact. Targeted rehearsal and qualification attempt limits still apply."
      ))
        return;
      const snap = host.copy(host.state());
      const origin = a.task.v7Extra ? a.task.u73Origin || "songs" : "today";
      try {
        host.stopInterval();
        host.stopMetro();
        host.pauseMedia();
        a.task.interrupted = true;
        host.touch(a);
        const c = host.ensureCoach();
        if (a.task.correctionRecipe && a.task.testStartedAt)
          noteCorrectionRehearsal(
            c,
            a.task,
            a.day === host.today() ? host.now() : a.task.testStartedAt + Math.max(0, a.task.seconds * 1e3 - a.remainingMs)
          );
        c.abandonedAttempts732 = c.abandonedAttempts732 || [];
        if (!c.abandonedAttempts732.some((x) => x.id === a.id)) {
          c.abandonedAttempts732.push({
            ...host.copy(a),
            discardedAt: host.now(),
            reason: restart ? "restart" : "discard"
          });
        }
        host.setActive(null);
        host.clearTimer();
        host.clearDraft();
        host.safeSave();
      } catch (e) {
        host.replaceState(snap);
        const old = host.active();
        if (old) {
          old.status = old.status === "finished" ? "finished" : "paused";
          old.task.interrupted = true;
        }
        host.flags(old);
        host.renderToday();
        return host.notify("Not discarded", "Storage error. Export emergency backup first.");
      }
      host.resetFocusDetails();
      host.setView(origin);
      host.setFocus(false);
      host.lock();
      host.releaseWake();
      host.renderAll();
      host.show();
      if (restart && a.day === host.today() && origin === "today") {
        host.setFocus(true);
        host.renderToday();
      } else if (restart && a.day === host.today() && origin !== "today" && host.free()) {
        const t = host.copy(a.task);
        for (const k of [
          "interrupted",
          "testStartedAt",
          "priorTargetedAt",
          "u73Assisted",
          "fPriorAt"
        ])
          delete t[k];
        const old = host.copy(host.state());
        try {
          const next = newAttempt(t, "restart-");
          const { id: id2, task, day: day2, remainingMs, status: status2, createdAt, started, draft } = next;
          host.setActive({ id: id2, task, day: day2, remainingMs, status: status2, createdAt, started, draft });
          host.safeSave();
          host.setView("today");
          host.setFocus(true);
          host.flags(host.active());
          host.lock();
          host.renderToday();
        } catch (e) {
          host.replaceState(old);
          host.clearTimer();
          host.lock();
          host.renderAll();
          host.notify("Restart not saved", "Choose the exercise again after exporting your backup.");
        }
      }
      host.scroll();
    }
    return { begin, focusButton, afterSave, returnOnExit, backFromPreparation, discard };
  }

  // src/practice/timer.mjs
  var INACTIVE_MS = 3500;
  var CHECKPOINT_MS = 5e3;
  function tracksPair(task) {
    return task.pair && task.key && ["pair", "corrective", "rhythm-transition"].includes(task.type);
  }
  function createPracticeTimer(host) {
    function flags(a) {
      const set = hasQuestionSet(a?.task) && validQuestionSet(a.task) && a.l72;
      const left = set ? Math.ceil(
        (a.l72.left + a.task.module735.questionSet.items.slice(a.l72.index + 1).reduce((n, q) => n + (q.seconds + q.intro) * 1e3, 0)) / 1e3
      ) : a ? Math.ceil(a.remainingMs / 1e3) : 0;
      const observed2 = set ? Math.floor(a.l72.actualMs / 1e3) : 0;
      return {
        total: set ? observed2 + left : a ? a.task.seconds : 0,
        left,
        run: !!a && (a.status === "running" || a.status === "countin"),
        completed: !!a && a.status === "finished",
        elapsed: set ? observed2 : a ? Math.max(0, a.task.seconds - left) : 0,
        noMetro: !a || !!a.task.noMetro,
        iv: null
      };
    }
    function start(a) {
      const t = a.task;
      a.status = "countin";
      host.beats = t.noMetro ? 3 : t.sig === "6/8" ? 6 : t.sig === "3/4" ? 3 : 4;
      a.countIntervalMs = t.noMetro ? 1e3 : 6e4 / t.bpm;
      host.tickAt = host.now();
      host.sync(a);
      host.persist();
      host.lock();
      host.wake();
      host.render();
      if (!t.u733Replacement) host.click(true);
      host.display();
      host.schedule();
    }
    function beginPlaying(a) {
      a.status = "running";
      host.tickAt = host.now();
      const t = a.task;
      if (!t.testStartedAt) {
        t.testStartedAt = host.wallTime();
        if (tracksPair(t)) {
          const pair2 = host.pair(t.key, t.pair);
          t.priorTargetedAt = pair2.lastTargetedAt || 0;
          pair2.lastTargetedAt = host.wallTime();
        }
      }
      if (!t.noMetro) host.startMetro();
      host.sync(a);
      host.persist();
      host.render();
    }
    function tick() {
      const a = host.active();
      if (!a || a.status !== "countin" && a.status !== "running") {
        host.unschedule();
        return;
      }
      if (a.day !== host.today()) {
        host.requestPause("Midnight passed. Unfinished work is not a completed session.");
        return;
      }
      const now = host.now();
      const gap = now - host.tickAt;
      if (!Number.isFinite(gap) || gap < 0 || gap > INACTIVE_MS) {
        host.requestPause("App was inactive; timer paused.");
        return;
      }
      if (a.status === "countin") {
        if (gap >= a.countIntervalMs) {
          host.tickAt = now;
          host.beats--;
          if (host.beats <= 0) beginPlaying(a);
          else if (!a.task.u733Replacement) host.click(false);
          host.display();
        }
        return;
      }
      host.tickAt = now;
      a.remainingMs = Math.max(0, a.remainingMs - gap);
      host.updateLeft(Math.ceil(a.remainingMs / 1e3));
      host.display();
      if (a.remainingMs <= 0) {
        host.requestFinish();
        return;
      }
      if (host.wallTime() - host.persistAt >= CHECKPOINT_MS) host.persist();
    }
    function interrupt(t) {
      if (["pair", "engine", "corrective", "rhythm-transition"].includes(t.type))
        t.interrupted = true;
      if (tracksPair(t)) {
        const pair2 = host.pair(t.key, t.pair);
        pair2.lastTargetedAt = Math.max(pair2.lastTargetedAt || 0, host.wallTime());
      }
    }
    function saveStopped(a) {
      host.sync(a);
      host.persist();
      host.lock();
      host.release();
    }
    function pause(why) {
      const a = host.active();
      if (!a || a.status === "finished") return false;
      host.unschedule();
      host.stopMetro();
      if (a.status === "running") interrupt(a.task);
      a.status = "paused";
      saveStopped(a);
      host.render();
      if (why) host.notify("Timer paused", why);
      return true;
    }
    function finish() {
      const a = host.active();
      if (!a || a.status !== "running") return;
      host.unschedule();
      host.stopMetro();
      if (a.task.type === "rhythm-transition" && tracksPair(a.task)) {
        const pair2 = host.pair(a.task.key, a.task.pair);
        pair2.lastTargetedAt = Math.max(pair2.lastTargetedAt || 0, host.wallTime());
      }
      a.status = "finished";
      a.remainingMs = 0;
      a.finishedAt = host.wallTime();
      saveStopped(a);
      host.signalFinish();
      host.render();
    }
    function restore() {
      const a = host.active();
      if (!a) return;
      if (!a.task || !a.id || !Number.isFinite(a.remainingMs) || !["running", "countin", "paused", "finished"].includes(a.status) || !host.validDate(a.day) || host.logged(a.id)) {
        host.clearActive();
        host.save();
        return;
      }
      if (a.status === "running") interrupt(a.task);
      if (a.status === "running" || a.status === "countin") a.status = "paused";
      host.sync(a);
      host.setDraft(a.draft || null);
      host.save();
    }
    return { flags, start, tick, pause, finish, restore };
  }

  // src/practice/progression.mjs
  function grade(n, hand, lost, seconds2, kind) {
    const max = seconds2 < 180 && kind !== "warmup" ? 2 : 3;
    const reject = (code2, label2) => ({ code: code2, label: label2, qualifies: false, legacy: "half", max });
    if (hand === "pain") return reject("pain", "Stop for pain");
    if (lost) return reject("unknown", "Count unknown");
    if (!Number.isInteger(n) || n < 0 || !["relaxed", "tense"].includes(hand))
      return reject("pending", "Enter result");
    const code = n === 0 ? "clean" : n <= max ? "mostly" : n <= 6 ? "correction" : "unstable";
    const label = {
      clean: "Clean",
      mostly: "Mostly clean",
      correction: "Needs correction",
      unstable: "Unstable"
    }[code];
    const qualifies = n <= max && hand === "relaxed";
    return { code, label, qualifies, legacy: qualifies ? "clean" : n > 6 ? "sloppy" : "half", max };
  }
  function updateEngine(engine, bpm, seconds2, qualifies, threshold) {
    if (seconds2 >= 120 && qualifies) {
      engine.curStreak = engine.curBpm === bpm ? Math.min(threshold, engine.curStreak + 1) : 1;
      engine.curBpm = bpm;
      if (engine.curStreak >= threshold && bpm > engine.bestPassed) {
        engine.bestPassed = bpm;
        return "cleared @ " + bpm;
      }
    } else if (!qualifies) {
      engine.curStreak = 0;
      engine.curBpm = bpm;
    }
  }
  function daily(c, day2) {
    if (!c.daily[day2])
      c.daily[day2] = {
        attempts: [],
        maintenance: [],
        retention: null,
        qualified: false,
        corrected: false
      };
    return c.daily[day2];
  }
  function failure(c, day2) {
    if (!c.failDays.includes(day2)) c.failDays.push(day2);
    if (c.failDays.length < 2 || c.pending) return;
    let next = Math.max(30, c.working - 2);
    if (c.stable != null && c.working > c.stable && c.stableStatus === "verified")
      next = Math.max(next, c.stable);
    if (c.stable != null && c.working <= c.stable) c.stableStatus = "revalidate";
    if (next < c.working) {
      c.pending = {
        bpm: next,
        after: day2,
        reason: "Corrective reset after difficulty on two practice days"
      };
      c.lastDecision = "Next practice day: " + next + " BPM; diagnose before retesting";
    } else c.lastDecision = "At minimum tempo \u2014 technical review needed";
    c.blockedDay = day2;
  }
  function maintenance(c, dr, t, g, n, hand, day2) {
    if (!Number.isInteger(n) || n < 0 || !["relaxed", "tense"].includes(hand) || ["unknown", "pending", "interrupted", "pain"].includes(g.code) || t.v7Extra || t.u73Assisted || t.seconds < 120)
      return "Maintenance observation not eligible; no technical failure inferred";
    dr.maintenance.push({ bpm: t.bpm, qualified: g.qualifies, mistakes: n, hand });
    if (!g.qualifies) {
      if (!c.maintenanceFailDays.includes(day2)) c.maintenanceFailDays.push(day2);
      if (c.maintenanceFailDays.length >= 2) {
        if (c.stable != null && c.working <= c.stable) c.stableStatus = "revalidate";
        c.lastDecision = "Maintenance difficulty across days \u2014 coach review";
      }
    } else if (!dr.maintenance.some((a) => !a.qualified)) c.maintenanceFailDays = [];
    return g.qualifies ? "Maintenance clean; no 3-minute consolidation credit" : "Maintenance needs review; no automatic promotion";
  }
  function consolidate(c, pd, dr, t, g, n, hand, ts, day2, out) {
    if (t.purpose !== "consolidate" || c.blockedDay === day2 || c.pending || c.retentionDue || dr.attempts.length >= 2)
      return out;
    dr.attempts.push({ qualified: g.qualifies, mistakes: n, hand, ts });
    if (!g.qualifies) {
      if (g.code === "unstable" || hand === "tense") c.blockedDay = day2;
      failure(c, day2);
      out.decision = g.code === "unstable" ? "Unstable \u2014 no further timed tests today" : hand === "tense" ? "Tension \u2014 correct movement before more testing" : c.pending ? c.lastDecision : "Hold BPM and diagnose";
    } else {
      out.credit = true;
      out.decision = "Qualifying session " + dr.attempts.filter((a) => a.qualified).length + "/2 today";
    }
    if (dr.attempts.length === 2 && dr.attempts.every((a) => a.qualified) && !c.days.includes(day2)) {
      c.days.push(day2);
      c.days = c.days.slice(-3);
      dr.qualified = true;
      c.failDays = [];
      out.qualifiedDay = true;
      if (c.days.length >= 3) {
        c.retentionDue = true;
        out.decision = "3 qualifying days complete \u2014 wait at least 24 hours for retention test";
      } else out.decision = "Consolidation day " + c.days.length + "/3 completed";
    }
    c.lastDecision = out.decision;
    pd.curBpm = t.bpm;
    pd.curLevel = 2;
    pd.lastLevel = 2;
    return out;
  }
  function createProgression(host) {
    function roll(c, day2) {
      if (c.pending && day2 > c.pending.after) {
        const q = c.pending;
        c.pending = null;
        c.working = host.clamp(q.bpm);
        c.days = [];
        c.daily = {};
        c.failDays = [];
        c.maintenanceFailDays = [];
        c.retentionDue = false;
        c.retentionDoneDay = null;
        c.blockedDay = null;
        c.cycleStart = day2;
        c.lastDecision = q.reason;
        c.adjustments.push({ day: day2, bpm: c.working, reason: q.reason });
      }
      const cut = host.iso(new Date(host.fromISO(day2).getTime() - 35 * host.dayMs));
      for (const key of Object.keys(c.daily)) if (key < cut) delete c.daily[key];
    }
    function retention(c, pd, dr, t, g, n, ts, day2, prior, out) {
      const eligible = c.retentionDue && c.days.length >= 3 && prior > 0 && Number.isFinite(t.testStartedAt) && t.testStartedAt - prior >= host.dayMs && c.retentionDoneDay !== day2;
      if (!eligible) {
        out.decision = "Retention interval not verified; no credit";
        return out;
      }
      dr.retention = { passed: g.qualifies, ts, mistakes: n };
      c.retentionDoneDay = day2;
      c.retentionDue = false;
      c.retentionHistory.push({
        day: day2,
        bpm: t.bpm,
        passed: g.qualifies,
        mistakes: n,
        ts,
        restMs: t.testStartedAt - prior
      });
      if (g.qualifies) {
        c.stable = c.working;
        c.stableStatus = "verified";
        c.stableHistory.push({ day: day2, bpm: c.stable, ts });
        c.failDays = [];
        c.maintenanceFailDays = [];
        pd.bestPassed = Math.max(pd.bestPassed || 0, c.stable);
        pd.curBpm = t.bpm;
        pd.curLevel = 2;
        pd.lastLevel = 2;
        if (c.working < 250)
          c.pending = { bpm: c.working + 1, after: day2, reason: "Retention passed \u2014 +1 BPM trial" };
        out.credit = true;
        out.retention = true;
        out.decision = "Retention passed: " + c.stable + " BPM stable. " + (c.pending ? "Next practice day +1 BPM." : "Maximum BPM reached.");
        c.lastDecision = out.decision;
        host.unlockIfEligible(t.key);
      } else {
        c.days = c.days.slice(0, 2);
        c.blockedDay = day2;
        c.lastDecision = "Retention not passed \u2014 rebuild one qualifying day";
        failure(c, day2);
        out.decision = c.lastDecision;
      }
      return out;
    }
    function updatePair(t, g, n, hand, ts, day2) {
      const c = host.pair(t.key, t.pair);
      if (t.interrupted && t.type === "pair" && !["extra", "reinforcement"].includes(t.purpose)) {
        c.lastTargetedAt = Math.max(c.lastTargetedAt || 0, ts);
        const dr2 = daily(c, day2);
        if (t.purpose === "consolidate" && dr2.attempts.length < 2)
          dr2.attempts.push({ qualified: false, mistakes: n, hand, ts, interrupted: true });
        return {
          credit: false,
          decision: "Interrupted \u2014 recheck after required rest; no technical failure inferred",
          retention: false,
          qualifiedDay: false
        };
      }
      if (t.level === 2 && t.type === "pair" && t.v7L2 !== true) {
        c.lastTargetedAt = Math.max(c.lastTargetedAt || 0, ts);
        return {
          credit: false,
          decision: "L2 rhythm unconfirmed; no progression credit",
          retention: false,
          qualifiedDay: false
        };
      }
      const pd = host.history(t.key, t.pair);
      const prior = t.priorTargetedAt ?? c.lastTargetedAt;
      roll(c, day2);
      if (!c.cycleStart) c.cycleStart = day2;
      c.lastTargetedAt = Math.max(c.lastTargetedAt || 0, ts);
      const dr = daily(c, day2);
      const out = {
        credit: false,
        decision: "Logged \u2014 no consolidation credit",
        retention: false,
        qualifiedDay: false
      };
      if (t.type === "corrective" || t.purpose === "extra" || t.purpose === "reinforcement") {
        if (t.type === "corrective") dr.corrected = true;
        out.decision = t.type === "corrective" ? "Corrective drill completed; no progression credit" : "Reinforcement only; no progression credit";
      } else if (t.level !== 2 || t.bpm !== c.working)
        out.decision = "Different BPM/pattern; no L2 consolidation credit";
      else if (hand === "pain") out.decision = "Recovery required";
      else if (t.purpose === "maintenance" || t.seconds < 180)
        out.decision = maintenance(c, dr, t, g, n, hand, day2);
      else if (t.purpose === "retention") return retention(c, pd, dr, t, g, n, ts, day2, prior, out);
      else return consolidate(c, pd, dr, t, g, n, hand, ts, day2, out);
      return out;
    }
    function technique(t, g, n, hand, ts, day2) {
      const w = host.technique(t.techId, t.techBpm);
      if (t.interrupted) {
        w.lastAt = Math.max(w.lastAt || 0, ts);
        return {
          credit: false,
          retention: false,
          decision: "Interrupted \u2014 no technique failure inferred"
        };
      }
      const ok = g.qualifies && n != null && (t.drill === 8 || t.drill === "barre" ? n === 0 : n <= 2);
      const prior = w.lastAt;
      w.lastAt = Math.max(w.lastAt, ts);
      let decision = "Maintain current technique";
      if (t.techStage !== w.stage || t.techPattern !== w.pattern || t.techBpm !== w.working)
        return { decision: "Logged \u2014 previous technical target", credit: false };
      if (w.status === "maintenance" && t.techPurpose === "maintenance-test") {
        if (typeof t.testStartedAt !== "number" || !prior || t.testStartedAt - prior < host.dayMs || maintenanceCheckedToday(w, day2) || w.history.some((r) => r.day === day2) || t.v7Extra || t.u73Assisted || !Number.isInteger(n) || n < 0 || !["relaxed", "tense"].includes(hand))
          return {
            decision: "Maintenance review not eligible; no technical failure inferred",
            credit: false
          };
        if (!ok) return { decision: maintenanceReviewFailed(w, day2), credit: false };
        maintenanceReviewPassed(w);
      }
      if (w.status === "maintenance" && t.techPurpose === "development") {
        if (t.lifecycleAction !== "redevelop" || t.v7Extra || t.u73Assisted || !["relaxed", "tense"].includes(hand) || !Number.isInteger(n) || n < 0 || !redevelopmentAllowed({ ...w, lastAt: prior }, day2, t.testStartedAt))
          return {
            decision: "Development not approved or eligible; retained history unchanged",
            credit: false
          };
        beginRedevelopment(w);
      }
      if (!ok) {
        if (!w.failDays.includes(day2)) w.failDays.push(day2);
        if (w.status === "maintenance") {
          return {
            decision: "Retained target requires an eligible maintenance review",
            credit: false
          };
        } else if (w.failDays.length >= 2) {
          if (t.drill !== "barre") w.working = Math.max(30, w.working - 2);
          w.days = [];
          w.failDays = [];
          decision = "Correct at a manageable difficulty";
        }
        return { decision, credit: false };
      }
      w.failDays = [];
      if (t.techPurpose !== "retention" && t.techPurpose !== "maintenance-test") {
        if (!w.days.includes(day2)) w.days.push(day2);
        return {
          decision: w.days.length >= t.techMinDays ? "Retention test next eligible day" : "Technical consolidation " + w.days.length + "/" + t.techMinDays,
          credit: true
        };
      }
      if (!prior || !t.testStartedAt || t.testStartedAt - prior < host.dayMs)
        return { decision: "Retention interval not met", credit: false };
      w.stable = t.drill === "barre" ? null : w.working;
      w.history.push({ day: day2, bpm: w.stable, stage: w.stage, pattern: w.pattern });
      w.days = [];
      if (t.techPurpose === "maintenance-test") {
        w.checks.push(day2);
        w.due = host.datePlus(day2, w.checks.length === 1 ? 7 : w.checks.length === 2 ? 16 : 30);
        decision = "Maintenance retained";
      } else if (day2 <= "2026-12-06") {
        w.pilotVerified = true;
        decision = "Retained; pilot tempo held";
      } else if (t.drill === 8 && w.stage < 4) {
        if (w.stage === 1) {
          w.stage = 2;
          w.pattern = 0;
        } else if (w.pattern === 0) w.pattern = 1;
        else if (w.stage === 2) {
          w.stage = 3;
          w.pattern = 0;
        } else {
          w.stage = 4;
          w.pattern = 0;
        }
        w.working = Math.min(w.working, 60);
        w.stable = null;
        decision = "Next arpeggio pattern unlocked";
      } else if (t.drill === "barre" || t.drill === 8 || [0, 1, 2, 3, 4, 5, 6, 7].includes(t.drill)) {
        w.status = "maintenance";
        w.checks = [];
        w.due = host.datePlus(day2, 7);
        decision = "Verified target; maintenance review scheduled";
      } else {
        w.working = Math.min(250, w.working + 2);
        decision = "Retained; next target +2 BPM";
      }
      return { decision, credit: true, retention: true };
    }
    return { grade, daily, roll, failure, updatePair, technique };
  }

  // src/practice/results.mjs
  var timedTypes = /* @__PURE__ */ new Set([
    "warmup",
    "pair",
    "engine",
    "sprint",
    "song",
    "ear",
    "theory",
    "corrective",
    "chord-drill",
    "rhythm-transition"
  ]);
  function validate(t, d) {
    if (t.ungraded) return "";
    if (!d.lost && (!Number.isInteger(d.count) || d.count < 0 || d.count > 1e4))
      return "Enter the exact mistake count, including zero, or select Lost count.";
    if (!["relaxed", "tense", "pain"].includes(d.hand)) return "Select your hand condition.";
    if ((d.lost || d.count > 0) && (!d.cause || d.cause === "none"))
      return "Select the main difficulty.";
    return "";
  }
  function createPracticeResults(host) {
    function done(t) {
      const day2 = host.today();
      const planId = host.plan?.()?.id || "fallback";
      const key = t.rawSignature || signature(t);
      return host.state().log.some((e) => matchesSlot(e, t, day2, planId, key));
    }
    function guide() {
      const rawRoster = host.roster();
      const completed = rawRoster.filter(host.done);
      const roster = correctionOrder(rawRoster, completed, host.active?.()?.task?.id);
      const doneIds = new Set(completed.map((t) => t.id));
      const sum = (n, t) => n + t.seconds;
      return {
        roster,
        done: completed,
        total: roster.reduce(sum, 0),
        seconds: completed.reduce(sum, 0),
        complete: completed.length === roster.length,
        next: roster.find((t) => !doneIds.has(t.id)) || null
      };
    }
    function timedSecs(day2) {
      return host.state().log.reduce(
        (n, e) => n + (e.dayKey === day2 && timedTypes.has(e.type) ? Number(e.secs) || 0 : 0),
        0
      );
    }
    function record(e, ts) {
      const state = host.state(), d = new Date(ts), h = d.getHours();
      e.ts = ts;
      e.dayKey = host.dateKey(d);
      e.date = d.getDate() + " " + host.months[d.getMonth()];
      e.time = (h % 12 || 12) + ":" + String(d.getMinutes()).padStart(2, "0") + (h >= 12 ? "pm" : "am");
      const index = state.log.findIndex((row) => (row.ts || 0) <= ts);
      if (index < 0) state.log.push(e);
      else state.log.splice(index, 0, e);
      state.total = (state.total || 0) + 1;
      if (timedSecs(e.dayKey) >= host.streakSeconds && state.lastDay !== e.dayKey) {
        const previous = host.dateKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1));
        const last = state.lastDay ? host.fromISO(
          state.lastDay.split("-").map((part, i) => i ? part.padStart(2, "0") : part).join("-")
        ) : null;
        if (!last || last.getTime() <= new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()) {
          state.streak = state.lastDay === previous ? (state.streak || 0) + 1 : 1;
          state.lastDay = e.dayKey;
        }
      }
    }
    function recordSong(e, t, draft, grade2, ts) {
      e.head = "Song \xB7 " + t.title;
      e.songId = t.songId;
      e.mark = grade2.legacy;
      e.timedPractice = true;
      if (!draft.fullRun || !t.songId) return;
      const song = host.state().songs.find((s) => s.id === t.songId);
      if (!song) return;
      const day2 = host.dateKey(new Date(ts));
      if (song.countDay !== day2) {
        song.countDay = day2;
        song.todayCount = 0;
      }
      song.todayCount = (song.todayCount || 0) + 1;
      song.totalCount = (song.totalCount || 0) + 1;
      e.fullRun = true;
    }
    function recordEngine(e, t, grade2) {
      const engine = host.state().engines[t.key][t.engine];
      e.head = "Key of " + t.key + " \xB7 Eng " + t.engine + " " + ENGINES[t.engine - 1].name;
      const achievement = updateEngine(engine, t.bpm, t.seconds, grade2.qualifies, host.unlockStreak);
      if (achievement) e.advancedTo = achievement;
    }
    function commit(t, draft, ts, uuid, opts) {
      if (host.state().log.some((row) => row.coachSessionId === uuid)) return { duplicate: true };
      if (duplicateGuidedSlot(host.state(), host.active?.(), t, ts, uuid, opts))
        return { duplicate: true };
      const day2 = host.iso(new Date(ts));
      const n = t.ungraded || draft.lost ? null : draft.count;
      const hand = t.ungraded ? draft.hand || (t.correctionRecipe?.version === 2 ? "unknown" : "relaxed") : draft.hand;
      let grade2 = t.ungraded ? { code: "done", label: "Completed", qualifies: false, legacy: "half" } : host.grade(n, hand, draft.lost, t.seconds, t.type);
      if (t.interrupted && !t.ungraded)
        grade2 = {
          ...grade2,
          qualifies: false,
          code: "interrupted",
          label: "Interrupted",
          legacy: "half"
        };
      const e = {
        type: t.type,
        ...t.allocationPolicy === 1 ? {
          allocationPolicy: 1,
          subdivisionDedicated: t.subdivisionDedicated === true,
          allocationTrack: t.allocationTrack
        } : {},
        head: t.title,
        meta: "",
        secs: t.seconds,
        coachSessionId: uuid,
        coachTaskId: opts?.extra ? void 0 : t.id,
        coachPlanId: t.planId || (host.plan() ? host.plan().id : "fallback"),
        coachTaskKey: opts?.extra ? void 0 : t.rawSignature,
        coachCompleted: true,
        interrupted: !!t.interrupted,
        coachPurpose: t.purpose || t.type,
        grade: grade2.code,
        mistakes: n,
        mistakeCause: t.ungraded ? null : draft.cause || "none",
        hand,
        qualified: false,
        lost: draft.lost || void 0,
        coachNote: draft.note || void 0,
        substitution: t.substitution || void 0
      };
      if (!t.ungraded && draft.cause === "mixed" && (draft.lost || n > 0))
        Object.assign(e, mixedDetails(draft));
      if (t.type === "corrective" && t.correctionRecipe && t.correctionTarget) {
        e.correctionSkillId = t.correctionTarget.id;
        e.correctionRecipeId = t.correctionRecipe.id;
        e.correctionRecipeVersion = t.correctionRecipe.version;
        if (t.correctionRecipe.version === 2)
          e.correctionStagePlan = t.v7Stages.map(({ name, seconds: seconds2, pulse }) => ({
            name,
            seconds: seconds2,
            pulse
          }));
        e.correctionEvidenceSessionId = t.correctionTarget.evidence?.sessionId || null;
        if (t.correctionRecipe.version === 2) {
          e.correctionOutcome = correctionOutcome(t, draft, e, opts);
          const evidence2 = t.correctionTarget.evidence;
          if (evidence2)
            e.correctionBaseline = {
              ts: evidence2.ts,
              bpm: evidence2.bpm,
              count: evidence2.count,
              limit: evidence2.limit,
              seconds: evidence2.seconds,
              purpose: evidence2.purpose,
              context: evidence2.context,
              confidence: evidence2.confidence
            };
          if (t.correctionTarget.followUp)
            e.correctionPriorReviewId = t.correctionTarget.followUp.sessionId;
        }
        noteCorrectionRehearsal(host.state().coach, t, ts);
      }
      if (t.bpm && !t.correctionRecipe) e.bpmVal = t.bpm;
      let outcome = { decision: t.ungraded ? "Completed" : "Logged \u2014 " + grade2.label, credit: false };
      if (t.type === "pair" || t.type === "corrective" && t.key && t.pair) {
        e.head = (t.type === "pair" ? "Key of " : "Corrective \xB7 Key ") + t.key + " \xB7 " + t.pair;
        e.pairName = t.key + " " + t.pair;
        e.level = t.level || 2;
        if (t.type === "pair") e.maint = t.purpose === "maintenance";
        outcome = host.updatePair(t, grade2, n, hand, ts, day2);
        e.qualified = outcome.credit;
        e.qualifiedDay = outcome.qualifiedDay || false;
        e.retentionPassed = outcome.retention || false;
        e.retentionRestMs = t.purpose === "retention" && t.testStartedAt ? host.pair(t.key, t.pair).retentionHistory.slice(-1)[0]?.restMs : void 0;
        e.decision = outcome.decision;
        if (outcome.retention) e.advancedTo = "stable @ " + t.bpm;
      } else if (t.type === "engine") recordEngine(e, t, grade2);
      else if (t.type === "warmup")
        e.head = t.drill === "barre" ? host.barreName : WARMUPS[t.drill].name;
      else if (t.type === "song") recordSong(e, t, draft, grade2, ts);
      e.meta = (t.correctionRecipe?.version === 2 ? "stage-guided \xB7 " : t.correctionRecipe ? "self-paced \xB7 " : t.bpm ? t.bpm + " BPM \xB7 " : "") + (t.level ? "L" + t.level + " \xB7 " : "") + (t.ungraded ? "completed" : host.label(grade2.legacy) + " \xB7 " + (n == null ? "count unknown" : n + " mistakes") + " \xB7 " + hand) + (outcome.decision ? " \xB7 " + outcome.decision : "") + (t.substitution ? " \xB7 " + t.substitution : "");
      if (e.correctionOutcome) e.meta += " \xB7 " + followUpLabels[e.correctionOutcome.recommendation];
      if (!t.ungraded) e.range = n == null ? "lost" : String(n);
      record(e, ts);
      return { entry: e, outcome };
    }
    function saveResult() {
      const a = host.active();
      if (!a || a.status !== "finished") return;
      const draft = host.read(a.task);
      const message = host.validate(a.task, draft);
      if (message) {
        host.showError(message);
        return;
      }
      if (draft.hand === "pain") {
        host.pain(draft);
        return;
      }
      const previous = host.copy(host.state());
      try {
        const result2 = host.commit(a.task, draft, a.finishedAt, a.id);
        host.clearPending();
        host.save();
        host.saved(result2);
      } catch (err) {
        host.restore(previous, err);
      }
    }
    return { signature, done, guide, timedSecs, record, commit, validate, saveResult };
  }

  // src/practice/locks.mjs
  function createPracticeLocks(host) {
    function ready(c, now) {
      return c.retentionDue && c.days.length >= 3 && c.lastTargetedAt > 0 && now - c.lastTargetedAt >= host.dayMs;
    }
    function protectedPair(c) {
      return !!pairProtection(c, host.iso());
    }
    function resolvePair(t, c, day2, now) {
      const protection = pairProtection(c, day2);
      if (protection === "verified" || protection === "pending" && (t.purpose !== "consolidate" || c.pending || c.blockedDay === day2)) {
        Object.assign(t, {
          type: "ear",
          title: "Retention rest \xB7 " + t.pair,
          focus: protection === "verified" ? "Retention passed today. No more targeted rehearsal or tests of this pair today. Musical application is separate." : "Retention pending. Do not rehearse this pair; keep the next eligible test independent.",
          noMetro: true,
          ungraded: true,
          substitution: protection === "verified" ? "Same-day verified retention protected" : "Retention pending \u2014 targeted rehearsal protected"
        });
        return;
      }
      if (t.purpose === "maintenance" && t.reviewOn && periodicReviewAttempted(host.log?.(), t, day2)) {
        Object.assign(t, allocationRest(t), {
          title: "Periodic review already attempted",
          focus: "This coach-dated review already has a completed attempt; this does not imply a pass. Wait for a new coach allocation."
        });
        return;
      }
      if (t.purpose === "maintenance" && t.reviewOn && pairRetirementEligible(c)) {
        if (day2 < t.reviewOn || c.daily?.[day2]?.maintenance?.length)
          Object.assign(t, allocationRest(t), {
            title: "Periodic review \xB7 " + t.pair,
            focus: "No targeted repetition needed. Coach review date " + t.reviewOn + ". Rest without logging practice time."
          });
        return;
      }
      if (t.purpose !== "consolidate") return;
      if (c.blockedDay === day2) {
        t.type = "corrective";
        t.title = "Corrective practice \xB7 " + t.pair;
        t.bpm = Math.max(30, c.working - 2);
        t.purpose = "corrective";
        t.focus = host.cue(t.pair);
      } else if (c.pending || c.retentionDoneDay === day2) {
        t.purpose = "reinforcement";
        t.focus += " No new test credit today.";
      } else if (c.retentionDue) {
        if (day2 > c.days[c.days.length - 1] && ready(c, now) && t.level === 2 && t.seconds >= 180) {
          t.purpose = "retention";
          t.title = "Retention test \xB7 " + t.pair;
          t.focus = "First targeted attempt after at least 24 hours. No rehearsal of this pair before the test. Use the same L2 pattern and timing.";
        } else {
          const when = new Date(c.lastTargetedAt + host.dayMs);
          Object.assign(t, {
            type: "ear",
            title: "Retention rest \xB7 " + t.pair,
            focus: "Do not rehearse " + t.pair + " yet. Listen and count the pulse instead. Next test eligible " + when.toLocaleString() + ".",
            noMetro: true,
            ungraded: true,
            substitution: "24-hour retention interval not yet complete"
          });
        }
      }
    }
    function correctionAlternative(t, reason) {
      if (t.seconds > 180)
        return {
          ...allocationRest(t),
          substitution: reason,
          title: "Unused corrective allocation \xB7 rest",
          correctionAllocationUnused: true
        };
      return {
        ...t,
        type: "theory",
        title: "Technique review (no targeted rehearsal)",
        focus: "Use an eligible hands-free learning activity or rest. No targeted chord rehearsal.",
        substitution: reason,
        noMetro: true,
        ungraded: true
      };
    }
    function repeatNeeded(t, key, pair2) {
      const today = allocationDay(host.today());
      const rows = host.log().filter(
        (r) => allocationDay(r.dayKey) === today && r.coachCompleted === true && (!r.coachPlanId || !t.planId || r.coachPlanId === t.planId) && (r.pairName === key + " " + pair2 || r.head === "Key of " + key + " \xB7 " + pair2 || r.head === "Corrective \xB7 Key " + key + " \xB7 " + pair2)
      );
      const lastCorrection = rows.filter((r) => r.type === "corrective" && r.coachTaskId !== t.id).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0];
      if (lastCorrection) {
        const follow = correctionFollowUp(lastCorrection);
        const latest = rows.filter((r) => r.ts > lastCorrection.ts && validPairObservation(r, key, pair2)).sort((a, b) => b.ts - a.ts)[0];
        return latest ? { repeat: latest.hand === "relaxed" && latest.mistakes > 0 } : {
          ...follow,
          followUp: {
            sessionId: lastCorrection.coachSessionId || null,
            ts: lastCorrection.ts,
            action: follow.action
          }
        };
      }
      return { repeat: true };
    }
    function directedCorrection(t) {
      const { key, pair: pair2 } = t;
      let known2 = false;
      try {
        known2 = typeof key === "string" && typeof pair2 === "string" && host.pairs(key).includes(pair2);
      } catch {
      }
      if (!known2 || !(host.chords(key) || host.engines(key)))
        return correctionAlternative(t, "Coach target is unavailable or its chord gate is locked");
      const c = host.pair(key, pair2);
      if (mode() === "rest" || protectedPair(c))
        return correctionAlternative(t, "Coach target is protected by recovery or retention");
      const repeat = repeatNeeded(t, key, pair2);
      if (!repeat.repeat)
        return correctionAlternative(t, "No clear need for another correction of this pair today");
      const target2 = weaknessCandidates().find((v) => v.kind === "pair" && v.key === key && v.pair === pair2) || (repeat.cause ? {
        id: "pair|" + key + "|" + pair2,
        kind: "pair",
        key,
        pair: pair2,
        label: pair2,
        cause: repeat.cause,
        mistakeCauses: repeat.mistakeCauses,
        primaryCause: repeat.primaryCause,
        repeat: true,
        followUp: repeat.followUp
      } : null);
      if (target2?.tension)
        return correctionAlternative(t, "Hand tension reported; no targeted rehearsal");
      return {
        ...t,
        ...target2 ? { correctionTarget: target2, correctionRecipe: correctionRecipe(target2) } : {},
        level: 2,
        bpm: Math.max(30, c.working - 2),
        purpose: "corrective",
        focus: host.cue(pair2) + (t.focus ? " \xB7 Coach focus: " + t.focus : ""),
        title: "Corrective practice \xB7 " + pair2
      };
    }
    function correction(t) {
      if (t.key !== void 0 || t.pair !== void 0) return directedCorrection(t);
      if (mode() === "rest") return correctionAlternative(t, "Recovery day");
      const ranked = weaknessCandidates();
      const v = ranked.find((x) => correctionRecipe(x));
      if (!v) {
        const top = ranked[0];
        return correctionAlternative(
          t,
          top ? top.label + ": " + top.reason : "No eligible, evidenced weakness today"
        );
      }
      const c = v.kind === "pair" ? host.pair(v.key, v.pair) : null;
      const recipe = correctionRecipe(v);
      return {
        ...t,
        ...c ? {
          key: v.key,
          pair: v.pair,
          level: 2,
          bpm: Math.max(30, Math.min(c.working, v.evidence.bpm) - 2)
        } : {},
        purpose: "corrective",
        focus: (c ? host.cue(v.pair) : "Isolate the assigned skill at a comfortable pace.") + " \xB7 " + v.reason + " \xB7 Reported cause: " + v.cause,
        title: "Corrective practice \xB7 " + v.label,
        correctionTarget: v,
        correctionRecipe: recipe
      };
    }
    function weaknessCandidates() {
      if (mode() === "rest") return [];
      return dailyWeaknesses(host, mode(), (skill) => {
        if (skill.kind === "pair") {
          if (!(host.chords(skill.key) || host.engines(skill.key))) return "Chord gate locked";
          if (!host.pairs(skill.key).includes(skill.pair) || protectedPair(host.pair(skill.key, skill.pair)))
            return "Pair protected";
        } else if (skill.kind === "engine") {
          if (!host.engines(skill.key)) return "Engine gate locked";
        } else {
          const coach = host.coach();
          const w = skill.kind === "barre" ? coach?.fullF : coach?.tech?.[skill.techId];
          const max = skill.techId === "8" ? 2 : 3;
          if (!w || techniqueProtection(w, host.iso(), max))
            return "Technique retention/maintenance protected";
        }
        return null;
      });
    }
    function technique(t, w, day2, now) {
      if (techniqueRetainedToday(w, day2))
        return Object.assign(t, {
          type: "theory",
          title: "Technique review \xB7 retention passed today",
          focus: "No more targeted technical rehearsal today. Use hands-free review or ordinary musical application.",
          noMetro: true,
          ungraded: true,
          substitution: "Same-day verified retention protected"
        });
      if (t.reviewOn && periodicReviewAttempted(host.log?.(), t, day2))
        return Object.assign(t, allocationRest(t), {
          title: "Periodic technique review already attempted"
        });
      if (maintenanceCheckedToday(w, day2))
        return Object.assign(t, allocationRest(t), {
          title: "Maintenance check already attempted today"
        });
      if (t.lifecycleAction === "redevelop" && w.status === "maintenance") {
        if (!redevelopmentAllowed(w, day2, now || host.now()))
          return Object.assign(t, allocationRest(t), {
            title: "Redevelopment \xB7 wait for eligible rest"
          });
        t.techPurpose = "development";
        t.focus += " Coach-approved redevelopment; retained history stays intact.";
        return t;
      }
      let due = w.days.length >= t.techMinDays;
      if (w.status === "maintenance") {
        if (t.reviewOn && day2 < t.reviewOn)
          return Object.assign(t, allocationRest(t), {
            title: "Periodic technique review \xB7 " + t.reviewOn
          });
        if (!t.reviewOn && (!w.due || day2 < w.due))
          return Object.assign(t, {
            type: "theory",
            title: "Technique transfer review \xB7 " + t.title,
            focus: "Review how this retained skill applies to a song. No targeted drill today. Next check " + w.due + ".",
            noMetro: true,
            ungraded: true
          });
        due = true;
        t.techPurpose = "maintenance-test";
      } else if (due) t.techPurpose = "retention";
      if (due && (!w.lastAt || (now || host.now()) - w.lastAt < host.dayMs))
        return Object.assign(t, {
          type: "theory",
          title: "Retention rest \xB7 " + t.title,
          focus: "No targeted rehearsal. The next test requires at least 24 hours after practice.",
          noMetro: true,
          ungraded: true
        });
      return t;
    }
    function fullF(t, w, day2, now) {
      if (t.reviewOn && periodicReviewAttempted(host.log?.(), t, day2))
        return Object.assign(t, allocationRest(t), {
          v7Kind: null,
          v7Stages: null,
          title: "Full F periodic review already attempted"
        });
      if (maintenanceCheckedToday(w, day2))
        return Object.assign(t, allocationRest(t), {
          v7Kind: null,
          v7Stages: null,
          title: "Full F check already attempted today"
        });
      if (t.lifecycleAction === "redevelop" && w.status === "maintenance") {
        if (!redevelopmentAllowed(w, day2, now))
          return Object.assign(t, allocationRest(t), {
            v7Kind: null,
            v7Stages: null,
            title: "Full F redevelopment \xB7 wait for eligible rest"
          });
        t.fPurpose = "development";
        return t;
      }
      if (w.status === "maintenance" && t.reviewOn && day2 < t.reviewOn)
        return Object.assign(t, allocationRest(t), {
          v7Kind: null,
          v7Stages: null,
          title: "Full F periodic review \xB7 " + t.reviewOn
        });
      const review = t.reviewOn || w.due;
      const due = w.days.length >= 3 || w.status === "maintenance" && review && day2 >= review;
      t.fPurpose = w.status === "maintenance" ? "maintenance" : "development";
      if (due) {
        t.fPurpose = "retention";
        if (t.seconds === 120) t.v7Stages = host.retentionStages();
      }
      if (techniqueRetainedToday(w, day2) || w.status === "maintenance" && !due || due && (!w.lastAt || now - w.lastAt < host.dayMs))
        return Object.assign(t, {
          type: "theory",
          v7Kind: null,
          v7Stages: null,
          title: "Full F \xB7 retention rest",
          focus: "No targeted barre rehearsal. Wait at least 24 hours after the last formation; next maintenance " + (w.due || "when eligible") + ".",
          ungraded: true
        });
      return t;
    }
    function mode() {
      return host.coach() && host.coach().painDay === host.iso() ? "rest" : host.dayMode();
    }
    function changeMode(m) {
      const active = host.active();
      if (host.coach().painDay === host.iso() && m !== "rest") {
        host.notify("Recovery day", "Physical practice is locked for today after a pain stop.");
        return;
      }
      if (m === mode()) return;
      if (active?.status === "finished") {
        host.notify(
          "Save first",
          "Log the finished session before changing your mode; use Pain / stop for a safety override."
        );
        return;
      }
      if (active) {
        if (!host.confirm(
          "Change mode and discard the unfinished attempt? Completed work is preserved."
        ))
          return;
        host.pauseAndClear();
      }
      if (host.running()) {
        host.notify("Pause first", "Stop the active extra timer before changing mode.");
        return;
      }
      host.setMode({ day: host.today(), mode: m });
    }
    function pending() {
      const id2 = host.unlogged() || host.running();
      return id2 && id2 !== "coach" ? id2 : null;
    }
    function free() {
      return host.complete() && mode() !== "rest" && !host.active() && !pending();
    }
    function isRetention(t) {
      return !!t && [t.purpose, t.techPurpose, t.fPurpose].some(
        (x) => x === "retention" || x === "maintenance-test"
      );
    }
    function ordinary(id2) {
      if (!host.enabled()) return host.legacyLock(id2);
      if (mode() === "rest") return "Recovery day: physical extra practice is locked.";
      if (host.active() || !host.complete())
        return "Complete the assigned exercise in Today before optional extras.";
      const p = host.parse(id2);
      if (p) {
        if (p.kind === "eng" && !host.engines(p.k)) return "This rhythm engine gate is locked.";
        if (p.kind !== "eng" && !host.chords(p.k) && !host.engines(p.k))
          return "Confirm chord shapes first.";
        if (p.pn) {
          const protection = pairProtection(host.pair(p.k, p.pn), host.iso());
          if (protection === "pending")
            return "Retention pending: avoid targeted practice of this pair until the test.";
          if (protection === "verified")
            return "Retention passed today: avoid further targeted practice of this pair.";
        }
      }
      const warmup = /^wu([0-9]+)$/.exec(id2);
      if (warmup && techniqueProtection(host.tech(warmup[1]), host.iso(), warmup[1] === "8" ? 2 : 3))
        return "Retention / maintenance protected; use the assigned guided test.";
      return null;
    }
    function lockReason(id2) {
      if (id2 === "sq") {
        const w = host.barre();
        if (techniqueProtection(w, host.iso(), 3))
          return "Full F retention/maintenance pending; avoid targeted barre rehearsal.";
      }
      return ordinary(id2);
    }
    function imported(a) {
      const [kind, k, p] = a.action.split("|");
      if (["pair", "silent", "corrective"].includes(kind)) {
        if (!host.chords(k) && !host.engines(k)) return "Chord gate locked";
        if (protectedPair(host.pair(k, p))) return "Pair retention protected";
      }
      if (kind === "engine" && !host.engines(k)) return "Engine gate locked";
      if (kind === "warmup") {
        const w = host.tech(k);
        if (techniqueProtection(w, host.iso(), +k === 8 ? 2 : 3))
          return "Technique retention / maintenance protected";
      }
      if (kind === "barre") {
        const w = host.barre();
        if (techniqueProtection(w, host.iso(), 3)) return "Full F retention / maintenance protected";
      }
      return "";
    }
    return {
      ready,
      resolvePair,
      correction,
      weaknessCandidates,
      technique,
      fullF,
      mode,
      changeMode,
      pending,
      free,
      isRetention,
      ordinary,
      lockReason,
      imported
    };
  }

  // src/ui/final-layout.mjs
  var css = String.raw`
body[data-u73-view] {
  --dim:#8498a2;
  --gt-focus:#4fbfa0;
  --gt-space:12px;
  --gt-nav-clearance:calc(86px + env(safe-area-inset-bottom,0px));
}
body[data-u73-view] .wrap {
  padding-left:max(14px,env(safe-area-inset-left,0px));
  padding-right:max(14px,env(safe-area-inset-right,0px));
}
body[data-u73-view] #appHeader {
  gap:8px;flex-wrap:wrap;align-items:center;
}
body[data-u73-view] #appHeader h1 {font-size:24px;line-height:1.25;overflow-wrap:anywhere}
body[data-u73-view] .coach-version {font-size:12px;line-height:1.4}
body[data-u73-view]:not(.u73-focused) {padding-bottom:var(--gt-nav-clearance)}
body[data-u73-view] #coachNav {
  padding-inline:max(6px,env(safe-area-inset-left,0px)) max(6px,env(safe-area-inset-right,0px));
  min-width:0;
}
body[data-u73-view] #coachNav button {
  min-width:0;min-height:50px;font-size:12px;line-height:1.25;
  white-space:normal;overflow-wrap:anywhere;padding:4px 1px;
}
body[data-u73-view] #coachNav button[aria-current="page"] {font-weight:700}
body[data-u73-view] :is(button,summary,input,select,textarea,[role="button"]):focus-visible,
body[data-u73-view] :is(h2,h3)[tabindex="-1"]:focus-visible {
  outline:2px solid var(--gt-focus);outline-offset:2px;
}
body[data-u73-view] :is(button,summary,input,select,textarea,[role="button"],h2,h3) {
  scroll-margin-block:12px var(--gt-nav-clearance);
}
body[data-u73-view] :is(.coach-actions,.formbtns,.song-actions,.song-status-set) {gap:8px;flex-wrap:wrap}
body[data-u73-view] :is(.coach-actions,.formbtns,.song-actions,.song-status-set) > * {
  min-width:0;max-width:100%;
}
body[data-u73-view] :is(.coach-card,.coach-section,.gt-period-metrics>div) {min-width:0;max-width:100%;border-radius:12px}
body[data-u73-view] :is(.coach-small,.coach-sub,.coach-block small,.coach-metric span) {
  line-height:1.5;overflow-wrap:anywhere;
}
body[data-u73-view] .coach-metric span {font-size:13px}
body[data-u73-view] :is(.coach-title,.song-name,.gt-management-title) {overflow-wrap:anywhere}
body[data-u73-view] :is(.coach-primary,.coach-secondary,.coach-danger,.gt-library-back,[data-gt-more-home],[data-gt-development-home]) {
  min-height:44px;white-space:normal;overflow-wrap:anywhere;
}
body[data-u73-view] :is(#u73Library,#songsBody,#weekBody,#gtCoachingOverview,#logBody,#planDetails) {
  min-width:0;overflow-wrap:anywhere;
}
body[data-u73-view] :is(#u73Library,#songsBody,#weekBody,#gtCoachingOverview,#logBody,#planDetails) :is(input:not([type="checkbox"]):not([type="radio"]),select,textarea) {
  min-width:0;max-width:100%;min-height:44px;font-size:16px;
}
body[data-u73-view] :is(#u73Library,#songsBody,#weekBody,#gtCoachingOverview,#logBody,#planDetails) :is(summary, .logday-head) {
  min-height:44px;line-height:1.5;white-space:normal;
}
body[data-u73-view] :is(#u73Library,#songsBody,#weekBody,#gtCoachingOverview,#logBody,#planDetails) :is(.coach-details,.gt-library-section,.u73-group) {
  min-width:0;max-width:100%;
}
body[data-u73-view] #logBody .logrow :is(.k,.m) {font-size:13px;line-height:1.5}
body[data-u73-view] #logBody .logday-head {cursor:pointer}
body[data-u73-view] #planDetails :is(#planText,#x734Json) {width:100%;resize:vertical}
body[data-u73-view] #planDetails input[type="file"] {width:100%}
body[data-u73-view] #gtCoachingOverview .gt-day-line {grid-template-columns:minmax(56px,1fr) minmax(28px,2fr) minmax(0,auto)}
body[data-u73-view] #gtCoachingOverview .gt-day-line > * {min-width:0}
body[data-u73-view] .gt-management-tabs button {
  min-width:0;overflow-wrap:normal;word-break:normal;
}
/* Intrinsic widths allow the full labels to wrap as whole buttons, not words. */
body[data-u73-view] #gtProgressViews button {flex:1 0 auto;min-width:max-content;padding-inline:8px}
body[data-u73-view] #gtOverviewControls button {
  appearance:none;border:1px solid var(--line2);background:var(--bg2);
  color:var(--text);border-radius:9px;padding:8px 12px;
  font:600 14px/1.35 system-ui,sans-serif;min-height:44px;
}
body[data-u73-view] #gtOverviewControls button[aria-pressed="true"] {
  background:#30574f;border-color:#4fbfa0;color:#e8eef0;
}
body[data-u73-view] #gtOverviewControls button:disabled {
  opacity:.6;cursor:default;
}
body[data-u73-view] #gtOverviewControls .gt-period-actions button {flex:1 0 auto}
body[data-u73-view] #logBody :is(.logday-sum,.logrow .type,.logday-gains) {font-size:12px}
body[data-u73-view] #logBody .logrow .m {font-family:inherit;font-weight:400}
body[data-u73-view] :is(#appHeader button,#u73MetroToggle,.u73-tabs button,.sig-pill,.countin,
  .song-mini,.song-count-btn,.song-status-set button,.status-pick button,.addsong-btn,.clearbtn,.ioBtn) {
  min-height:44px;min-width:44px;font-size:13px;
}
body[data-u73-view] :is(.sig-pill,.countin) {display:flex;align-items:center}
body[data-u73-view] .song-status-set button {flex:1 0 auto;white-space:normal}
body[data-u73-view] .song-mini {padding-inline:8px}
body[data-u73-view] :is(.song-status,.song-form label) {font-size:12px}
@media(max-width:600px) {
  body[data-u73-view] #logBody [data-gt-history-session] .logrow {
    flex-direction:column;align-items:stretch;gap:4px;width:100%;
  }
  body[data-u73-view] #logBody [data-gt-history-session] .logrow :is(.k,.m) {
    flex:none;width:100%;text-align:left;
  }
}
body[data-u73-view] #today .coach-shell > :is(.coach-hero,.coach-notice,.v61-next) {order:0}
body[data-u73-view] #today .coach-shell {gap:var(--gt-space)}
body[data-u73-view] #today #coachPractice :is(.coach-chord,.coach-pattern,.v61-grid,.s71-cue) {min-width:0;max-width:100%}
body[data-u73-view] #today #coachPractice .coach-chord svg {display:block}
body[data-u73-view] #today #coachPractice .u73-controls {padding:8px 12px;gap:8px}
/* Reserve the measured controls, rather than assuming a single-line bar. */
body.u73-focused.u73-pinned[data-u73-view] {
  padding-bottom:max(112px,calc(var(--gt-controls-height,0px) + 20px + env(safe-area-inset-bottom,0px)));
}
body.u73-focused[data-u73-view] .metro {position:sticky;top:0;z-index:20}
body.u73-focused[data-u73-view] #today #coachPractice :is(.u73-clockbar,.s71-clock) {
  top:var(--gt-meter-height,0px);
}
html:has(body.u73-focused[data-u73-view]) {
  scroll-padding-top:calc(var(--gt-meter-height,0px) + var(--gt-clock-height,0px) + 8px);
  scroll-padding-bottom:calc(var(--gt-controls-height,0px) + 8px);
}
body.u73-focused[data-u73-view] #today #coachPractice .u73-controls {
  width:min(100%,620px);
  bottom:0;
  padding-bottom:calc(8px + env(safe-area-inset-bottom,0px));
  padding-left:max(12px,env(safe-area-inset-left,0px));
  padding-right:max(12px,env(safe-area-inset-right,0px));
}
body.u73-focused[data-u73-view] #today #coachPractice :is(input,select,textarea,summary,button) {
  scroll-margin-block:12px;
}
@media(min-width:900px) {
  body[data-u73-view] .wrap {
    padding-left:max(28px,env(safe-area-inset-left,0px));
    padding-right:max(28px,env(safe-area-inset-right,0px));
  }
  body[data-u73-view] #coachNav button {font-size:13px}
}
@media(max-height:520px) {
  body.u73-focused[data-u73-view] .metro {position:static;inset:auto;z-index:auto}
  body.u73-focused[data-u73-view] #today #coachPractice :is(.u73-clockbar,.s71-clock,.u73-controls) {
    position:static;inset:auto;transform:none;width:100%;z-index:auto;
    box-shadow:none;margin:8px 0;
  }
  body.u73-focused.u73-pinned[data-u73-view] {padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))}
  html:has(body.u73-focused[data-u73-view]) {scroll-padding-block:8px}
  body.u73-focused[data-u73-view] #today #coachPractice :is(input,select,textarea,summary,button) {
    scroll-margin-bottom:12px;
  }
}
@media(prefers-reduced-motion:reduce) {
  body[data-u73-view] :is(button,summary,.coach-card,.metro-play) {transition:none!important}
  html:has(body[data-u73-view]) {scroll-behavior:auto!important}
}
`;
  function installFinalLayout(doc) {
    if (!doc.head || doc.getElementById("gt-final-layout")) return;
    const style = doc.createElement("style");
    style.id = "gt-final-layout";
    style.textContent = css;
    doc.head.append(style);
    observePracticeChrome(doc);
  }
  function observePracticeChrome(doc) {
    const view = doc.defaultView;
    const root = doc.documentElement;
    if (!view?.ResizeObserver || !view.MutationObserver || !root) return;
    const selectors = [
      ["--gt-meter-height", ".metro"],
      ["--gt-clock-height", "#coachPractice :is(.u73-clockbar,.s71-clock)"],
      ["--gt-controls-height", "#coachPractice .u73-controls"]
    ];
    const watched = /* @__PURE__ */ new Map();
    function measure() {
      for (const [property, element2] of watched) {
        const style = element2 && view.getComputedStyle(element2);
        const pinned = style && ["sticky", "fixed"].includes(style.position);
        const value = pinned && element2.getClientRects().length ? element2.offsetHeight : 0;
        const pixels = value + "px";
        if (root.style.getPropertyValue(property) !== pixels)
          root.style.setProperty(property, pixels);
      }
    }
    const observer = new view.ResizeObserver(measure);
    function refresh() {
      for (const [property, selector] of selectors) {
        const next = doc.querySelector(selector);
        const previous = watched.get(property);
        if (next === previous) continue;
        if (previous) observer.unobserve(previous);
        watched.set(property, next);
        if (next) observer.observe(next);
      }
      measure();
    }
    const mutations = new view.MutationObserver((records) => {
      if (records.some(
        (record) => record.type === "attributes" || [...record.addedNodes, ...record.removedNodes].some((node2) => node2.nodeType === 1)
      ))
        refresh();
    });
    const today = doc.getElementById("today");
    if (today) mutations.observe(today, { childList: true, subtree: true });
    if (doc.body)
      mutations.observe(doc.body, { attributes: true, attributeFilter: ["class", "data-u73-view"] });
    view.addEventListener("resize", measure);
    refresh();
  }
  function focusDestination(element2) {
    if (!element2?.focus) return;
    element2.focus({ preventScroll: true });
    const doc = element2.ownerDocument;
    const view = doc?.defaultView;
    const rect = element2.getBoundingClientRect?.();
    if (!view || !rect || !rect.width || !rect.height) return;
    const nav = doc.getElementById("coachNav")?.getBoundingClientRect?.();
    const bottom = nav?.height && nav.top >= 0 ? Math.min(view.innerHeight, nav.top) : view.innerHeight;
    if (rect.top < 8 || rect.bottom > bottom - 8 || rect.left < 0 || rect.right > view.innerWidth) {
      element2.scrollIntoView?.({ block: "start", inline: "nearest", behavior: "instant" });
    }
  }

  // src/practice/correction-reassessment.mjs
  var dayMs2 = 864e5;
  var day = (r) => allocationDay(r.dayKey);
  var id = (r) => typeof r.coachSessionId === "string" && r.coachSessionId.trim() ? r.coachSessionId : null;
  var dated = (r, now) => {
    const d = day(r);
    const parsed = Date.parse(d + "T00:00:00Z");
    return /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0, 10) === d && Number.isFinite(r.ts) && r.ts > 0 && r.ts <= now && Math.abs(parsed - r.ts) < 2 * dayMs2;
  };
  var structured = (r) => r.type === "corrective" && r.correctionRecipeVersion === 2;
  var cleanRecord = (r) => r.coachCompleted === true && r.coachTaskId && !r.interrupted && !r.lost && !r.assisted && !r.optionalPractice && !r.ui737?.interruptions && !r.ui737?.pausedMs;
  function measured(r, skill) {
    if (!cleanRecord(r) || !(skill.kind === "barre" ? ["done", "clean", "mostly", "correction", "unstable"] : ["clean", "mostly", "correction", "unstable"]).includes(r.grade) || /interval not (?:verified|met)|not eligible|daily.*limit|previous technical target/i.test(
      r.decision || ""
    ))
      return null;
    const o = practiceObservation(r);
    if (!o) return null;
    if (skill.kind === "pair" && (r.l2Confirmed !== true || /Different BPM\/pattern|Logged — no consolidation credit/.test(r.decision || "")))
      return null;
    if (["technique", "barre"].includes(skill.kind) && ["retention", "maintenance-test"].includes(o.purpose) && !(Number.isFinite(r.retentionRestMs) ? r.retentionRestMs >= dayMs2 : r.retentionPassed === true))
      return null;
    if (skill.kind === "pair" && o.purpose === "retention" && !(Number.isFinite(r.retentionRestMs) && r.retentionRestMs >= dayMs2))
      return null;
    if (skill.kind === "barre" && r.freshFormations !== true) return null;
    if (!o.purpose) return null;
    let extra = [];
    if (skill.kind === "engine") {
      if (!Array.isArray(r.progression) || !r.progression.length || !r.progression.every((c) => typeof c === "string" && c.trim()) || !Number.isInteger(r.beatsPerChord) || r.beatsPerChord <= 0)
        return null;
      extra = [r.progression];
    }
    return { ...o, match: JSON.stringify([o.context, extra]) };
  }
  function baselineMatches(snapshot, o) {
    if (snapshot == null) return true;
    if (typeof snapshot !== "object" || Array.isArray(snapshot)) return false;
    const fields = {
      ts: o.row.ts,
      count: o.count,
      limit: o.limit,
      seconds: o.row.secs,
      purpose: o.purpose,
      context: o.context
    };
    if (o.row.bpmVal != null && o.row.barreShape !== "133211") fields.bpm = o.row.bpmVal;
    return Object.entries(fields).every(([k, v]) => !Object.hasOwn(snapshot, k) || snapshot[k] === v);
  }
  function result(o, base) {
    const difference = base.count - o.count;
    return {
      sessionId: id(o.row),
      day: day(o.row),
      ts: o.row.ts,
      count: o.count,
      hand: o.row.hand,
      difference,
      status: o.row.hand !== "relaxed" ? "tension" : difference > 0 ? "improved" : difference < 0 ? "worse" : "unchanged"
    };
  }
  function target(o, skill) {
    const r = o.row;
    const parts = [];
    if (skill.kind === "pair") parts.push("L" + r.level, "two down strums per chord");
    if (skill.kind === "engine")
      parts.push(
        r.meter,
        r.rhythmPattern,
        r.beatsPerChord + " beats/chord",
        r.progression.join(" \u2192 ")
      );
    if (skill.kind === "technique") parts.push("stage " + r.techStage, "pattern " + r.techPattern);
    if (skill.kind === "barre") parts.push("fresh full F formations, all six strings");
    else parts.push(r.bpmVal + " BPM");
    parts.push(r.secs + " sec", o.purpose);
    return parts.join(" \xB7 ");
  }
  function correctionReassessments(rows, now = Date.now()) {
    if (!Array.isArray(rows) || !rows.some((r) => r && structured(r))) return [];
    const ids = /* @__PURE__ */ new Map(), groups = /* @__PURE__ */ new Map(), reports = [];
    for (const r of rows) {
      if (!r || !id(r)) continue;
      ids.set(id(r), ids.has(id(r)) ? null : r);
    }
    for (const r of rows) {
      if (!r || !dated(r, now)) continue;
      const skill = skillForRow(r);
      if (!skill) continue;
      if (!groups.has(skill.id)) groups.set(skill.id, { skill, rows: [] });
      groups.get(skill.id).rows.push(r);
    }
    for (const { skill, rows: group2 } of groups.values()) {
      group2.sort((a, b) => a.ts - b.ts || String(id(a)).localeCompare(String(id(b))));
      let current = null;
      for (const r of group2) {
        if (r.type === "corrective") {
          if (current) {
            current.report.superseded = true;
            current = null;
          }
          if (!structured(r)) continue;
          const report2 = {
            sessionId: id(r),
            skillId: skill.id,
            label: skill.label,
            day: day(r),
            ts: r.ts,
            selfReport: r.correctionOutcome?.version === 1 && r.correctionOutcome?.confidence === "self-report" && ["resolved", "reduced", "persists", "uncertain"].includes(r.correctionOutcome.status) ? r.correctionOutcome.status : "not-assessed",
            status: "unverified",
            reason: "",
            baseline: null,
            first: null,
            delayed: null,
            latest: null,
            superseded: false,
            coachReview: false,
            nonComparable: 0
          };
          reports.push(report2);
          if (r.correctionSkillId !== skill.id || !id(r) || ids.get(id(r)) !== r || !cleanRecord(r) || !Number.isFinite(r.secs) || r.secs <= 0 || r.hand !== "relaxed") {
            report2.reason = "Intervention was not an eligible relaxed completed record.";
            continue;
          }
          const source = ids.get(r.correctionEvidenceSessionId);
          const base2 = source && dated(source, now) && source.ts < r.ts && day(source) <= day(r) && skillForRow(source)?.id === skill.id && measured(source, skill);
          if (!base2 || !baselineMatches(r.correctionBaseline, base2)) {
            report2.reason = "Original comparable evidence is missing, ambiguous, ineligible or inconsistent.";
            continue;
          }
          report2.baseline = {
            ...result(base2, base2),
            target: target(base2, skill),
            unit: skill.kind === "barre" ? "unclear strings" : "mistakes"
          };
          report2.status = "awaiting-comparable";
          current = { report: report2, base: base2, r, lastDays: /* @__PURE__ */ new Map() };
          continue;
        }
        if (!current || r.ts <= current.r.ts || day(r) < day(current.r)) continue;
        const { report, base, lastDays } = current;
        const o = id(r) && ids.get(id(r)) === r && measured(r, skill);
        if (!o || o.match !== base.match || r.ts - r.secs * 1e3 < current.r.ts) {
          report.nonComparable++;
          continue;
        }
        const comparison2 = result(o, base);
        report.first ?? (report.first = comparison2);
        report.latest = comparison2;
        if (day(r) > day(current.r) && r.ts - r.secs * 1e3 - current.r.ts >= dayMs2)
          report.delayed = comparison2;
        lastDays.set(day(r), comparison2);
        if (lastDays.size > 2) lastDays.delete([...lastDays.keys()].sort()[0]);
        const lastTwo = [...lastDays.values()].slice(-2);
        report.coachReview = lastTwo.length === 2 && lastTwo.every((v) => v.status !== "improved");
        report.status = report.coachReview ? "coach-review" : "compared";
      }
    }
    return reports.sort(
      (a, b) => b.ts - a.ts || String(a.sessionId).localeCompare(String(b.sessionId))
    );
  }

  // src/ui/literal-markup.mjs
  function escapeMarkup(value) {
    return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function createLiteralAttributes() {
    const pending = [];
    function attribute(name, value) {
      const raw = String(value);
      if (raw.includes("\0")) {
        const marker = "data-gt-literal-" + pending.length;
        pending.push({ name, raw, marker });
        return name + '="" ' + marker + '=""';
      }
      return name + '="' + escapeMarkup(raw).replace(/\r/g, "&#13;") + '"';
    }
    function apply(root) {
      for (const { name, raw, marker } of pending) {
        const element2 = root.querySelector("[" + marker + "]");
        if (!element2) throw Error("Missing literal attribute target.");
        element2.setAttribute(name, raw);
        element2.removeAttribute(marker);
      }
      pending.length = 0;
    }
    return { attribute, apply };
  }
  function parseSongStatusAction(value) {
    if (typeof value !== "string") return null;
    const split = value.lastIndexOf("|");
    const status2 = value.slice(split + 1);
    if (split < 0 || !["learning", "comfortable", "ready"].includes(status2)) return null;
    return { id: value.slice(0, split), status: status2 };
  }
  function findGoButton(root, value) {
    for (const element2 of root.querySelectorAll(".tgo[data-tgo]")) {
      if (element2.getAttribute("data-tgo") === value) return element2;
    }
    return null;
  }

  // src/ui/coaching-evidence.mjs
  var finite = (v) => Number.isFinite(v) && v >= 0;
  var list = (x) => Array.isArray(x) ? x : [];
  var copy = (v) => JSON.parse(JSON.stringify(v));
  var modes = ["normal", "short", "rest"];
  var timed = /* @__PURE__ */ new Set([
    "warmup",
    "pair",
    "engine",
    "sprint",
    "song",
    "ear",
    "theory",
    "corrective",
    "chord-drill",
    "rhythm-transition"
  ]);
  function dateOf(day2) {
    const d = allocationDay(day2);
    if (typeof d !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
    const t = /* @__PURE__ */ new Date(d + "T12:00:00Z");
    return Number.isFinite(+t) && t.toISOString().slice(0, 10) === d ? t : null;
  }
  function localReportDay(now) {
    const d = new Date(now);
    return allocationDay([d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-"));
  }
  var iso = (d) => d.toISOString().slice(0, 10);
  function reportPeriod(anchor, scope) {
    const day2 = dateOf(anchor);
    if (!day2 || !["daily", "weekly"].includes(scope)) throw Error("Choose a valid report date.");
    if (scope === "daily") return { from: iso(day2), until: iso(day2), days: [iso(day2)] };
    day2.setUTCDate(day2.getUTCDate() - (day2.getUTCDay() + 6) % 7);
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(day2);
      d.setUTCDate(d.getUTCDate() + i);
      return iso(d);
    });
    return { from: days[0], until: days[6], days };
  }
  var seconds = (r) => {
    for (const n of [r.allocationActiveMs, r.assessmentActiveMs]) if (finite(n)) return n / 1e3;
    return finite(r.secs) ? r.secs : null;
  };
  var optionalRow = (r) => !!(r.optionalPractice || r.extraSessionId || r.coachPurpose === "extra" || r.v7Extra);
  function group(r) {
    if (r.type === "warmup") {
      if (r.barreShape === "133211" || typeof r.head === "string" && /^Full F major\b/.test(r.head))
        return "full-f";
      if (typeof r.techId === "string" || typeof r.techId === "number") {
        const id2 = String(r.techId);
        if (/^\d+$/.test(id2) && WARMUPS[Number(id2)]) return "technique:" + id2;
      }
    }
    const track = activityTrack(r);
    if (r.type === "ear" || r.type === "theory")
      return "learning:" + (typeof track === "string" && ["rhythm", "pitch", "harmony", "fretboard", "song", "sol"].includes(track) ? track : "other");
    return timed.has(r.type) || ["free", "chord"].includes(r.type) ? r.type : "other";
  }
  function uniqueRows(rows) {
    const idCounts = /* @__PURE__ */ new Map();
    for (const r of rows)
      if (r.coachSessionId) idCounts.set(r.coachSessionId, (idCounts.get(r.coachSessionId) || 0) + 1);
    return rows.filter((r) => !r.coachSessionId || idCounts.get(r.coachSessionId) === 1);
  }
  function rosterSlots(roster) {
    const out = [...roster];
    for (let i = 0; i < roster.length - 1; i++) {
      const a = roster[i], b = roster[i + 1];
      if (a.type === "song" && b.type === "song" && a.song === b.song && a.seconds === 360 && b.seconds === 360)
        out.push({ ...a, id: a.id + "+" + b.id, seconds: 720, parts: [a.id, b.id] });
    }
    return out;
  }
  function plannedDay(state, day2, rows, today, currentMode, ambiguousRows, liveSchedule) {
    if (day2 === today && liveSchedule && finite(liveSchedule.assigned)) {
      const known2 = !ambiguousRows && !liveSchedule.unknown;
      return {
        planId: liveSchedule.planId,
        mode: currentMode,
        modeOptions: {},
        plannedSeconds: liveSchedule.assigned,
        resolvedSeconds: known2 ? liveSchedule.resolved : null,
        unresolvedSeconds: known2 ? liveSchedule.remaining : null,
        unusedResolvedSeconds: known2 ? liveSchedule.unused : null,
        matchedActualSeconds: known2 ? liveSchedule.completedActual : null,
        status: known2 ? "current-roster" : "partial-slot-evidence"
      };
    }
    const all = [state.coach?.plan, ...list(state.coach?.planHistory)].filter(
      (p2) => p2?.v === 2 && p2.days?.[day2] && p2.weekOf <= day2 && p2.until >= day2
    );
    const ids = [
      ...new Set(
        rows.filter((r) => r.coachTaskId && !optionalRow(r)).map((r) => r.coachPlanId).filter(Boolean)
      )
    ];
    const activePlan = all[0];
    const mode = day2 === today && modes.includes(currentMode) ? currentMode : allocationDay(state.dayMode?.day) === day2 && modes.includes(state.dayMode?.mode) ? state.dayMode.mode : null;
    const selected = ids.length === 1 ? all.filter((p2) => p2.id === ids[0]) : ids.length > 1 ? [] : all;
    const distinct = new Map(selected.map((p2) => [JSON.stringify(p2.days[day2]), p2]));
    const p = distinct.size === 1 ? selected[0] : day2 === today && ids.length === 0 ? activePlan : null;
    const options = p ? Object.fromEntries(
      modes.filter((m) => Array.isArray(p.days[day2][m])).map((m) => [
        m,
        p.days[day2][m].reduce((n, t) => n + (finite(t.seconds) ? t.seconds : 0), 0)
      ])
    ) : {};
    const roster = p && mode && p.days[day2][mode];
    const completed = rows.filter(
      (r) => r.coachTaskId && r.coachCompleted === true && !optionalRow(r)
    );
    const compatibleModes = p && completed.length ? modes.filter((m) => {
      const slots = Array.isArray(p.days[day2][m]) ? rosterSlots(p.days[day2][m]) : [];
      return completed.every(
        (r) => r.coachPlanId === p.id && r.coachTaskKey && slots.some((t) => r.coachTaskKey === signature(t) && matchesSlot(r, t, day2, p.id))
      );
    }) : [];
    const value = {
      planId: p?.id || null,
      compatibleModes,
      compatibleModeBudgetSeconds: compatibleModes.length === 1 ? options[compatibleModes[0]] : null,
      mode: mode || null,
      modeOptions: options,
      plannedSeconds: null,
      resolvedSeconds: null,
      unresolvedSeconds: null,
      unusedResolvedSeconds: null,
      matchedActualSeconds: null,
      status: "unavailable"
    };
    if (!Array.isArray(roster) || !finite(options[mode])) return value;
    const candidates = rosterSlots(roster);
    const used = /* @__PURE__ */ new Set();
    let resolved = 0, actual2 = 0, unused = 0, ambiguous = ambiguousRows;
    const consume = (t, n) => {
      const parts = t.parts || [t.id];
      if (parts.some((id2) => used.has(id2)) || n === null) {
        ambiguous = true;
        return;
      }
      parts.forEach((id2) => used.add(id2));
      resolved += t.seconds;
      actual2 += n;
      unused += Math.max(0, t.seconds - n);
    };
    for (const r of rows.filter(
      (r2) => r2.coachTaskId && r2.coachCompleted === true && !optionalRow(r2)
    )) {
      if (r.coachPlanId !== p.id || !r.coachTaskKey) {
        ambiguous = true;
        continue;
      }
      const found = candidates.filter(
        (t) => r.coachTaskKey === signature(t) && matchesSlot(r, t, day2, p.id)
      );
      if (found.length !== 1) {
        ambiguous = true;
        continue;
      }
      consume(found[0], seconds(r));
    }
    for (const t of roster) {
      if (restMatches(state, t, day2, signature(t), p.id)) consume(t, 0);
    }
    return {
      ...value,
      plannedSeconds: options[mode],
      status: ambiguous ? "partial-slot-evidence" : "recorded-mode-schedule",
      resolvedSeconds: ambiguous ? null : resolved,
      unresolvedSeconds: ambiguous ? null : Math.max(0, options[mode] - resolved),
      unusedResolvedSeconds: ambiguous ? null : unused,
      matchedActualSeconds: ambiguous ? null : actual2
    };
  }
  function buildCoachingReport(state, { anchor, scope, now = Date.now(), currentMode = null, liveSchedule = null }) {
    const period = reportPeriod(anchor, scope), today = localReportDay(now);
    if (period.from > today || allocationDay(anchor) > today)
      throw Error("Report date cannot be in the future.");
    const days = new Set(period.days.filter((d) => d <= today));
    const all = list(state.log).filter((r) => r && typeof r === "object" && !Array.isArray(r));
    const raw = all.filter((r) => days.has(allocationDay(r.dayKey)));
    const rows = uniqueRows(all).filter((r) => days.has(allocationDay(r.dayKey)));
    const daily2 = [...days].map((day2) => {
      const entries = rows.filter((r) => allocationDay(r.dayKey) === day2);
      const bySkill = /* @__PURE__ */ Object.create(null), totals2 = {
        loggedSeconds: 0,
        guidedSeconds: 0,
        optionalSeconds: 0,
        selfReportedFreeSeconds: 0,
        otherSeconds: 0,
        unknownDurationRows: 0,
        explicitActiveSeconds: 0,
        dedicatedSubdivisionSeconds: 0
      };
      for (const r of entries) {
        if (!timed.has(r.type) && r.type !== "free" && r.type !== "chord") continue;
        const n = seconds(r);
        if (n === null) {
          totals2.unknownDurationRows++;
          continue;
        }
        totals2.loggedSeconds += n;
        if (finite(r.allocationActiveMs) || finite(r.assessmentActiveMs))
          totals2.explicitActiveSeconds += n;
        if (r.type === "free") totals2.selfReportedFreeSeconds += n;
        else if (r.optionalPractice || r.extraSessionId || r.coachPurpose === "extra" || r.v7Extra)
          totals2.optionalSeconds += n;
        else if (r.coachSessionId && r.coachTaskId) totals2.guidedSeconds += n;
        else totals2.otherSeconds += n;
        if (dedicatedRow(state, r)) totals2.dedicatedSubdivisionSeconds += n;
        const k = group(r);
        bySkill[k] = (bySkill[k] || 0) + n;
      }
      return {
        day: day2,
        records: entries.length,
        ...totals2,
        bySkill,
        plan: plannedDay(
          state,
          day2,
          entries,
          today,
          currentMode,
          raw.some(
            (r) => allocationDay(r.dayKey) === day2 && !rows.includes(r) && r.coachTaskId && !optionalRow(r)
          ),
          liveSchedule
        )
      };
    });
    const loggedIds = new Set(all.map((r) => r.coachSessionId).filter(Boolean));
    const archiveSeen = /* @__PURE__ */ new Set();
    const abandonedListening = list(state.coach?.listeningArchive).filter((a) => {
      if (!a || !days.has(allocationDay(a.day)) || !a.id || loggedIds.has(a.id) || archiveSeen.has(a.id))
        return false;
      archiveSeen.add(a.id);
      return true;
    }).map((a) => ({
      id: a.id,
      day: allocationDay(a.day),
      assignment: a.assignment,
      reason: a.reason,
      activeSeconds: finite(a.actualMs) ? a.actualMs / 1e3 : null,
      track: a.allocationTrack || a.questionTrack || null,
      assessmentStatus: "archived-not-graded"
    }));
    const totals = daily2.reduce(
      (t, d) => {
        for (const k of [
          "loggedSeconds",
          "guidedSeconds",
          "optionalSeconds",
          "selfReportedFreeSeconds",
          "otherSeconds",
          "unknownDurationRows",
          "explicitActiveSeconds",
          "dedicatedSubdivisionSeconds"
        ])
          t[k] = (t[k] || 0) + d[k];
        for (const [k, n] of Object.entries(d.bySkill)) t.bySkill[k] = (t.bySkill[k] || 0) + n;
        return t;
      },
      { bySkill: /* @__PURE__ */ Object.create(null) }
    );
    const sumKnown = (key) => daily2.every((d) => finite(d.plan[key])) ? daily2.reduce((n, d) => n + d.plan[key], 0) : null;
    const approvedById = new Map(
      uniqueRows(all).filter((r) => r.coachSessionId).map((r) => [r.coachSessionId, r])
    );
    const interventions = correctionReassessments(all, now).filter(
      (r) => days.has(r.day) || [r.first, r.latest, r.delayed].some((x) => x && days.has(x.day))
    ).map((r) => {
      const source = approvedById.get(r.sessionId);
      return {
        ...r,
        interventionInPeriod: days.has(r.day),
        recipeId: source?.correctionRecipeId || null,
        reportedCause: source?.mistakeCause || null,
        reportedCauses: source?.mistakeCauses || [],
        outcome: source?.correctionOutcome || null
      };
    });
    const reportedCauses = /* @__PURE__ */ Object.create(null);
    const songEvidence = {
      legacyUnverifiedStages: 0,
      verifiedPlaybackStages: 0,
      unverifiedPlaybackStages: 0,
      nonRecordingStages: 0,
      playingSelfReports: 0,
      listeningSelfReports: 0,
      notAssessedStages: 0
    };
    for (const r of rows) {
      if (typeof r.mistakeCause === "string" && r.mistakeCause && r.mistakeCause !== "none")
        reportedCauses[r.mistakeCause] = (reportedCauses[r.mistakeCause] || 0) + 1;
      if (r.type !== "song") continue;
      for (const stage of list(r.stageReviews)) {
        if (!stage || stage.songTargetVersion !== 1) {
          songEvidence.legacyUnverifiedStages++;
          continue;
        }
        if (stage.playbackCoverage?.status === "verified") songEvidence.verifiedPlaybackStages++;
        else if (stage.playbackCoverage?.status === "not-applicable")
          songEvidence.nonRecordingStages++;
        else songEvidence.unverifiedPlaybackStages++;
        if (stage.performanceEvidence?.status === "self-report") {
          if (stage.performanceEvidence.scope === "playing") songEvidence.playingSelfReports++;
          else if (stage.performanceEvidence.scope === "listening/reflection")
            songEvidence.listeningSelfReports++;
        } else songEvidence.notAssessedStages++;
      }
    }
    const active = state.coach?.active;
    const currentAttempt = active && days.has(allocationDay(active.day)) && !loggedIds.has(active.id) ? {
      day: allocationDay(active.day),
      status: active.status,
      skill: active.task?.type || null,
      activeSeconds: finite(active.l72?.actualMs) ? active.l72.actualMs / 1e3 : finite(active.s71?.actualMs) ? active.s71.actualMs / 1e3 : null
    } : null;
    return copy({
      format: "guitar-trainer-coaching-report",
      version: 1,
      restorable: false,
      scope,
      period: {
        from: period.from,
        until: period.until,
        through: [...days].at(-1),
        partial: period.until > today
      },
      generatedAt: new Date(now).toISOString(),
      totals: {
        ...totals,
        records: rows.length,
        ambiguousDuplicateRows: raw.length - rows.length,
        plannedSeconds: sumKnown("plannedSeconds"),
        knownPlannedSeconds: daily2.filter((d) => finite(d.plan.plannedSeconds)).reduce((n, d) => n + d.plan.plannedSeconds, 0),
        knownPlannedDays: daily2.filter((d) => finite(d.plan.plannedSeconds)).length,
        resolvedSeconds: sumKnown("resolvedSeconds"),
        unresolvedSeconds: sumKnown("unresolvedSeconds"),
        unusedResolvedSeconds: sumKnown("unusedResolvedSeconds"),
        archivedListeningSeconds: abandonedListening.reduce((n, a) => n + (a.activeSeconds || 0), 0)
      },
      daily: daily2,
      assessments: summarizeAssessments(rows),
      interventions,
      reportedCauses,
      songEvidence,
      retention: {
        recordedPasses: rows.filter((r) => r.retentionPassed === true).length,
        records: rows.filter(
          (r) => r.retentionPassed === true || r.coachPurpose === "retention" || r.techPurpose === "retention"
        ).length
      },
      currentStatus: {
        asOf: today,
        streak: state.streak ?? null,
        unlockedKeys: list(state.coach?.unlockedKeys),
        skills: skillLifecycle(state, today, now)
      },
      currentAttempt,
      abandonedListening,
      records: raw,
      limitations: [
        "Logged durations include legacy recorded time and self-report; not all are verified active time.",
        "Historical mode or slot identity may be unavailable; null is unknown, not zero. Compatible modes are clues, not proof of the selected mode.",
        "Skill lifecycle is current at export, not a historical reconstruction. Reassessment may include later evidence as of export.",
        "Archive and active attempts are separate from completed logged totals. Duplicate session IDs excluded from metrics; raw period records retained.",
        "Not a restore file. No independent guitar-performance sensor."
      ]
    });
  }
  var skillLabel = (k) => {
    if (k === "full-f") return "Full F barre";
    if (k.startsWith("technique:")) return WARMUPS[Number(k.split(":")[1])]?.name || "Technique";
    if (k.startsWith("learning:")) return "Learning \xB7 " + k.slice(9);
    return {
      warmup: "Warm-ups",
      pair: "Chord switches",
      engine: "Rhythm engines",
      corrective: "Corrective practice",
      song: "Song practice",
      free: "Free practice",
      "chord-drill": "Chord drills",
      "rhythm-transition": "Rhythm transitions",
      chord: "Chord checks",
      sprint: "Switch-count sprint"
    }[k] || k;
  };
  var time = (v) => finite(v) ? Math.floor(Math.round(v) / 60) + "m " + Math.round(v) % 60 + "s" : "Unavailable";
  function coachingOverviewMarkup(r, enhanced = false) {
    const t = r.totals, a = r.assessments.totals;
    return '<div class="coach-section" data-gt-coaching-period="' + escapeMarkup(r.scope) + '"><strong>' + escapeMarkup(
      enhanced ? r.scope === "daily" ? "Day" : "Week" : r.scope === "daily" ? "Today" : "This week"
    ) + " \xB7 " + escapeMarkup(r.period.from) + (r.scope === "weekly" ? " to " + escapeMarkup(r.period.until) : "") + "</strong>" + (enhanced ? '<p class="coach-small">Recorded through ' + escapeMarkup(r.period.through) + '</p><div class="gt-period-metrics"><div><small>Logged</small><strong>' + time(t.loggedSeconds) + "</strong></div><div><small>Planned</small><strong>" + time(t.plannedSeconds) + "</strong></div><div><small>Records</small><strong>" + t.records + "</strong></div><div><small>Retention passes</small><strong>" + r.retention.recordedPasses + "</strong></div></div>" : "") + '<p class="coach-small">' + (enhanced ? "" : time(t.loggedSeconds) + " logged \xB7 " + time(t.plannedSeconds) + " planned") + (t.plannedSeconds === null && t.knownPlannedDays ? " (" + time(t.knownPlannedSeconds) + " across " + t.knownPlannedDays + " known days)" : "") + (r.period.partial ? " \xB7 week in progress" : "") + '</p><p class="coach-small">' + (enhanced ? "Assessment evidence: " : t.records + " records \xB7 ") + a.independent + " independent \xB7 " + a.assisted + " assisted \xB7 " + a.invalid + " invalid \xB7 " + a.unassessed + " not assessed \xB7 " + (enhanced ? a.legacy + " legacy \xB7 " + a.provisional + " provisional" : a.legacy + a.provisional) + " unverified</p>" + (enhanced && r.scope === "weekly" ? "<h3>Daily logged time</h3>" + r.daily.filter((d) => d.day <= r.period.through).map(
      (d) => '<div class="gt-day-line"><span>' + escapeMarkup(d.day.slice(5)) + '</span><span class="gt-day-track" aria-hidden="true"><span style="width:' + Math.round(
        100 * d.loggedSeconds / Math.max(1, ...r.daily.map((x) => x.loggedSeconds))
      ) + '%"></span></span><span>' + time(d.loggedSeconds) + "</span></div>"
    ).join("") : "") + '<details class="coach-details"><summary>Allocation and coaching evidence</summary><p class="coach-small">Guided ' + time(t.guidedSeconds) + " \xB7 optional " + time(t.optionalSeconds) + " \xB7 free self-report " + time(t.selfReportedFreeSeconds) + " \xB7 other " + time(t.otherSeconds) + "<br>Resolved " + time(t.resolvedSeconds) + " \xB7 unresolved " + time(t.unresolvedSeconds) + " \xB7 unused " + time(t.unusedResolvedSeconds) + "<br>Dedicated subdivision: " + time(t.dedicatedSubdivisionSeconds) + "<br>Archived listening (separate): " + time(t.archivedListeningSeconds) + "</p>" + Object.entries(t.bySkill).map(([k, n]) => '<p class="coach-small">' + escapeMarkup(skillLabel(k)) + " \xB7 " + time(n) + "</p>").join("") + (r.scope === "weekly" ? '<details class="coach-details"><summary>Daily breakdown</summary>' + r.daily.filter((d) => !enhanced || d.day <= r.period.through).map(
      (d) => '<p class="coach-small">' + escapeMarkup(d.day) + " \xB7 " + time(d.loggedSeconds) + " logged \xB7 " + time(d.plan.plannedSeconds) + " planned</p>"
    ).join("") + "</details>" : "") + '<p class="coach-small">' + r.interventions.length + " corrective comparisons \xB7 " + r.retention.recordedPasses + " recorded retention passes \xB7 " + r.currentStatus.skills.filter((s) => s.stage.endsWith("recommended")).length + (enhanced ? " skills need coach review (current status, not historical). Full details" : " skills need coach review. Full details") + " in coaching export.</p></details></div>";
  }
  function coachingReportText(r) {
    const t = r.totals, a = r.assessments.totals;
    return [
      "GUITAR TRAINER \u2014 COACHING REPORT (NOT A BACKUP)",
      r.period.from + " to " + r.period.until + " \xB7 recorded through " + r.period.through,
      "Logged " + time(t.loggedSeconds) + " | Planned " + time(t.plannedSeconds) + " | Resolved " + time(t.resolvedSeconds) + " | Unused " + time(t.unusedResolvedSeconds) + " | Unresolved " + time(t.unresolvedSeconds),
      ...r.daily.map(
        (d) => d.day + " \xB7 logged " + time(d.loggedSeconds) + " \xB7 planned " + time(d.plan.plannedSeconds) + " \xB7 " + d.plan.status
      ),
      "Allocation by skill:",
      ...Object.entries(t.bySkill).map(([k, n]) => skillLabel(k) + ": " + time(n)),
      "Assessment: " + JSON.stringify(a),
      "Assessment by track: " + JSON.stringify(r.assessments.tracks),
      "Recorded difficulty causes: " + JSON.stringify(r.reportedCauses),
      "Song evidence (coverage \u2260 guitar mastery): " + JSON.stringify(r.songEvidence),
      "Retention: " + JSON.stringify(r.retention),
      "Corrections and comparisons:",
      ...r.interventions.map((x) => JSON.stringify(x)),
      "Current skill lifecycle (as of " + r.currentStatus.asOf + "):",
      ...r.currentStatus.skills.map((x) => x.label + " \xB7 " + x.stage + " \xB7 " + x.reason),
      ...r.limitations
    ].join("\n");
  }

  // src/ui/management-layout.mjs
  function validReportDay(value) {
    const day2 = allocationDay(value);
    if (typeof day2 !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day2)) return null;
    const date = /* @__PURE__ */ new Date(day2 + "T12:00:00Z");
    return Number.isFinite(+date) && date.toISOString().slice(0, 10) === day2 ? day2 : null;
  }
  function shiftReportDay(day2, amount, max) {
    const normalized = validReportDay(day2);
    if (!normalized) return max;
    const date = /* @__PURE__ */ new Date(normalized + "T12:00:00Z");
    date.setUTCDate(date.getUTCDate() + amount);
    const shifted = date.toISOString().slice(0, 10);
    return shifted > max ? max : shifted;
  }
  function historyRecordDay(row) {
    return validReportDay(row.dayKey) || (Number.isFinite(row.ts) ? validReportDay(localReportDay(row.ts)) : null);
  }
  function filterHistoryRecords(rows, filter, now, isToday) {
    if (filter === "all") return rows.slice();
    if (filter === "today") return rows.filter((row) => isToday(row.ts));
    const today = localReportDay(now);
    if (filter === "recent") {
      const from = shiftReportDay(today, -6, today);
      return rows.filter((row) => {
        const day2 = historyRecordDay(row);
        return day2 && day2 >= from && day2 <= today;
      });
    }
    const date = typeof filter === "string" && filter.startsWith("date:") ? validReportDay(filter.slice(5)) : null;
    return date && date <= today ? rows.filter((row) => historyRecordDay(row) === date) : [];
  }
  function managementEnabled(doc) {
    return !!doc.head && doc.getElementById("gt-management-layout")?.tagName === "STYLE";
  }
  function node(doc, tag, text, className) {
    const el = doc.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function button(doc, text, attr, value, action) {
    const el = node(doc, "button", text, "coach-secondary");
    el.type = "button";
    el.setAttribute(attr, value);
    el.addEventListener("click", action);
    return el;
  }
  function selection(root, attribute, value) {
    root.querySelectorAll("[" + attribute + "]").forEach((el) => el.setAttribute("aria-pressed", String(el.getAttribute(attribute) === value)));
  }
  function mountManagementNavigation(doc) {
    if (!managementEnabled(doc) || doc.getElementById("gtProgressViews")) return;
    const progress = doc.querySelector("#progressDetails>.det-body");
    const more = doc.querySelector("#planDetails>.det-body");
    if (!progress || !more || !doc.getElementById("gtCoachingOverview")) return;
    const progressNav = node(doc, "div", "", "gt-management-tabs");
    progressNav.id = "gtProgressViews";
    const progressHeading = node(doc, "h2", "Progress", "gt-management-title");
    const selectProgress = (value) => {
      doc.body.dataset.gtProgressView = value;
      selection(progressNav, "data-gt-progress-view", value);
    };
    for (const [id2, label] of [
      ["overview", "Overview"],
      ["development", "Development"],
      ["history", "History"]
    ]) {
      progressNav.append(button(doc, label, "data-gt-progress-view", id2, () => selectProgress(id2)));
    }
    progress.prepend(progressHeading, progressNav);
    selectProgress("overview");
    const moreNav = node(doc, "div", "", "gt-management-directory");
    moreNav.id = "gtMoreDirectory";
    const title = node(doc, "h2", "More", "gt-management-title");
    const detailHead = node(doc, "div", "", "gt-management-detail-head");
    detailHead.dataset.gtMoreDetailHead = "";
    const heading = node(doc, "h3");
    heading.tabIndex = -1;
    const planStatus = doc.getElementById("planStatus");
    const planEdit = doc.getElementById("planText")?.closest("details");
    const panels = [
      ["plan", "Weekly plan", [planStatus, planEdit]],
      ["extras", "Extra lessons", [doc.getElementById("gtOptionalManager")]],
      ["reports", "Coaching reports", [doc.getElementById("gtCoachingExports")]],
      ["backup", "Backup and restore", [doc.getElementById("v61Utilities")]],
      ["reference", "Listening reference", [doc.getElementById("l72Spotify")]]
    ];
    const selectMore = (value, focus = true) => {
      if (more.dataset.gtMoreView === "reference" && value !== "reference")
        doc.getElementById("l72SpotifyBox")?.replaceChildren();
      more.dataset.gtMoreView = value;
      const priorRoute = moreNav.querySelector('[aria-pressed="true"]');
      selection(moreNav, "data-gt-more-view", value);
      const selected = panels.find(([id2]) => id2 === value);
      heading.textContent = selected?.[1] || "";
      if (selected) {
        for (const panel of selected[2]) if (panel?.tagName === "DETAILS") panel.open = true;
        if (focus) focusDestination(heading);
      } else if (focus) {
        focusDestination(priorRoute || moreNav.querySelector("button"));
      }
    };
    detailHead.append(
      button(doc, "\u2039 All management", "data-gt-more-home", "1", () => selectMore("directory")),
      heading
    );
    for (const [id2, label, elements] of panels) {
      if (!elements.every(Boolean)) continue;
      for (const panel of elements) panel.dataset.gtMorePanel = id2;
      moreNav.append(button(doc, label, "data-gt-more-view", id2, () => selectMore(id2)));
    }
    more.prepend(title, moreNav, detailHead);
    selectMore("directory", false);
    const exportPanel = doc.getElementById("gtCoachingExports");
    const date = doc.getElementById("gtCoachingDate");
    if (exportPanel && date) {
      const modes2 = node(doc, "div", "", "gt-management-tabs");
      modes2.id = "gtReportExportModes";
      const period = node(doc, "p", "", "coach-small");
      period.id = "gtExportPeriod";
      const select = (scope) => {
        exportPanel.dataset.gtExportScope = scope;
        selection(modes2, "data-gt-export-scope", scope);
        const anchor = validReportDay(date.value);
        if (!anchor) {
          period.textContent = "Choose a valid report date.";
          return;
        }
        if (scope === "daily") period.textContent = "Report for " + anchor;
        else {
          const d = /* @__PURE__ */ new Date(anchor + "T12:00:00Z");
          const from = shiftReportDay(anchor, -((d.getUTCDay() + 6) % 7), "9999-12-31");
          period.textContent = from + " to " + shiftReportDay(from, 6, "9999-12-31");
        }
      };
      for (const [id2, label] of [
        ["daily", "Daily"],
        ["weekly", "Weekly"]
      ]) {
        modes2.append(button(doc, label, "data-gt-export-scope", id2, () => select(id2)));
      }
      date.closest("label")?.after(modes2, period);
      date.addEventListener("change", () => select(exportPanel.dataset.gtExportScope));
      select("weekly");
    }
  }
  function rememberedDisclosures(root) {
    const result2 = /* @__PURE__ */ new Map();
    for (const el of root.querySelectorAll("details[data-gt-disclosure-key]")) {
      result2.set(el.dataset.gtDisclosureKey, el.open);
    }
    return result2;
  }
  function organizeDevelopment(doc, root, selected, open, select) {
    if (!managementEnabled(doc)) return;
    const legacy = [...root.children].find((el) => el.tagName === "DETAILS");
    const top = root.firstElementChild;
    if (!top) return;
    root.dataset.gtDevelopmentView = selected;
    const directory = node(doc, "div", "", "gt-management-directory");
    directory.dataset.gtDevelopmentDirectory = "";
    const categories = [
      ["switches", "Chord switches"],
      ["technique", "Technique and picking"],
      ["musical", "Songs and full F"],
      ["listening", "Listening assessments"],
      ["lifecycle", "Skill lifecycle and retention"],
      ["corrections", "Corrective reassessment"],
      ["reports", "Rhythm, recent and legacy reports"]
    ];
    function tag(el, cat) {
      el.dataset.gtDevPanel = cat;
    }
    const heading = top.querySelector("h3");
    if (heading) {
      const group2 = node(doc, "details", "", "gt-development-disclosure");
      group2.dataset.gtDevWrap = "1";
      tag(group2, "switches");
      group2.append(node(doc, "summary", heading.textContent));
      const rows = [heading, ...top.querySelectorAll(".u73-progress-row")];
      heading.before(group2);
      group2.append(...rows);
    }
    for (const el of [...root.children]) {
      if (el === top || el === legacy) continue;
      if (el.querySelector("[data-gt-skill-lifecycle]")) tag(el, "lifecycle");
      else if (el.querySelector("[data-gt-correction-reassessment]")) tag(el, "corrections");
      else tag(el, "reports");
    }
    if (legacy) {
      legacy.dataset.gtDevReportContainer = "1";
      legacy.open = true;
      for (const el of [...legacy.children]) {
        if (el.tagName === "SUMMARY") continue;
        const title = el.querySelector("h2")?.textContent || el.textContent;
        if (el.classList.contains("coach-progress-card")) {
          const wrap = node(doc, "details", "", "gt-development-disclosure");
          wrap.dataset.gtDevWrap = "1";
          tag(wrap, "switches");
          wrap.append(
            node(doc, "summary", el.querySelector("strong")?.textContent || "Chord transition")
          );
          el.before(wrap);
          wrap.append(el);
        } else if (el.tagName === "H3") tag(el, "switches");
        else if (title.startsWith("Technique curriculum")) tag(el, "technique");
        else if (title.startsWith("Musical and barre") || title.startsWith("Latest stage reviews"))
          tag(el, "musical");
        else if (title.startsWith("Listening assessments")) tag(el, "listening");
        else tag(el, "reports");
      }
    }
    const detailHeading = node(doc, "h3", "", "gt-management-title");
    detailHeading.tabIndex = -1;
    detailHeading.dataset.gtDevelopmentTitle = "";
    const back = button(
      doc,
      "\u2039 All development",
      "data-gt-development-home",
      "1",
      () => change("directory")
    );
    function change(value, focus = true) {
      const previous = root.dataset.gtDevelopmentView;
      select(value);
      root.dataset.gtDevelopmentView = value;
      selection(directory, "data-gt-dev-view", value);
      detailHeading.textContent = categories.find(([id2]) => id2 === value)?.[1] || "";
      if (focus && value !== "directory") focusDestination(detailHeading);
      else if (focus) {
        const prior = [...directory.querySelectorAll("button")].find(
          (el) => el.dataset.gtDevView === previous
        );
        focusDestination(prior || directory.querySelector("button"));
      }
    }
    for (const [id2, label] of categories) {
      if (root.querySelector('[data-gt-dev-panel="' + id2 + '"]')) {
        directory.append(button(doc, label, "data-gt-dev-view", id2, () => change(id2)));
      }
    }
    top.after(directory, back, detailHeading);
    const counts = /* @__PURE__ */ new Map();
    for (const el of root.querySelectorAll("details")) {
      if (el === legacy) continue;
      const title = el.querySelector("summary")?.textContent || "";
      const n = counts.get(title) || 0;
      counts.set(title, n + 1);
      const key = title + "|" + n;
      el.dataset.gtDisclosureKey = key;
      if (open.has(key)) el.open = open.get(key);
    }
    const exists = selected === "directory" || root.querySelector('[data-gt-dev-panel="' + selected + '"]');
    change(exists ? selected : "directory", false);
  }
  var css2 = String.raw`
body[data-u73-view="progress"] .wrap,body[data-u73-view="more"] .wrap {max-width:1100px}
body[data-u73-view="progress"] #progressDetails,body[data-u73-view="progress"] #historyDetails,body[data-u73-view="more"] #planDetails {border:0;background:transparent;overflow:visible}
body[data-u73-view="progress"] #progressDetails>summary,body[data-u73-view="progress"] #historyDetails>summary,body[data-u73-view="more"] #planDetails>summary {display:none}
body[data-u73-view="progress"] #progressDetails>.det-body,body[data-u73-view="progress"] #historyDetails>.det-body,body[data-u73-view="more"] #planDetails>.det-body {padding:0;min-width:0}
.gt-management-title {font-size:22px;margin:8px 0}
.gt-management-tabs {display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.gt-management-tabs button {flex:1;min-width:0;font-size:14px;min-height:44px;padding:8px;white-space:normal}
.gt-management-tabs button[aria-pressed="true"],.gt-management-directory button[aria-pressed="true"] {background:#30574f;border-color:#4fbfa0;color:#e8eef0}
.gt-management-directory {display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin:8px 0}
.gt-management-directory button {min-height:48px;text-align:left;font-size:15px;white-space:normal;padding:12px}
body[data-u73-view="progress"][data-gt-progress-view="overview"] #weekBody,
body[data-u73-view="progress"][data-gt-progress-view="development"] #gtCoachingOverview,
body[data-u73-view="progress"][data-gt-progress-view="history"] #gtCoachingOverview,
body[data-u73-view="progress"][data-gt-progress-view="history"] #weekBody,
body[data-u73-view="progress"]:not([data-gt-progress-view="history"]) #historyDetails {display:none}
#gtCoachingOverview,#weekBody,#logBody,#planDetails {min-width:0;overflow-wrap:anywhere}
#gtCoachingOverview .coach-section,#weekBody .coach-section,#weekBody .coach-card,#weekBody .coach-progress-card {min-width:0;max-width:100%;padding:12px;margin:0 0 12px;border-radius:12px}
#gtCoachingOverview .coach-small,#weekBody .coach-small,#planDetails .coach-small {font-size:14px;line-height:1.5}
#gtCoachingOverview details,#weekBody details {min-width:0;border:0;border-top:1px solid var(--line);background:transparent;border-radius:0;margin:0;padding:0;overflow:visible}
#gtCoachingOverview summary,#weekBody summary,#logBody summary {min-height:44px;padding:10px 4px;cursor:pointer;font-size:15px;overflow-wrap:anywhere;white-space:normal}
#gtCoachingOverview [data-gt-coaching-period] {display:none}
#gtCoachingOverview[data-gt-period="daily"] [data-gt-coaching-period="daily"],#gtCoachingOverview[data-gt-period="weekly"] [data-gt-coaching-period="weekly"] {display:block}
#gtOverviewControls input,#gtHistoryDate {min-height:44px;max-width:100%;width:100%;font-size:16px;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px}
#gtOverviewControls .gt-period-actions {display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0}
#gtOverviewControls .gt-period-actions button {min-height:44px}
.gt-period-metrics {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.gt-period-metrics>div {background:#1a252b;border:1px solid var(--line);padding:10px;border-radius:10px;min-width:0}
.gt-period-metrics strong {display:block;font-size:21px;line-height:1.35}
.gt-period-metrics small {font-size:13px}
.gt-day-line {display:grid;grid-template-columns:minmax(66px,1fr) minmax(38px,2fr) auto;gap:8px;align-items:center;font-size:13px;margin:6px 0}
.gt-day-track {height:9px;border-radius:4px;background:#304047;overflow:hidden}
.gt-day-track>span {display:block;height:100%;background:#4fbfa0}
#weekBody {display:block;columns:auto}
#weekBody [data-gt-dev-panel],#weekBody [data-gt-development-home],#weekBody [data-gt-development-title],#weekBody [data-gt-dev-report-container] {display:none}
#weekBody[data-gt-development-view]:not([data-gt-development-view="directory"]) [data-gt-development-home],#weekBody[data-gt-development-view]:not([data-gt-development-view="directory"]) [data-gt-development-title],#weekBody[data-gt-development-view]:not([data-gt-development-view="directory"]) [data-gt-dev-report-container] {display:block}
#weekBody [data-gt-dev-report-container]>summary,#weekBody [data-gt-dev-wrap]>.coach-progress-card>strong {display:none}
#weekBody [data-gt-dev-wrap]>.coach-progress-card {padding:4px 0;border:0;background:transparent}
#weekBody [data-gt-dev-wrap]>h3 {display:none}
#weekBody [data-gt-dev-report-container] {border:0}
#weekBody[data-gt-development-view="switches"] [data-gt-dev-panel="switches"],#weekBody[data-gt-development-view="technique"] [data-gt-dev-panel="technique"],#weekBody[data-gt-development-view="musical"] [data-gt-dev-panel="musical"],#weekBody[data-gt-development-view="listening"] [data-gt-dev-panel="listening"],#weekBody[data-gt-development-view="lifecycle"] [data-gt-dev-panel="lifecycle"],#weekBody[data-gt-development-view="corrections"] [data-gt-dev-panel="corrections"],#weekBody[data-gt-development-view="reports"] [data-gt-dev-panel="reports"] {display:block}
#weekBody [data-gt-dev-report-container]>[data-gt-dev-panel] {margin-bottom:12px}
#weekBody .coach-metrics {grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px}
#weekBody .coach-metric b {font-size:19px;overflow-wrap:anywhere}
#logBody .logday {border-radius:10px;overflow:visible}
#logBody .logday-head {min-height:44px;gap:8px;flex-wrap:wrap}
#logBody .logday-date,#logBody .logday-sum {white-space:normal;min-width:0}
#logBody .logday-body {padding:0 6px}
#logBody [data-gt-history-session] {border:0;border-bottom:1px solid var(--line);margin:0;padding:0}
#logBody [data-gt-history-session] .logrow {display:flex;flex-wrap:wrap;gap:6px;border:0;padding:4px 0}
#logBody [data-gt-history-session] .logrow .k,#logBody [data-gt-history-session] .logrow .m {flex:1 1 120px;min-width:0;white-space:normal;overflow-wrap:anywhere}
#logBody [data-gt-history-session] p {font-size:14px;line-height:1.5;margin:6px 0}
#historyDetails .logtabs {display:flex;flex-wrap:wrap;gap:6px}
#historyDetails .logtabs button {min-height:44px;flex:1;font-size:14px}
#gtHistoryDateLabel {display:block;margin:8px 0}
#planDetails .det-body {display:block}
#planDetails [data-gt-more-panel],#planDetails [data-gt-more-detail-head] {display:none}
#planDetails [data-gt-more-panel] {min-width:0;max-width:100%;margin:8px 0;padding:12px;border-radius:12px;overflow:visible}
#planDetails #planStatus {padding:8px 12px}
#planDetails [data-gt-more-panel]>summary {display:none}
#planDetails [data-gt-more-detail-head] h3 {font-size:20px;margin:8px 0}
#planDetails [data-gt-more-view]:not([data-gt-more-view="directory"]) [data-gt-more-detail-head] {display:block}
#planDetails [data-gt-more-view="plan"] [data-gt-more-panel="plan"],#planDetails [data-gt-more-view="extras"] [data-gt-more-panel="extras"],#planDetails [data-gt-more-view="reports"] [data-gt-more-panel="reports"],#planDetails [data-gt-more-view="backup"] [data-gt-more-panel="backup"],#planDetails [data-gt-more-view="reference"] [data-gt-more-panel="reference"] {display:block}
#planDetails input:not([type="hidden"]),#planDetails select,#planDetails textarea {max-width:100%;min-width:0;font-size:16px}
#planDetails button {min-height:44px;white-space:normal}
#planDetails .coach-actions,#planDetails .formbtns {flex-wrap:wrap;gap:8px}
#planDetails .coach-actions>* ,#planDetails .formbtns>* {min-width:0}
#planDetails #l72SpotifyBox iframe {max-width:100%}
#gtCoachingExports[data-gt-export-scope="daily"] #gtWeeklyExport,#gtCoachingExports[data-gt-export-scope="daily"] #gtWeeklyText,#gtCoachingExports[data-gt-export-scope="weekly"] #gtDailyExport {display:none}
@media(max-width:767px) {
  #planDetails [data-gt-more-view]:not([data-gt-more-view="directory"]) #gtMoreDirectory,#weekBody[data-gt-development-view]:not([data-gt-development-view="directory"]) [data-gt-development-directory] {display:none}
}
@media(min-width:768px) {
  body[data-u73-view="more"] #planDetails>.det-body,#weekBody[data-gt-development-view] {display:grid;grid-template-columns:minmax(180px,1fr) minmax(0,2fr);gap:12px;align-items:start}
  #planDetails .gt-management-title,#weekBody>.coach-card {grid-column:1/-1}
  #gtMoreDirectory,#weekBody [data-gt-development-directory] {grid-column:1;grid-row:2/span 6}
  #planDetails [data-gt-more-panel],#planDetails [data-gt-more-detail-head],#weekBody [data-gt-dev-report-container],#weekBody>[data-gt-dev-panel],#weekBody [data-gt-development-title] {grid-column:2;min-width:0}
  #planDetails [data-gt-more-home],#weekBody [data-gt-development-home] {display:none!important}
  .coach-nav {max-width:900px;margin-inline:auto}
  .coach-nav button {max-width:160px;font-size:13px}
}
`;
  function installManagementLayout(doc) {
    if (!doc.head || managementEnabled(doc)) return;
    const style = doc.createElement("style");
    style.id = "gt-management-layout";
    style.textContent = css2;
    doc.head.append(style);
  }

  // src/ui/library-layout.mjs
  function songLibraryEvidence(log, songId) {
    const sessions = log.filter((e) => e.songId === songId && e.coachSessionId && e.timedPractice);
    let legacyPasses = 0;
    let verified = 0;
    let unverified = 0;
    let structured2 = 0;
    let playbackStages = 0;
    const targets = [];
    const recent = sessions.slice().sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0)).slice(0, 7).map((session) => ({
      day: session.dayKey || session.date || "Date unavailable",
      seconds: Number.isFinite(session.secs) && session.secs >= 0 ? session.secs : null,
      interrupted: !!session.interrupted,
      scope: session.arrangementScope === "playable" ? "Playable arrangement" : null
    }));
    for (const session of sessions) {
      const reviews = Array.isArray(session.stageReviews) ? session.stageReviews : [];
      if (!reviews.some((r) => r?.songTargetVersion === 1)) {
        const passes = Number(session.recordingPasses);
        if (Number.isFinite(passes) && passes > 0) legacyPasses += passes;
      }
      for (const target2 of Array.isArray(session.songCorrectionRecommendations) ? session.songCorrectionRecommendations : []) {
        const label = targetLabel(target2);
        if (label && !targets.includes(label)) targets.push(label);
      }
      for (const review of reviews) {
        if (review?.songTargetVersion !== 1) continue;
        structured2++;
        if (review.playbackCoverage?.status !== "not-applicable") {
          playbackStages++;
          if (review.playbackCoverage?.status === "verified") verified++;
          else unverified++;
        }
        for (const target2 of Array.isArray(review.songTargets) ? review.songTargets : []) {
          const label = targetLabel(target2);
          if (label && !targets.includes(label)) targets.push(label);
        }
      }
    }
    return {
      sessions: sessions.length,
      legacyPasses,
      verified,
      unverified,
      structured: structured2,
      playbackStages,
      targets,
      recent
    };
  }
  function element(doc, tag, text, className) {
    const node2 = doc.createElement(tag);
    if (text) node2.textContent = text;
    if (className) node2.className = className;
    return node2;
  }
  function presentSongCard(doc, card, evidence2, openSections, toggle) {
    card.dataset.gtSongCard = "";
    const head = card.querySelector(".song-head");
    const status2 = head.querySelector(".song-status");
    status2.title = "Self-reported confidence, not verified mastery";
    status2.textContent = "Self-rated: " + status2.textContent;
    const button2 = element(doc, "button", "View song details", "coach-secondary coach-full");
    button2.type = "button";
    button2.dataset.gtSongOpen = "";
    button2.setAttribute("aria-expanded", "false");
    button2.addEventListener("click", toggle);
    card.append(button2);
    const detail = element(doc, "div", "", "gt-song-detail");
    card.append(detail);
    function section(id2, title, nodes) {
      const items = nodes.filter(Boolean);
      if (!items.length) return;
      const group2 = element(doc, "details", "", "gt-library-section");
      group2.dataset.gtSongSection = id2;
      group2.open = openSections.includes(id2);
      group2.append(element(doc, "summary", title), ...items);
      detail.append(group2);
    }
    const panel = card.querySelector(".v7-song-panel");
    const launch = card.querySelector("[data-v7-song]");
    if (launch) {
      launch.textContent = "Open guided practice";
      detail.append(launch);
      if (launch.disabled) {
        detail.append(
          element(
            doc,
            "p",
            "Complete Today and resolve active practice or recovery restrictions first.",
            "coach-small"
          )
        );
      }
    }
    section("info", "Song information", [card.querySelector(".song-meta")]);
    if (panel) {
      const chart = panel.querySelector("details");
      if (chart) {
        const title = element(doc, "h4", chart.querySelector("summary").textContent);
        chart.replaceWith(title, ...[...chart.children].filter((n) => n.tagName !== "SUMMARY"));
      }
      section("arrangement", "Arrangement & reference", [panel]);
    }
    const report = element(doc, "div", "", "gt-song-evidence");
    report.append(
      element(doc, "p", evidence2.sessions + " timed guided sessions"),
      element(doc, "p", evidence2.legacyPasses + " legacy recorded passes (not playback-verified)"),
      element(
        doc,
        "p",
        evidence2.playbackStages ? evidence2.verified + " verified playback stages \xB7 " + evidence2.unverified + " unverified" : evidence2.structured ? "No recording stages assessed in structured reviews" : "Structured playback evidence unavailable"
      ),
      element(doc, "p", "Playback coverage is not independent playing assessment.", "coach-small")
    );
    if (evidence2.recent.length) {
      report.append(element(doc, "h4", "Recent logged sessions (up to 7)"));
      const recent = element(doc, "ul");
      for (const session of evidence2.recent) {
        const duration = session.seconds === null ? "Duration unavailable" : Math.floor(session.seconds / 60) + " min " + Math.floor(session.seconds % 60) + " sec";
        recent.append(
          element(
            doc,
            "li",
            [session.day, duration, session.scope, session.interrupted ? "Interrupted" : null].filter(Boolean).join(" \xB7 ")
          )
        );
      }
      report.append(recent, element(doc, "p", "Full dated records are in Progress.", "coach-small"));
    }
    section("history", "Practice history & evidence", [report]);
    if (evidence2.targets.length) {
      const list2 = element(doc, "ul");
      for (const target2 of evidence2.targets) {
        list2.append(element(doc, "li", target2));
      }
      section("targets", "Reported practice difficulties", [list2]);
    }
    const counts = card.querySelector(".song-count-txt");
    if (counts) counts.append(element(doc, "small", "Legacy run counts: manual + recorded passes."));
    section("assessment", "Personal assessment & run counts", [
      card.querySelector(".song-practice"),
      card.querySelector(".song-marks"),
      card.querySelector(".song-status-set")
    ]);
    section("manage", "Manage song", [card.querySelector(".song-actions")]);
  }
  var css3 = String.raw`
body[data-u73-view="skills"]:has(#u73Library:not([hidden])) .wrap,
body[data-u73-view="songs"] .wrap {max-width:1100px}
#u73Library,#songsBody {min-width:0;overflow-wrap:anywhere}
#u73Library .u73-heading {font-size:24px}
#u73Library .u73-tabs {display:grid;grid-template-columns:1fr;gap:6px;margin:0}
#u73Library .u73-tabs button {min-height:48px;text-align:left;padding:12px;font-size:15px;white-space:normal}
#u73Library .u73-tabs button[aria-pressed="true"] {border-color:#4fbfa0}
#u73Library [data-gt-skill-detail] {min-width:0;display:grid;gap:8px;align-content:start}
#u73Library [data-gt-skill-detail] h3 {font-size:20px;margin:0}
#u73Library .u73-group {overflow:visible;margin:0;border:0;border-top:1px solid var(--line);border-radius:0;background:transparent;padding:0;min-width:0}
#u73Library .u73-group>summary,#songsBody .gt-library-section>summary {min-height:44px;padding:12px 4px;font-size:15px;font-weight:600;white-space:normal;cursor:pointer;overflow-wrap:anywhere}
#u73Library .u73-group>summary {display:list-item}
#u73Library .u73-group>summary small {display:block;font-size:13px;margin-left:14px}
#u73Library .u73-group>.u73-row {width:100%;margin:0}
#u73Library .u73-row {min-height:48px;border-width:0 0 1px;border-radius:0;margin:0;padding:10px 4px;text-align:left;gap:8px;min-width:0;white-space:normal;background:transparent}
#u73Library .u73-row strong {font-size:15px}
#u73Library .u73-row small {font-size:13px;white-space:normal}
#u73Library .u73-row span:first-child {min-width:0}
#u73Library .coach-card {min-width:0;padding:12px;overflow:visible}
#u73Library .coach-chord svg {max-width:100%;height:auto}
#u73Library .coach-chord {max-width:220px;min-width:0}
#u73Library .coach-chord svg {width:100%;max-width:180px}
#u73Library button,#songsBody button,#songsBody input,#addSongBtn {min-height:44px;white-space:normal}
#u73Library button:focus-visible,#songsBody button:focus-visible,#songsBody summary:focus-visible,#u73Library summary:focus-visible {outline:2px solid #4fbfa0;outline-offset:2px}
#u73Library #x734Panel {grid-column:1/-1;min-width:0;margin:0 0 12px}
#u73Library #x734Panel p {font-size:14px}
#songsBody {display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
#songsBody .song-card {margin:0;padding:14px;min-width:0;background:#1a252b}
#songsBody .song-card .song-head {flex-wrap:wrap;gap:8px}
#songsBody .song-name {font-size:18px;overflow-wrap:anywhere}
#songsBody .song-status {font-size:12px;white-space:normal;text-transform:none}
#songsBody .song-key,#songsBody .song-meta,#songsBody .song-chords,#songsBody .coach-small {font-size:14px;line-height:1.5}
#songsBody [data-gt-song-open] {margin-top:10px;text-align:left}
#songsBody [data-gt-song-expanded="false"] .gt-song-detail {display:none}
#songsBody .gt-song-detail {display:grid;gap:8px;margin-top:12px;min-width:0}
#songsBody .gt-library-section {border:0;border-top:1px solid var(--line);padding:0;margin:0;min-width:0}
#songsBody .gt-library-section[open] {padding-bottom:8px}
#songsBody .gt-song-evidence p {font-size:14px;line-height:1.5;margin:8px 0}
#songsBody .gt-library-section ul {padding-left:22px;margin:4px 0}
#songsBody .gt-library-section li {font-size:14px;line-height:1.5;margin:6px 0}
#songsBody .v7-song-panel {border:0;background:transparent;padding:0;margin:0}
#songsBody .song-practice,#songsBody .song-status-set,#songsBody .song-actions {flex-wrap:wrap;gap:8px}
#songsBody .song-count-txt small {display:block;font-size:12px}
#songsBody .song-mini,#songsBody .song-status-set button {font-size:13px}
#songsBody .song-form {grid-column:1/-1;min-width:0;margin:0}
#songsBody .song-form .row2 {flex-wrap:wrap}
#songsBody .song-form .row2>div {min-width:110px}
#songsBody .song-form label {font-size:13px}
#songsBody .song-form .status-pick {flex-wrap:wrap}
#songsBody .song-total {grid-column:1/-1;margin:0;text-align:left}
#songsBody[data-gt-song-form="true"]>.song-card,#songsBody[data-gt-song-form="true"]>.song-total {display:none}
@media(max-width:767px) {
  #u73Library[data-gt-skills-directory="true"] [data-gt-skill-detail] {display:none}
  #u73Library[data-gt-skills-directory="false"] .u73-tabs {display:none}
}
@media(min-width:768px) {
  #u73Library[data-gt-skills-directory]:has([data-gt-skill-detail]) {display:grid;grid-template-columns:minmax(180px,1fr) minmax(0,2fr);gap:14px;align-items:start}
  #u73Library[hidden] {display:none}
  #u73Library[data-gt-skills-directory]>h2,#u73Library[data-gt-skills-directory]>p {grid-column:1/-1}
  #u73Library .gt-library-back {display:none}
  #songsBody {grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
  #songsBody [data-gt-song-expanded="true"] {grid-column:1/-1}
}
`;
  function installLibraryLayout(doc) {
    if (!doc.head) return;
    if (doc.getElementById("gt-library-layout")) return;
    const style = doc.createElement("style");
    style.id = "gt-library-layout";
    style.textContent = css3;
    doc.head.append(style);
  }

  // src/ui/practice-difficulties.mjs
  var countedKinds = /* @__PURE__ */ new Set(["pair", "engine", "warmup", "rhythm-transition"]);
  var aliases = {
    timing: "timing",
    fretting: "clarity",
    strumming: "strumming",
    wrong: "wrong-chord",
    pressure: "pressure",
    unknown: "unknown",
    "pattern-change": "pattern-change",
    dynamics: "dynamics"
  };
  function directChoices(kind) {
    return kind === "rhythm-transition" ? [...CAUSE_DETAILS, ...RHYTHM_CAUSE_DETAILS] : CAUSE_DETAILS;
  }
  function directDraft(kind, draft) {
    const allowed = new Set(directChoices(kind).map(([id2]) => id2));
    const details = mixedDetails(draft);
    const selected = details.mistakeCauses || (aliases[draft.cause] ? [aliases[draft.cause]] : []);
    const mistakeCauses = selected.filter((id2) => allowed.has(id2));
    return {
      mistakeCauses,
      primaryCause: mistakeCauses.includes(details.primaryCause) ? details.primaryCause : ""
    };
  }
  function directResult(kind, draft, values) {
    if (!draft.lost && draft.count === 0) return { cause: "none" };
    if (!draft.lost && !(draft.count > 0)) return { cause: "" };
    const details = directDraft(kind, values);
    const ids = details.mistakeCauses;
    if (!ids.length) return { cause: draft.lost ? "unknown" : "" };
    const single = ids.length === 1 ? ids[0] : "";
    const legacy = Object.entries(aliases).find(([, id2]) => id2 === single)?.[0];
    if (legacy && (legacy !== "pressure" || kind === "rhythm-transition") && (legacy !== "fretting" || kind !== "rhythm-transition"))
      return { cause: legacy };
    return { cause: "mixed", ...mixedDetails(details) };
  }
  function directMarkup(kind, draft) {
    const { mistakeCauses, primaryCause } = directDraft(kind, draft);
    const choices = directChoices(kind).map(([id2, label]) => [
      id2,
      id2 === "wrong-chord" ? "Wrong chord / note / shape" : label
    ]);
    return '<fieldset class="cr-mixed-causes gt-difficulty-list" data-gt-direct-causes><legend>Which difficulties occurred?</legend><p class="coach-small">Select all that apply. Keep one total mistake count.</p>' + choices.map(
      ([id2, label]) => '<label class="coach-check"><input type="checkbox" data-cr-detail="' + id2 + '"' + (mistakeCauses.includes(id2) ? " checked" : "") + "> " + label + "</label>"
    ).join("") + '<label class="coach-label">Main issue to isolate (optional)<select class="cr-primary-cause"><option value="">Not sure / no main issue</option>' + choices.map(
      ([id2, label]) => '<option value="' + id2 + '"' + (id2 === primaryCause ? " selected" : "") + (mistakeCauses.includes(id2) ? "" : " disabled") + ">" + label + "</option>"
    ).join("") + "</select></label></fieldset>";
  }
  function readDirectChoices(form, draft) {
    const group2 = form.querySelector("[data-gt-direct-causes]");
    if (!group2) return null;
    return directResult(form.dataset.crKind, draft, {
      mistakeCauses: [...group2.querySelectorAll("[data-cr-detail]:checked")].map(
        (el) => el.dataset.crDetail
      ),
      primaryCause: group2.querySelector(".cr-primary-cause")?.value
    });
  }
  function syncDirectChoices(form, draft) {
    const group2 = form.querySelector("[data-gt-direct-causes]");
    if (!group2) return false;
    const show = draft.lost || draft.count > 0;
    group2.hidden = !show;
    const cause = form.querySelector(".cr-cause");
    if (cause) cause.value = draft.cause;
    const checked = [...group2.querySelectorAll("[data-cr-detail]:checked")];
    if (!draft.lost && draft.count === 0) checked.forEach((el) => el.checked = false);
    const selected = new Set(
      (!draft.lost && draft.count === 0 ? [] : checked).map((el) => el.dataset.crDetail)
    );
    const primary = group2.querySelector(".cr-primary-cause");
    for (const option of primary.options)
      option.disabled = !!option.value && !selected.has(option.value);
    if (primary.value && !selected.has(primary.value)) primary.value = "";
    return true;
  }
  function mountDirectChoices(form) {
    if (!form || !countedKinds.has(form.dataset.crKind) || form.dataset.crExtra) return;
    if (form.querySelector("[data-gt-direct-causes]")) return;
    const cause = form.querySelector(".cr-cause");
    const count = form.querySelector(".cr-count");
    if (!cause || !count) return;
    const previous = form.querySelector(".cr-mixed-causes");
    const draft = {
      cause: cause.value,
      mistakeCauses: previous ? [...previous.querySelectorAll("[data-cr-detail]:checked")].map((el) => el.dataset.crDetail) : void 0,
      primaryCause: previous?.querySelector(".cr-primary-cause")?.value
    };
    previous?.remove();
    cause.insertAdjacentHTML("afterend", directMarkup(form.dataset.crKind, draft));
    form.dataset.gtDirectDifficulties = "1";
    const lost = !!form.querySelector(".cr-lost")?.checked;
    const value = count.value.trim() === "" ? null : Number(count.value);
    syncDirectChoices(form, {
      count: value,
      lost,
      ...readDirectChoices(form, { count: value, lost })
    });
  }

  // src/ui/practice-layout.mjs
  var css4 = String.raw`
body[data-u73-view="today"]:has(#today .coach-shell) {
  --gt-practice-bg:#0f1518;
  --gt-practice-surface:#1a252b;
  --gt-practice-accent:#4fbfa0;
  --gt-practice-line:#35464e;
  background:var(--gt-practice-bg);
}
body[data-u73-view="today"]:has(#today .coach-shell):not(.v61-focus) .streakbar {
  margin: 4px 0 12px; display:flex; gap:0;
}
body[data-u73-view="today"]:has(#today .coach-shell):not(.v61-focus) .streakbar .streakbox:not(.green) {display:none}
body[data-u73-view="today"]:has(#today .coach-shell):not(.v61-focus) .streakbox.green {
  display:flex; align-items:center; gap:8px; text-align:left; padding:8px 12px; flex:0 1 auto;
}
body[data-u73-view="today"] .streakbox.green .num {color:var(--amber);font-size:22px}
body[data-u73-view="today"] .streakbox.green .lbl {font-size:13px; margin:0; letter-spacing:0;text-transform:none}
body[data-u73-view="today"]:has(#today .coach-shell) .wrap {max-width: 720px}
body[data-u73-view="today"]:has(#today .coach-shell) #appHeader {padding-block:12px 4px}
body[data-u73-view="today"]:has(#today .coach-shell) #appHeader h1 {font-size:24px}
body[data-u73-view="today"]:has(#today .coach-shell) #appHeader .coach-kicker {display:none}
#today .coach-shell {display:flex;flex-direction:column;gap:12px;min-width:0}
#today .coach-shell > * {min-width:0;margin-block:0}
#today .coach-shell > .coach-hero {order:-3}
#today .coach-shell > .coach-notice {order:-2}
#today .coach-shell > .v61-next {order:-1}
#today .coach-hero, #today .v61-next, #today #coachPractice {
  background:var(--gt-practice-surface,var(--card));border-radius:14px;
  border-color:var(--gt-practice-line,var(--line));padding:16px;min-width:0;
}
#today .coach-hero {display:grid;gap:8px}
#today .coach-hero > .coach-row {gap:8px;flex-wrap:wrap}
#today .coach-title {font-size:24px;line-height:1.25;overflow-wrap:anywhere}
#today .coach-small,#today .coach-sub,#today .coach-timer-label {font-size:13px;line-height:1.5}
#today .coach-overline {font-size:12px;letter-spacing:.02em}
#today .v61-next .coach-overline {color:var(--gt-practice-accent,var(--teal))}
#today .coach-guide {font-size:15px;line-height:1.5;overflow-wrap:anywhere}
#today .coach-primary {background:var(--gt-practice-accent,var(--teal));color:#0f1518;font-size:16px}
#today .coach-primary,#today .coach-secondary,#today .coach-danger {min-height:44px;white-space:normal}
#today .coach-modes {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#today .coach-modes button {min-height:44px;min-width:0;font-size:13px;padding:6px}
#today .coach-details,#today [data-gt-layout] {
  min-width:0;max-width:100%;margin-block:0;padding:0;border:0;
  border-top:1px solid var(--gt-practice-line,var(--line));border-radius:0;background:transparent;
}
#today [data-gt-layout] > summary,#today .coach-details > summary {
  min-height:44px;padding:10px 2px;cursor:pointer;color:var(--text);font-size:14px;
  font-weight:600;line-height:1.5;overflow-wrap:anywhere;
}
#today .coach-details[open] {padding-bottom:8px}
#today [data-gt-layout="sequence"] > .coach-section {padding:0;border:0;background:transparent}
#today [data-gt-layout="sequence"] .coach-section > .coach-row > strong {display:none}
#today [data-gt-layout="allocation"] > .coach-notice {margin:0;padding:8px 0;border:0;background:transparent}
#today [data-gt-layout="streak"] > .coach-row {margin-top:0!important}
#today .coach-block {min-width:0;gap:8px;padding:10px 4px;border-width:0 0 1px;border-radius:0;background:transparent}
#today .coach-block small {font-size:13px}
body[data-u73-view="today"]:has(#today .coach-shell) .metro {
  margin:8px 0; border-radius:12px; padding:8px; min-width:0;
}
body[data-u73-view="today"]:has(#today .coach-shell) .metro-main {gap:6px}
body[data-u73-view="today"]:has(#today .coach-shell) .metro-center {min-width:0}
body[data-u73-view="today"]:has(#today .coach-shell) .metro-center .lbl {font-size:12px;letter-spacing:0}
body[data-u73-view="today"]:has(#today .coach-shell) .metro-input {font-size:28px;max-width:100%}
body[data-u73-view="today"]:has(#today .coach-shell) .metro-adj,
body[data-u73-view="today"]:has(#today .coach-shell) .metro-play {min-height:44px;min-width:44px}
body[data-u73-view="today"] .metro button:disabled {opacity:.6}
body.u73-focused[data-u73-view="today"] .metro {padding:4px 8px;margin:4px 0}
body.u73-focused[data-u73-view="today"] .metro-input {font-size:22px}
body.u73-focused[data-u73-view="today"] .metro-row2 {font-size:12px}
#today #coachPractice {margin:0;overflow:visible}
#today #coachPractice .coach-title {font-size:23px}
#today #coachPractice .u73-clockbar {
  top:0; padding:8px; background:var(--gt-practice-surface,var(--card));border-radius:10px;
  border:0;border-bottom:1px solid var(--gt-practice-line,var(--line));
}
#today #coachPractice .coach-timer,#today #coachPractice .s71-clock {
  font-size:clamp(34px,9vw,44px);line-height:1.15;font-variant-numeric:tabular-nums;
}
#today #coachPractice .u73-controls {padding:8px 0;gap:6px;bottom:env(safe-area-inset-bottom,0px)}
#today #coachPractice .u73-controls .coach-danger {max-width:132px}
#today #coachPractice .u73-controls > * {min-width:0}
#today #coachPractice .coach-chords,#today #coachPractice .v7-chord-now {gap:8px;min-width:0}
#today #coachPractice .coach-chord {min-width:0;padding:4px}
#today #coachPractice .coach-chord svg {width:100%;height:auto;max-height:185px}
#today #coachPractice .coach-pattern {padding:8px;min-width:0;overflow-wrap:anywhere}
#today #coachPractice .v61-grid,#today #coachPractice .v61-beat,#today #coachPractice .s71-strokes > * {min-width:0}
#today #coachPractice .v61-strokes b,#today #coachPractice .s71-strokes b {font-size:clamp(15px,4vw,22px)}
#today #coachPractice .s71-strokes small {font-size:12px}
#today #coachPractice .s71-current,#today #coachPractice .s71-section,
#today #coachPractice .s71-next,#today #coachPractice .s71-intensity {font-size:14px}
#today #coachPractice .s71-cue {min-width:0;padding:12px;border-radius:10px}
#today #coachPractice .s71-top {flex-wrap:wrap;gap:8px}
#today #coachPractice .s71-top > div {min-width:0;flex:1}
#today #coachPractice .s71-top .coach-danger {min-height:44px;font-size:13px}
#today #coachPractice .s71-options label {font-size:14px;overflow-wrap:anywhere;min-width:0}
#today #coachPractice .coach-form,#today #coachPractice #s71Review,#today #coachPractice #l72Review {
  min-width:0;font-size:15px;line-height:1.5;
}
#today #coachPractice .coach-label {font-size:14px;line-height:1.5;margin-top:12px;color:var(--text)}
#today #coachPractice input:not([type=checkbox]):not([type=radio]),
#today #coachPractice select,#today #coachPractice textarea {font-size:16px;min-width:0;max-width:100%;min-height:44px}
#today #coachPractice .coach-radio {display:flex;flex-wrap:wrap;gap:6px}
#today #coachPractice .coach-radio label,#today #coachPractice .coach-check {min-height:44px;font-size:14px}
#today #coachPractice .coach-count {gap:8px}
#today #coachPractice .coach-count button {min-width:44px}
#today #coachPractice .coach-count input {width:0;flex:1;text-align:center}
#today #coachPractice .coach-grade {margin-top:16px;padding:12px;font-size:14px;border-radius:10px}
#today #coachPractice .gt-difficulty-list {
  min-width:0;border:0;border-top:1px solid var(--gt-practice-line,var(--line));padding:12px 0 0;margin:12px 0;
}
#today #coachPractice .gt-difficulty-list legend {font-size:15px;font-weight:650;padding:0 4px 0 0}
#today #coachPractice .gt-difficulty-list .coach-check {
  display:flex;align-items:center;gap:10px;margin:0;padding:8px 4px;border-bottom:1px solid var(--line);
}
#today #coachPractice .gt-difficulty-list input[type=checkbox] {width:20px;height:20px;flex-shrink:0;accent-color:var(--gt-practice-accent)}
#today #coachPractice [data-gt-direct-difficulties] .cr-cause,
#today #coachPractice [data-gt-direct-difficulties] label[for="coachResult-cause"] {display:none!important}
#today #coachPractice [hidden],#today [data-gt-layout][hidden] {display:none!important}
#today button:focus-visible,#today summary:focus-visible,#today input:focus-visible,
#today select:focus-visible,#today textarea:focus-visible {outline:2px solid var(--gt-practice-accent,var(--teal));outline-offset:3px}
@media(min-width:600px) {
  #today #coachPractice .gt-difficulty-list {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px}
  #today #coachPractice .gt-difficulty-list > p,#today #coachPractice .gt-difficulty-list > .coach-label {grid-column:1/-1}
}
@media(max-width:360px) {
  #today .coach-hero,#today .v61-next,#today #coachPractice {padding:12px}
  #today .coach-title,#today #coachPractice .coach-title {font-size:21px}
  #today .coach-modes button {padding-inline:3px}
  #today #coachPractice .s71-options {grid-template-columns:minmax(0,1fr)}
  #today #coachPractice .coach-count {gap:4px}
  #today #coachPractice .u73-controls .coach-danger {max-width:112px}
}
@media(max-height:520px) {
  #today #coachPractice .u73-clockbar,#today #coachPractice .u73-controls {position:static}
}
`;
  var disclosures = /* @__PURE__ */ new WeakMap();
  function installPracticeLayout(document) {
    if (!document.head || document.getElementById("gt-practice-layout")) return;
    const style = document.createElement("style");
    style.id = "gt-practice-layout";
    style.textContent = css4;
    document.head.append(style);
    document.getElementById("metroInput")?.setAttribute("aria-label", "Metronome tempo in BPM");
    document.getElementById("bpmDown")?.setAttribute("aria-label", "Decrease tempo");
    document.getElementById("bpmUp")?.setAttribute("aria-label", "Increase tempo");
  }
  function practiceLayoutEnabled(document) {
    return !!document.getElementById("gt-practice-layout");
  }
  function disclose(document, nodes, key, label) {
    if (!nodes.length || nodes[0].parentElement?.dataset.gtLayout) return;
    let open = disclosures.get(document);
    if (!open) {
      open = /* @__PURE__ */ new Map();
      disclosures.set(document, open);
    }
    const detail = document.createElement("details");
    detail.dataset.gtLayout = key;
    detail.open = open.get(key) || false;
    const summary = document.createElement("summary");
    summary.textContent = label;
    detail.append(summary);
    nodes[0].before(detail);
    detail.append(...nodes);
    detail.addEventListener("toggle", () => open.set(key, detail.open));
  }
  function applyPracticeLayout(document, view, active, focused) {
    if (!practiceLayoutEnabled(document) || view !== "today") return;
    const root = document.getElementById("today");
    const shell = root?.querySelector(".coach-shell");
    if (!shell) return;
    const metroInput = document.getElementById("metroInput");
    const metroLabel = document.querySelector(".metro-center .lbl");
    if (metroInput && metroLabel)
      metroLabel.textContent = metroInput.disabled ? "BPM \xB7 locked during attempt" : "BPM \xB7 tap to type";
    if (!active && !focused) {
      const hero = shell.querySelector(".coach-hero");
      const gold = hero?.querySelector(".coach-meter.gold");
      if (gold && gold.parentElement === hero) {
        const row = gold.previousElementSibling;
        const caption = gold.nextElementSibling;
        if (row && caption)
          disclose(document, [row, gold, caption], "streak", "Streak and daily goal");
      }
      const allocation = [...shell.children].find(
        (el) => el.matches(".coach-notice") && el.querySelector("strong")?.textContent === "Practice allocation"
      );
      if (allocation) disclose(document, [allocation], "allocation", "Practice allocation");
      const sequence = [...shell.children].find((el) => el.matches(".coach-section"));
      if (sequence) disclose(document, [sequence], "sequence", "Today's training sequence");
    }
    const result2 = root.querySelector("#coachResult");
    if (result2) mountDirectChoices(result2);
  }

  // src/ui/navigation.mjs
  var screens = [
    ["today", "Today", "M3 10 12 3l9 7v11h-6v-7H9v7H3Z"],
    ["skills", "Skills", "M5 20 19 4m-3 0 4 4M4 15c-2 2-1 5 1 6s5 0 6-2l2-4-4-4Z"],
    [
      "songs",
      "Songs",
      "M9 18V5l11-2v13M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0Zm11-2a3 2 0 1 1-6 0 3 2 0 0 1 6 0Z"
    ],
    ["progress", "Progress", "M4 20V4m0 16h17M8 16l4-6 4 3 5-7"],
    ["more", "More", "M4 6h16M4 12h16M4 18h16"]
  ];
  function createNavigation(host) {
    function install() {
      const doc = host.document();
      installPracticeLayout(doc);
      installLibraryLayout(doc);
      installManagementLayout(doc);
      installFinalLayout(doc);
      if (doc.getElementById("coachNav")) return;
      const nav = doc.createElement("nav");
      nav.id = "coachNav";
      nav.className = "coach-nav";
      nav.setAttribute("aria-label", "Application navigation");
      nav.innerHTML = screens.map(
        ([id2, title, path], i) => '<button class="' + (i === 0 ? "active" : "") + '" data-coach-nav="' + id2 + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>' + title + "</button>"
      ).join("");
      doc.body.append(nav);
    }
    function showSections() {
      const doc = host.document(), sections2 = host.sections(), view = host.view();
      const ids = sections2[view] || sections2.today;
      Object.values(sections2).flat().forEach((id2) => {
        const el = doc.getElementById(id2);
        if (el) {
          el.hidden = !ids.includes(id2);
          if (!el.hidden) el.open = true;
        }
      });
      doc.querySelectorAll("[data-coach-nav]").forEach((button2) => {
        const current = button2.dataset.coachNav === view;
        button2.classList.toggle("active", current);
        if (current) button2.setAttribute("aria-current", "page");
        else button2.removeAttribute("aria-current");
      });
      doc.body.classList.toggle("v61-focus", view === "today" && (host.focus() || !!host.active()));
    }
    function navigate(target2) {
      if (host.active() && target2 !== "today") {
        host.notify("Save first", "Finish or discard the current attempt before leaving practice.");
        return;
      }
      if (!host.sections()[target2]) return;
      host.setView(target2);
      host.setFocus(!!host.active());
      host.show();
      host.scroll();
    }
    function showSkills() {
      const doc = host.document(), view = host.view();
      const active = view === "today" && (host.focus() || !!host.active());
      doc.body.classList.toggle("u73-focused", active);
      doc.body.classList.toggle("u73-legacy-pending", !!host.pending());
      const warmup = doc.getElementById("warmupDetails");
      if (view === "skills" && !host.pending()) warmup.hidden = true;
      const task = host.active()?.task || (active ? host.current() : null);
      doc.body.classList.toggle("u73-silent", !!(active && task?.noMetro));
      doc.body.dataset.u73View = view;
      if (view === "today" && !active) applyPracticeLayout(doc, view, null, false);
      doc.body.classList.toggle(
        "u73-meter-open",
        view === "today" || !!host.active() || host.metroOpen()
      );
      const toggle = doc.getElementById("u73MetroToggle");
      if (toggle) {
        toggle.hidden = active || view === "today";
        toggle.setAttribute("aria-expanded", String(host.metroOpen()));
        toggle.textContent = host.metroOpen() ? "Hide metronome" : "Open metronome";
      }
    }
    function cleanupFocus() {
      const doc = host.document();
      if (!doc.getElementById("coachPractice") || host.view() !== "today") {
        for (const name of ["v61-focus", "u73-focused", "u73-pinned", "u73-silent", "u73-reviewing"])
          doc.body.classList.remove(name);
      }
    }
    return { install, showSections, navigate, showSkills, cleanupFocus };
  }

  // src/ui/skill-lifecycle-report.mjs
  function skillLifecycleMarkup(state, now) {
    const rows = skillLifecycle(state, localProtectionDay(new Date(now)), now);
    if (!rows.length) return "";
    const warnings = rows.filter((r) => r.stage.endsWith("recommended"));
    const item = (r) => '<p class="coach-small"><b>' + escapeMarkup(r.label + " \xB7 " + r.stage) + "</b><br>" + (r.current != null ? escapeMarkup(
      "Working " + r.current + " BPM \xB7 " + (r.stable == null ? "stable not verified" : "historical stable " + r.stable + " BPM")
    ) + "<br>" : "") + escapeMarkup(r.reason) + (r.failures.length ? "<br>" + escapeMarkup(
      r.failures.slice(0, 2).map(
        (f) => f.day + ": " + f.count + (r.kind === "barre" ? " unclear strings" : " mistakes") + " / " + f.seconds + "s"
      ).join(" \xB7 ")
    ) : "") + "</p>";
    return '<div class="coach-section" data-gt-skill-lifecycle="1"><details class="coach-details"><summary>Skill lifecycle' + (warnings.length ? " \xB7 " + warnings.length + " need coach review" : "") + '</summary><p class="coach-small">A recommendation is not a new assignment. Use the coach\u2019s next JSON plan to allocate development, correction or periodic checks. Song and engine work are musical application, not automatic retention credit.</p>' + warnings.map(item).join("") + '<details class="coach-details"><summary>Other skill stages</summary>' + rows.filter((r) => !warnings.includes(r)).map(item).join("") + "</details></details></div>";
  }

  // src/ui/correction-reassessment-report.mjs
  var selfReport = {
    resolved: "No longer noticed",
    reduced: "Reduced, still present",
    persists: "Still difficult",
    uncertain: "Not sure",
    "not-assessed": "Not assessed"
  };
  var labels2 = {
    improved: "Fewer errors with relaxed hand",
    unchanged: "Count unchanged with relaxed hand",
    worse: "More errors",
    tension: "Tension reported; improvement not established"
  };
  function comparison(label, value, baseline) {
    if (!value) return '<p class="coach-small">' + escapeMarkup(label) + ": not established.</p>";
    return '<p class="coach-small"><b>' + escapeMarkup(label) + " \xB7 " + escapeMarkup(value.day) + "</b><br>" + escapeMarkup(baseline.count + " \u2192 " + value.count + " " + baseline.unit) + " \xB7 " + escapeMarkup(labels2[value.status]) + ".</p>";
  }
  function correctionReassessmentMarkup(rows, now) {
    const reports = correctionReassessments(rows, now);
    if (!reports.length) return "";
    return '<div class="coach-section" data-gt-correction-reassessment="1"><details class="coach-details"><summary>Corrective reassessment \xB7 ' + reports.length + ' interventions</summary><p class="coach-small">Compare recorded learner counts and hand condition, not automatic detection. Delayed means at least 24 hours after correction by recorded times; it is not a formal retention pass or proof of causation. Use the next matching coach-allocated eligible practice; never add a qualifying test or change workload just to reassess.</p>' + reports.map(
      (r) => '<details class="coach-details"><summary>' + escapeMarkup(r.day + " \xB7 " + r.label) + '</summary><p class="coach-small">Immediate self-report: ' + escapeMarkup(selfReport[r.selfReport]) + ".</p>" + (r.baseline ? '<p class="coach-small"><b>Matching observation:</b> ' + escapeMarkup(r.baseline.target) + "<br>Original " + escapeMarkup(
        r.baseline.day + ": " + r.baseline.count + " " + r.baseline.unit + " \xB7 " + r.baseline.hand
      ) + ".</p>" + comparison("First comparable result", r.first, r.baseline) + (r.latest && r.latest.sessionId !== r.first?.sessionId && r.latest.sessionId !== r.delayed?.sessionId ? comparison("Latest comparable result", r.latest, r.baseline) : "") + comparison("Latest delayed comparison", r.delayed, r.baseline) + (r.nonComparable ? '<p class="coach-small">' + r.nonComparable + " later same-skill records excluded (different conditions or ineligible evidence).</p>" : "") + (r.coachReview ? '<p class="coach-small"><b>Coach review:</b> two practice dates without relaxed accuracy improvement. Reconsider diagnosis or recipe.</p>' : "") + (!r.first && !r.superseded ? '<p class="coach-small">Awaiting an eligible matching observation.</p>' : "") : '<p class="coach-small">Unverified: ' + escapeMarkup(r.reason) + "</p>") + (r.superseded ? '<p class="coach-small">A later correction closed this comparison window; subsequent results are not attributed to this intervention.</p>' : "") + "</details>"
    ).join("") + "</details></div>";
  }

  // src/ui/progress-screen.mjs
  function createProgressScreen(host) {
    let developmentSelected = "directory";
    let developmentOpen = /* @__PURE__ */ new Map();
    const historyOpen = /* @__PURE__ */ new Map();
    function historyControls(doc, filter) {
      const tabs = doc.querySelector("#historyDetails .logtabs");
      if (!tabs) return;
      if (!doc.getElementById("gtHistoryDate")) {
        const recent = doc.createElement("button");
        recent.type = "button";
        recent.dataset.logf = "recent";
        recent.textContent = "Last 7 days";
        tabs.insertBefore(recent, tabs.lastElementChild);
        bindHistoryFilter(recent);
        const label = doc.createElement("label");
        label.id = "gtHistoryDateLabel";
        label.textContent = "Choose a date";
        const date2 = doc.createElement("input");
        date2.type = "date";
        date2.id = "gtHistoryDate";
        label.append(date2);
        tabs.after(label);
        date2.onchange = () => {
          const day2 = validReportDay(date2.value);
          if (!day2 || day2 > localReportDay(host.now())) return;
          tabs.querySelectorAll("[data-logf]").forEach((btn) => btn.classList.remove("active"));
          host.setLogFilter("date:" + day2);
          host.renderLog();
        };
      }
      const date = doc.getElementById("gtHistoryDate");
      date.max = localReportDay(host.now());
      date.value = filter.startsWith("date:") ? filter.slice(5) : "";
      tabs.querySelectorAll("[data-logf]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.logf === filter));
      });
    }
    function enhanceHistory(doc, root, groups) {
      root.querySelectorAll("[data-daytoggle]").forEach((head) => {
        const body = head.parentElement.querySelector(".logday-body");
        head.setAttribute("role", "button");
        head.tabIndex = 0;
        head.setAttribute("aria-expanded", String(!!body));
        head.onkeydown = (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleHistoryToggle(event);
          }
        };
        const day2 = head.dataset.daytoggle;
        const group2 = groups.find((g) => g.dk === day2);
        body?.querySelectorAll(".logrow").forEach((row, i) => {
          const e = group2.items[i];
          const detail = doc.createElement("details");
          detail.dataset.gtHistorySession = day2 + "|" + i;
          const summary = doc.createElement("summary");
          row.before(detail);
          summary.append(row);
          detail.append(summary);
          const info = doc.createElement("p");
          const fields = [
            ["Duration", Number.isFinite(e.secs) ? Math.round(e.secs) + " seconds" : null],
            ["BPM", e.bpmVal ?? e.bpm],
            ["Mistakes", e.mistakes],
            ["Purpose", e.coachPurpose],
            ["Retention passed", e.retentionPassed],
            ["Interruption", e.interrupted]
          ];
          info.textContent = fields.filter(([, v]) => ["string", "number", "boolean"].includes(typeof v)).map(([k, v]) => k + ": " + v).join(" \xB7 ") || "No additional recorded measurements.";
          detail.append(info);
          detail.open = historyOpen.get(detail.dataset.gtHistorySession) || false;
          detail.ontoggle = () => historyOpen.set(detail.dataset.gtHistorySession, detail.open);
        });
      });
    }
    function renderStreak() {
      const document = host.document(), state = host.state(), minutesToday = host.minutesToday;
      document.getElementById("stStreak").textContent = state.streak || 0;
      document.getElementById("stTotal").textContent = state.total || 0;
      document.getElementById("stTime").textContent = minutesToday();
    }
    function bindHistoryFilter(btn) {
      btn.onclick = function() {
        host.document().querySelectorAll("[data-logf]").forEach(function(b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        host.setLogFilter(btn.getAttribute("data-logf"));
        host.renderLog();
      };
    }
    function handleHistoryToggle(e) {
      const t = e.target.closest("[data-daytoggle]");
      if (t) {
        const dk = t.getAttribute("data-daytoggle");
        const cur = !!t.parentElement.querySelector(".logday-body");
        const doc = host.document();
        const retainFocus = managementEnabled(doc) && (e.type === "keydown" || doc.activeElement === t);
        host.openDays()[dk] = !cur;
        host.renderLog();
        if (retainFocus) {
          const next = [...doc.querySelectorAll("[data-daytoggle]")].find(
            (el) => el.getAttribute("data-daytoggle") === dk
          );
          focusDestination(next);
        }
      }
    }
    function renderHistory() {
      const document = host.document(), state = host.state(), logFilter = host.logFilter(), openDays = host.openDays(), isToday = host.isToday, dayHeading = host.dayHeading, escapeHtml = host.escapeHtml, TYPE_LABEL = host.typeLabels();
      var b = document.getElementById("logBody");
      const enhanced = managementEnabled(document);
      if (enhanced) historyControls(document, logFilter);
      var list2 = enhanced ? filterHistoryRecords(state.log, logFilter, host.now(), isToday) : state.log.filter(function(e) {
        return logFilter === "all" ? true : isToday(e.ts);
      });
      if (!list2.length) {
        b.innerHTML = '<div class="empty">' + (logFilter === "today" ? "Nothing logged today yet." : enhanced && logFilter !== "all" ? "No sessions recorded for this period." : "No sessions logged yet.") + "</div>";
        return;
      }
      var groups = [], idx = /* @__PURE__ */ Object.create(null);
      const literals = createLiteralAttributes();
      list2.forEach(function(e) {
        var dk = String(
          enhanced && (logFilter === "recent" || logFilter.startsWith("date:")) ? historyRecordDay(e) || "unknown" : e.dayKey || "unknown"
        );
        if (idx[dk] === void 0) {
          idx[dk] = groups.length;
          groups.push({ dk, items: [] });
        }
        groups[groups.length - 1] && groups[idx[dk]].items.push(e);
      });
      var h = "";
      groups.forEach(function(g) {
        var totalSec = 0, advanced = [];
        g.items.forEach(function(e) {
          if (e.secs) totalSec += e.secs;
          if (e.type === "pair" && e.advancedTo) {
            advanced.push(e.pairName + " \u2192 " + e.advancedTo);
          }
        });
        var mins = Math.round(totalSec / 60);
        var gains = g.items.filter(function(e) {
          return e.streakGain;
        }).map(function(e) {
          return String(e.head || "").replace("Key of ", "").replace(" \xB7 ", " ") + " (" + e.streakGain + ")";
        });
        var summaryBits = [mins + " min"];
        if (gains.length)
          summaryBits.push(gains.length + " streak gain" + (gains.length > 1 ? "s" : ""));
        var isOpen;
        if (!Object.hasOwn(openDays, g.dk) || openDays[g.dk] === void 0) {
          isOpen = logFilter.startsWith("date:") || isToday(g.items[0].ts);
        } else {
          isOpen = openDays[g.dk];
        }
        h += '<div class="logday"><div class="logday-head" ' + literals.attribute("data-daytoggle", g.dk) + '><span class="logday-date">Log for ' + escapeMarkup(/^\d{4}-\d{1,2}-\d{1,2}$/.test(g.dk) ? dayHeading(g.dk) : g.dk) + '</span><span class="logday-sum">' + summaryBits.join(" \xB7 ") + ' <span class="logday-chev">' + (isOpen ? "\u25BE" : "\u25B8") + "</span></span></div>";
        if (isOpen) {
          h += '<div class="logday-body">';
          if (gains.length) {
            h += '<div class="logday-gains">Advanced: ' + escapeMarkup(gains.join(", ")) + "</div>";
          }
          g.items.forEach(function(e) {
            var head = escapeHtml(String(e.head || "")), meta = escapeHtml(String(e.meta || ""));
            h += '<div class="logrow"><span class="k"><span class="type">' + escapeHtml(String(e.time || "")) + " \xB7 " + (Object.hasOwn(TYPE_LABEL, e.type) ? escapeMarkup(TYPE_LABEL[e.type]) : e.type === "rhythm-transition" ? "Rhythm transition" : "") + "</span>" + head + '</span><span class="m">' + meta + "</span></div>";
          });
          h += "</div>";
        }
        h += "</div>";
      });
      b.innerHTML = h;
      literals.apply(b);
      if (enhanced) enhanceHistory(document, b, groups);
    }
    function renderLegacyWeek() {
      const document = host.document(), state = host.state(), KEYS2 = host.keys(), pairsForKey2 = host.pairsForKey, UNLOCK_STREAK = host.unlockStreak();
      var b = document.getElementById("weekBody");
      if (managementEnabled(document)) developmentOpen = rememberedDisclosures(b);
      var wk = host.now() - 7 * 864e5;
      var recent = state.log.filter(function(e) {
        return e.ts && e.ts >= wk;
      });
      var h = '<div><div class="wglbl">Switch progress (only keys you\u2019ve started)</div>';
      var anyShown = false;
      KEYS2.forEach(function(k) {
        var pairsList = pairsForKey2(k);
        var keyHasActivity = pairsList.some(function(pn) {
          var pd = state.pairs[k.id][pn];
          return pd.bestPassed > 0 || pd.curStreak > 0 || pd.sprintBest > 0;
        }) || k.loop.some(function(ch) {
          return state.chords[k.id][ch] === true;
        });
        if (!keyHasActivity) return;
        pairsList.forEach(function(pn) {
          var pd = state.pairs[k.id][pn];
          if (pd.bestPassed === 0 && pd.curStreak === 0 && pd.sprintBest === 0) return;
          anyShown = true;
          var val = pd.bestPassed > 0 ? "best " + pd.bestPassed + " \xB7 now " + pd.curStreak + "/" + UNLOCK_STREAK + "@" + pd.curBpm : pd.curStreak > 0 ? pd.curStreak + "/" + UNLOCK_STREAK + " @ " + pd.curBpm : "\u2014";
          h += '<div class="wkrow"><span class="n">' + k.id + " " + pn + '</span><span class="v">' + val + "</span></div>";
        });
      });
      if (!anyShown) {
        h += '<div class="wkrow"><span class="n" style="color:var(--dim)">No switch progress logged yet \u2014 start a key to see it here.</span></div>';
      }
      h += '</div><div><div class="wglbl">Sessions logged (last 7 days)</div>';
      var byType = { warmup: 0, chord: 0, pair: 0, engine: 0, song: 0 };
      recent.forEach(function(e) {
        if (byType[e.type] != null) byType[e.type]++;
      });
      h += '<div class="wkrow"><span class="n">Warm-ups</span><span class="v' + (byType.warmup ? "" : " none") + '">' + byType.warmup + "</span></div>";
      h += '<div class="wkrow"><span class="n">Chord checks</span><span class="v' + (byType.chord ? "" : " none") + '">' + byType.chord + "</span></div>";
      h += '<div class="wkrow"><span class="n">Switch sessions</span><span class="v' + (byType.pair ? "" : " none") + '">' + byType.pair + "</span></div>";
      h += '<div class="wkrow"><span class="n">Engine sessions</span><span class="v' + (byType.engine ? "" : " none") + '">' + byType.engine + "</span></div>";
      h += '<div class="wkrow"><span class="n">Song run-throughs</span><span class="v' + (byType.song ? "" : " none") + '">' + byType.song + "</span></div>";
      h += "</div>";
      b.innerHTML = h;
    }
    function renderGuidedWeek() {
      const document = host.document(), state = host.state(), CRS_DAY_MS = host.dayMs(), crPair = host.coachPair, crSkillProgress = host.skillProgress;
      var b = document.getElementById("weekBody"), old = b.innerHTML, now = host.now(), r = state.log.filter(function(e) {
        return e.coachSessionId && e.ts >= now - 14 * CRS_DAY_MS && e.type === "pair";
      });
      var measured2 = r.filter(function(e) {
        return e.mistakes != null;
      }), ret = r.filter(function(e) {
        return e.coachPurpose === "retention";
      }), minutes = Math.round(
        state.log.filter(function(e) {
          return e.coachSessionId && e.ts >= now - 14 * CRS_DAY_MS;
        }).reduce(function(n, e) {
          return n + e.secs;
        }, 0) / 60
      );
      var h = '<div class="coach-section"><div class="coach-overline">Last 14 days \xB7 new protocol only</div><div class="coach-metrics"><div class="coach-metric"><span>Timed minutes</span><b>' + minutes + '</b></div><div class="coach-metric"><span>Exact switch logs</span><b>' + measured2.length + '</b></div><div class="coach-metric"><span>Retention</span><b>' + ret.filter(function(e) {
        return e.retentionPassed;
      }).length + "/" + ret.length + '</b></div></div><p class="coach-small">Legacy self-reported marks remain in the history but do not count as new exact measurements.</p></div><h3 style="margin-top:16px">BPM consolidation</h3>';
      ["A", "G", "D", "C", "E"].forEach(function(k) {
        var pairs = Object.keys(state.pairs[k]);
        if (k === "A" || pairs.some(function(p) {
          return state.pairs[k][p].bestPassed > 0 || crPair(k, p).cycleStart;
        }))
          pairs.forEach(function(p) {
            h += crSkillProgress(k, p);
          });
      });
      b.innerHTML = h + '<details class="coach-details"><summary>Legacy progress and weekly session counts</summary>' + old + "</details>";
    }
    function renderTechnique() {
      const document = host.document(), crEnsure = host.coach, crEsc = host.coachEscape, WARMUPS2 = host.warmups();
      var tech = crEnsure().tech || {}, keys2 = Object.keys(tech);
      if (!keys2.length) return;
      var box = document.createElement("div");
      box.className = "coach-section";
      box.innerHTML = '<h2 class="coach-title">Technique curriculum</h2>' + keys2.map(function(k) {
        var w = tech[k], name = k === "barre" ? "F preparation" : WARMUPS2[Number(k)]?.name || k;
        return '<div class="coach-block"><span class="status">' + (w.status === "maintenance" ? "\u2713" : "\u25CF") + "</span><div><b>" + crEsc(name) + "</b><br><small>" + crEsc(w.status) + (k === "8" ? " \xB7 Rung " + w.stage + (w.stage === 2 ? w.pattern ? "B" : "A" : "") : "") + " \xB7 " + w.days.length + " qualifying days" + (w.due ? " \xB7 next check " + w.due : "") + "</small></div><span>" + (k === "barre" ? "" : w.working + " BPM") + "</span></div>";
      }).join("");
      document.getElementById("weekBody").prepend(box);
    }
    function renderMusical() {
      const document = host.document(), state = host.state(), v7F = host.fullF, V7_SONGS = host.songs(), crEsc = host.coachEscape;
      let box = document.createElement("div");
      box.className = "coach-section";
      let f = v7F(), songs = state.log.filter((e) => e.libraryId && Array.isArray(e.ratings));
      box.innerHTML = '<h2 class="coach-title">Musical and barre development</h2><p class="coach-small">Full F: ' + crEsc(f.status) + " \xB7 " + f.days.length + "/3 qualifying days" + (f.due ? " \xB7 next review " + f.due : "") + ". Legacy mini-F records remain separate.</p>" + V7_SONGS.map((x) => {
        let e = songs.find((s) => s.libraryId === x.id);
        return '<div class="coach-block"><div><b>' + crEsc(x.title) + "</b><br><small>" + (e ? e.songReviewVersion === 1 ? e.stageReviews.length + " stage reviews \xB7 " + e.stageReviews.filter((r) => r.rating === "comfortable").length + (e.songEvidenceVersion === 1 ? " comfortable (self-report) \xB7 " : " comfortable \xB7 ") + crEsc(e.arrangementScope) : e.ratings.filter((r) => r === "good").length + "/6 good \xB7 " + e.ratings.filter((r) => r === "untested").length + " untested \xB7 " + crEsc(e.arrangementScope) : "Not yet assessed in v7") + "</small></div></div>";
      }).join("");
      document.getElementById("weekBody").prepend(box);
    }
    function renderStageReviews() {
      const document = host.document(), state = host.state(), V7_SONGS = host.songs(), crEsc = host.coachEscape;
      let box = document.getElementById("weekBody");
      let entries = state.log.filter((e) => e.songReviewVersion === 1);
      if (!entries.length) return;
      let panel = document.createElement("div");
      panel.className = "coach-section";
      panel.innerHTML = '<h2 class="coach-title">Latest stage reviews</h2>' + V7_SONGS.map((x) => {
        let e = entries.find((z) => z.libraryId === x.id);
        return e ? '<details class="coach-details"><summary>' + crEsc(x.title) + " \xB7 " + e.stageReviews.length + " reviews</summary>" + e.stageReviews.map(
          (r) => '<p class="coach-small"><b>' + crEsc(r.name) + "</b> \xB7 " + crEsc(r.rating) + " \xB7 " + crEsc(r.issues.join(", ") || "No issue selected") + "<br>" + crEsc(r.note) + (r.playbackCoverage ? "<br>Playback: " + crEsc(r.playbackCoverage.status) + " \xB7 " + crEsc(r.playbackCoverage.reason) + "<br>Performance: " + crEsc(r.performanceEvidence?.status || "not assessed") + " (not independently verified)" : "") + (Array.isArray(r.songTargets) && r.songTargets.length ? "<br>Targets: " + crEsc(r.songTargets.map(targetLabel).join(" | ")) : "") + "</p>"
        ).join("") + "</details>" : "";
      }).join("");
      box.prepend(panel);
    }
    function renderListening() {
      const document = host.document(), state = host.state(), p72El = host.listeningElement, L72_HINTS = host.listeningHints(), crEsc = host.coachEscape;
      let entries = state.log.filter((e) => e.listeningVersion === 1).slice(0, 7);
      const { totals } = summarizeAssessments(state.log);
      const overview = totals.total ? '<p class="coach-small" data-gt-assessment-summary="1"><b>Generated lessons \xB7 all recorded history</b><br>' + (totals.independent ? totals.independentCorrect + "/" + totals.independent + " independently correct assessments" : "No verified independent responses yet") + " \xB7 " + totals.assisted + " assisted \xB7 " + totals.unassessed + " not assessed \xB7 " + totals.invalid + " invalid \xB7 " + totals.provisional + " unverified evidence \xB7 " + totals.legacy + " legacy unverified.</p>" + (totals.legacyEarlyEndpoint ? '<p class="coach-small" data-gt-assessment-summary="1">' + totals.legacyEarlyEndpoint + " legacy records end before the expected blind window; coverage cannot be established. Original scores are preserved.</p>" : "") + (totals.questionSets ? '<p class="coach-small" data-gt-assessment-summary="1">' + totals.questionSets + " five-question sets \xB7 " + totals.passedSets + " passed of " + totals.independentSets + " fully independent \xB7 " + totals.correctSetItems + "/" + totals.independentSetItems + " independently correct items.</p>" : "") + '<p class="coach-small" data-gt-assessment-summary="1">Only independent evidence counts toward a new verified checkpoint. Legacy routing is preserved separately.</p>' : "";
      if (entries.length || overview) {
        let p = document.createElement("div");
        p.className = "coach-section";
        p.innerHTML = '<h2 class="coach-title">Listening assessments</h2>' + overview + entries.map((e) => {
          const r = classifyAssessment(e);
          const stages = Array.isArray(e.stageReviews) ? e.stageReviews : [];
          const details = r ? '<p class="coach-small">' + (r.setMax ? r.setScore + "/" + r.setMax + " independently correct items \xB7 " + r.independentItems + " independent responses." : r.correct === true ? "Correct response." : r.correct === false ? "Incorrect response." : r.recordedCorrect === null ? "No verified score." : "Recorded result: " + (r.recordedCorrect ? "correct" : "incorrect") + " (not verified).") + (r.version !== null ? " \xB7 Evidence v" + r.version : "") + (r.replayCount !== null ? " \xB7 Blind replays: " + r.replayCount + " \xB7 Hint: " + (r.hintUsed ? "used" : "not used") + " \xB7 Technical retakes: " + r.retries : "") + (r.legacyEarlyEndpoint ? " \xB7 Legacy endpoint before blind window." : "") + "</p>" : "";
          return "<details><summary>" + crEsc(e.listeningTitle) + " \xB7 " + (r ? ASSESSMENT_LABELS[r.kind] : crEsc(e.meta)) + "</summary>" + details + stages.map(
            (stage) => '<p class="coach-small">' + crEsc(
              r ? "Recorded response" : L72_HINTS[stage?.index]?.[0] || "Stage review"
            ) + ": " + crEsc(JSON.stringify(stage?.answers ?? {})) + "</p>"
          ).join("") + "</details>";
        }).join("");
        p72El("weekBody").prepend(p);
      }
    }
    function renderOverview() {
      const document = host.document(), state = host.state(), KEYS2 = host.keys(), pairsForKey2 = host.pairsForKey, crPair = host.coachPair, crEsc = host.coachEscape;
      let b = document.getElementById("weekBody");
      if (!b) return;
      let all = [...b.children], top = document.createElement("div");
      top.className = "coach-card";
      let current = state.log.filter((e) => e.coachSessionId && e.type === "pair" && e.mistakes != null).slice(0, 12), avg = current.length ? (current.reduce((s, e) => s + e.mistakes, 0) / current.length).toFixed(1) : "\u2014";
      top.innerHTML = '<div class="coach-overline">Training overview</div><div class="coach-metrics"><div class="coach-metric"><span>Streak</span><b>' + state.streak + '</b></div><div class="coach-metric"><span>Records</span><b>' + state.log.length + '</b></div><div class="coach-metric"><span>Recent switch mistakes</span><b>' + avg + '</b></div></div><p class="coach-small">Last ' + current.length + " measured switch attempts; different tempos may be included.</p><h3>Key A \xB7 working targets</h3>" + pairsForKey2(KEYS2.find((k) => k.id === "A")).map((p) => {
        let c = crPair("A", p);
        return '<div class="u73-progress-row"><b>' + crEsc(p) + "</b><span>" + c.working + " BPM working \xB7 " + (c.stable == null ? "stable unverified" : c.stable + " stable") + "</span></div>";
      }).join("");
      b.prepend(top);
      const lifecycle = skillLifecycleMarkup(state, host.now());
      if (lifecycle) {
        const panel = document.createElement("div");
        panel.innerHTML = lifecycle;
        b.append(panel);
      }
      const reassessment = correctionReassessmentMarkup(state.log, host.now());
      if (reassessment) {
        const panel = document.createElement("div");
        panel.innerHTML = reassessment;
        b.append(panel);
      }
      if (all.length) {
        let d = document.createElement("details");
        d.className = "u73-group";
        d.innerHTML = "<summary>Detailed reports and historical evidence</summary>";
        all.forEach((x) => d.append(x));
        b.append(d);
      }
      organizeDevelopment(document, b, developmentSelected, developmentOpen, (value) => {
        developmentSelected = value;
      });
    }
    return {
      renderStreak,
      renderHistory,
      bindHistoryFilter,
      handleHistoryToggle,
      renderLegacyWeek,
      renderGuidedWeek,
      renderTechnique,
      renderMusical,
      renderStageReviews,
      renderListening,
      renderOverview
    };
  }

  // src/ui/songs-screen.mjs
  function createSongsScreen(host) {
    let selectedSong = null;
    const openSections = /* @__PURE__ */ new Map();
    function renderBase() {
      const document = host.document(), state = host.state(), songFormOpen = host.formOpen(), formStatusOverride = host.formStatusOverride(), pendingFormStatus = host.pendingFormStatus(), songMark = host.marks(), STATUS_LABEL = host.statusLabels(), escapeHtml = host.escapeHtml, round1 = host.round1, chipsHTML = host.chipsHTML, refreshBandChips = host.refreshBandChips;
      var b = document.getElementById("songsBody");
      if (!b) return;
      if (document.getElementById("gt-library-layout")) {
        for (const card of b.querySelectorAll("[data-gt-song-card]")) {
          openSections.set(
            card.id,
            [...card.querySelectorAll("[data-gt-song-section][open]")].map(
              (section) => section.dataset.gtSongSection
            )
          );
        }
      }
      var h = "";
      const literals = createLiteralAttributes();
      if (songFormOpen !== false) {
        var editing = typeof songFormOpen === "string";
        var sg = editing ? state.songs.find(function(x) {
          return x.id === songFormOpen;
        }) : null;
        var fName = sg ? escapeHtml(sg.name) : "", fKey = sg ? escapeHtml(sg.key) : "", fCh = sg ? escapeHtml(sg.chords) : "", fMin = sg ? sg.mins : "", fStrum = sg ? escapeHtml(sg.strum) : "", fStatus = sg ? sg.status : "learning";
        if (formStatusOverride) fStatus = formStatusOverride;
        else if (pendingFormStatus) fStatus = pendingFormStatus;
        h += '<div class="song-form"><h3>' + (editing ? "Edit song" : "Add a song") + '</h3><label>Song name</label><input type="text" id="sf-name" value="' + fName + '" placeholder="Way Maker"><div class="row2"><div><label>Key / capo</label><input type="text" id="sf-key" value="' + fKey + '" placeholder="G  or  Capo 4 &rarr; B"></div><div><label>Length (min)</label><input type="number" id="sf-min" value="' + fMin + '" min="0" step="0.5" placeholder="6"></div></div><label>Chords used</label><input type="text" id="sf-chords" value="' + fCh + '" placeholder="G  C  D  Em"><label>Strum / engine</label><input type="text" id="sf-strum" value="' + fStrum + '" placeholder="Engine 1  or  D DU D DU"><label>Status</label><div class="status-pick"><button data-sfstatus="learning" class="' + (fStatus === "learning" ? "sel" : "") + '">Learning</button><button data-sfstatus="comfortable" class="' + (fStatus === "comfortable" ? "sel" : "") + '">Comfortable</button><button data-sfstatus="ready" class="' + (fStatus === "ready" ? "sel" : "") + '">Ready</button></div><div class="formbtns"><button class="savebtn2" id="sf-save">' + (editing ? "Save changes" : "Add song") + '</button><button class="cancelbtn" id="sf-cancel">Cancel</button></div></div>';
      }
      if (!state.songs.length && songFormOpen === false) {
        h += '<div class="song-empty">No songs yet. Add the songs you\u2019re learning to track them here.</div>';
      } else if (state.songs.length) {
        var songMinsToday = 0;
        state.songs.forEach(function(sg2) {
          songMinsToday += (sg2.todayCount || 0) * (sg2.mins || 0);
        });
        if (songMinsToday > 0) {
          h += '<div class="song-total">Song practice today: <b>' + round1(songMinsToday) + " min</b> across your list</div>";
        }
        state.songs.forEach(function(sg2) {
          var stCls = sg2.status === "ready" ? "ready" : sg2.status === "comfortable" ? "comfortable" : "learning";
          var todayMins = (sg2.todayCount || 0) * (sg2.mins || 0);
          h += '<div class="song-card" ' + literals.attribute("id", "songcard-" + sg2.id) + '><div class="song-head"><div><div class="song-name">' + escapeHtml(sg2.name) + "</div>" + (sg2.key ? '<div class="song-key">' + escapeHtml(sg2.key) + "</div>" : "") + '</div><span class="song-status ' + stCls + '">' + STATUS_LABEL[sg2.status] + '</span></div><div class="song-meta">' + (sg2.chords ? 'Chords: <span class="song-chords">' + escapeHtml(sg2.chords) + "</span><br>" : "") + (sg2.strum ? "Strum: <b>" + escapeHtml(sg2.strum) + "</b> &middot; " : "") + (sg2.mins ? "<b>" + round1(sg2.mins) + " min</b> per run" : "<b>no length set</b>") + '</div><div class="song-marks">' + chipsHTML(
            "data-smk",
            sg2.id,
            songMark[sg2.id] || null,
            'data-bkind="song" data-bsecs="' + Math.round((sg2.mins || 0) * 60) + '"',
            literals.attribute
          ) + '</div><div class="song-practice"><button class="song-count-btn" ' + literals.attribute("data-songplus", sg2.id) + '>+ practiced</button><span class="song-count-txt">today: <b>' + (sg2.todayCount || 0) + "\xD7</b>" + (sg2.mins ? " = <b>" + round1(todayMins) + " min</b>" : "") + " &middot; all-time <b>" + (sg2.totalCount || 0) + '\xD7</b></span></div><div class="song-status-set"><button ' + literals.attribute("data-songstatus", sg2.id + "|learning") + ' class="' + (sg2.status === "learning" ? "sel learning" : "") + '">Learning</button><button ' + literals.attribute("data-songstatus", sg2.id + "|comfortable") + ' class="' + (sg2.status === "comfortable" ? "sel comfortable" : "") + '">Comfortable</button><button ' + literals.attribute("data-songstatus", sg2.id + "|ready") + ' class="' + (sg2.status === "ready" ? "sel ready" : "") + '">Ready</button></div><div class="song-actions"><button class="song-mini" ' + literals.attribute("data-songedit", sg2.id) + '>edit</button><button class="song-mini" ' + literals.attribute("data-songminus", sg2.id) + '>undo count</button><button class="song-mini del" ' + literals.attribute("data-songdel", sg2.id) + ">delete</button></div></div>";
        });
      }
      b.innerHTML = h;
      literals.apply(b);
      refreshBandChips();
      var addBtn = document.getElementById("addSongBtn");
      if (addBtn) addBtn.style.display = songFormOpen !== false ? "none" : "block";
    }
    function arrangement(x) {
      const crEsc = host.coachEscape, v7ProgressionText = host.progressionText;
      let p = x.progressions || { main: x.progression };
      return '<details class="coach-details"><summary>Full chord chart \xB7 approximate timing</summary>' + Object.entries(p).map(
        ([k, v]) => '<p class="coach-small"><b>' + crEsc(k.replaceAll("_", " ")) + "</b> " + crEsc(v7ProgressionText(v)) + "</p>"
      ).join("") + "</details>";
    }
    function songInfo(x) {
      const crEsc = host.coachEscape, fmt = host.formatTime;
      return '<p class="coach-small">' + crEsc(x.key || "") + " \xB7 " + (x.capo == null ? "Capo not specified" : "Capo " + x.capo) + " \xB7 ~" + x.tempo_bpm + " BPM \xB7 " + fmt(Math.round(x.source_duration_seconds)) + "</p>" + (x.current_playable_arrangement ? '<div class="coach-notice">Playable arrangement only: rest through unfamiliar shapes, listen/count and rejoin. No new shapes assigned.</div>' : "") + (x.source_url ? '<a href="' + crEsc(x.source_url) + '" target="_blank" rel="noopener" class="coach-secondary" style="display:inline-block">Open recording</a>' : '<p class="coach-small">Use your original recording separately; source URL is not verified.</p>');
    }
    function renderGuidedPanels() {
      const document = host.document(), state = host.state(), v7Song = host.lookupSong, v7SongInfo = host.songInfo, v7Arrangement = host.arrangement, crGuide = host.guide, crMode = host.mode, crActive = host.active;
      for (let sg of state.songs) {
        let y = v7Song(sg), card = document.getElementById("songcard-" + sg.id);
        if (!y || !card) continue;
        let el = document.createElement("div");
        el.className = "v7-song-panel";
        const literals = createLiteralAttributes();
        el.innerHTML = v7SongInfo(y.data) + v7Arrangement(y.data) + '<button class="coach-secondary coach-full" ' + literals.attribute("data-v7-song", sg.id) + " " + (!crGuide().complete || crMode() === "rest" || crActive() ? "disabled" : "") + '>Optional guided 12-minute practice</button><p class="coach-small">Assigned practice starts from Today. Manual + practiced is a self-report, not a guided assessment.</p>';
        literals.apply(el);
        card.append(el);
      }
    }
    function renderSummaryCards() {
      const document = host.document(), state = host.state();
      for (let s of state.songs) {
        let card = document.getElementById("songcard-" + s.id);
        if (!card) continue;
        let panel = card.querySelector(".v7-song-panel"), details = document.createElement("details");
        details.className = "u73-group";
        details.innerHTML = "<summary>Reference and self-reported history</summary>";
        [...card.children].filter((x) => !x.classList.contains("song-head") && x !== panel).forEach((x) => details.append(x));
        if (panel) {
          let btn = panel.querySelector("[data-v7-song]");
          if (btn) {
            btn.textContent = "Open guided practice";
            card.append(btn);
          }
          details.append(panel);
        }
        let count = document.createElement("p");
        count.className = "coach-small";
        let logs = state.log.filter((e) => e.songId === s.id && e.coachSessionId && e.timedPractice);
        count.textContent = logs.length + " guided sessions \xB7 " + logs.reduce((n, e) => n + (e.recordingPasses || 0), 0) + " recorded passes (v7 reviews)";
        card.append(count, details);
      }
      if (!document.getElementById("gt-library-layout")) return;
      const body = document.getElementById("songsBody");
      if (!body) return;
      body.dataset.gtSongForm = String(host.formOpen() !== false);
      const total = body.querySelector(".song-total");
      if (total) {
        total.firstChild.textContent = "Estimated legacy run time today: ";
        total.lastChild.textContent = " (not measured active practice)";
      }
      const labels3 = body.querySelectorAll(".song-form label");
      ["sf-name", "sf-key", "sf-min", "sf-chords", "sf-strum"].forEach(
        (id2, i) => labels3[i]?.setAttribute("for", id2)
      );
      if (labels3[5]) labels3[5].textContent = "Personal confidence rating";
      if (!state.songs.some((s) => s.id === selectedSong)) selectedSong = null;
      function select(card, focus = true) {
        selectedSong = card ? card.id.slice("songcard-".length) : null;
        for (const item of body.querySelectorAll("[data-gt-song-card]")) {
          const isOpen = item.id === "songcard-" + selectedSong && selectedSong !== null;
          item.dataset.gtSongExpanded = String(isOpen);
          const opener = item.querySelector("[data-gt-song-open]");
          opener.setAttribute("aria-expanded", String(isOpen));
          opener.textContent = isOpen ? "Close song details" : "View song details";
          opener.setAttribute(
            "aria-label",
            (isOpen ? "Close details for " : "View details for ") + item.querySelector(".song-name").textContent
          );
        }
        if (focus && card) focusDestination(card.querySelector("[data-gt-song-open]"));
      }
      for (const song of state.songs) {
        const card = document.getElementById("songcard-" + song.id);
        if (!card) continue;
        const old = card.querySelector(".u73-group");
        if (old) {
          old.replaceWith(...[...old.children].filter((node2) => node2.tagName !== "SUMMARY"));
        }
        card.querySelector(":scope > p.coach-small")?.remove();
        presentSongCard(
          document,
          card,
          songLibraryEvidence(state.log, song.id),
          openSections.get(card.id) || [],
          () => select(selectedSong === song.id ? null : card)
        );
      }
      select(
        selectedSong === null ? null : document.getElementById("songcard-" + selectedSong),
        false
      );
    }
    return { renderBase, arrangement, songInfo, renderGuidedPanels, renderSummaryCards };
  }

  // src/ui/skills-screen.mjs
  function idleSwitch(timer) {
    return !!timer && !timer.run && !timer.completed && timer.elapsed === 0 && timer.left === timer.total && timer.lastTick == null && timer.bpmAtStop == null;
  }
  function installSkillCategoryIntent(view, root, onSelect) {
    view.addEventListener(
      "click",
      (event) => {
        const button2 = event.target?.closest?.("button[data-u73-cat]");
        if (button2 && !button2.disabled && root.contains(button2)) onSelect();
      },
      true
    );
  }
  function createSkillsScreen(host) {
    let directoryOpen = true;
    let captureInstalled = false;
    let categoryFocusRequested = false;
    let previousCategory = null;
    const openKeys = /* @__PURE__ */ new Map();
    function renderLegacyKeys() {
      const document = host.document(), state = host.state(), KEYS2 = host.keys(), CHORDS2 = host.chords(), ENGINES2 = host.engines(), chordsAllClean = host.chordsAllClean, enginesUnlocked = host.enginesUnlocked, pairsForKey2 = host.pairsForKey, pairPassed = host.pairPassed, MIN_SEC = host.minSeconds(), MIN_SEC_MAINT = host.maintenanceSeconds(), ENG_SEC = host.engineSeconds(), UNLOCK_STREAK = host.unlockStreak(), UNLOCK_BPM = host.unlockBpm(), GATE_LEVEL = host.gateLevel(), LEVELS = host.levels(), openPair = host.openPair(), openEng = host.openEngine(), openKey = host.openKey(), honestMark = host.marks(), lastUnlockState = host.lastUnlockState(), pairLevel = host.pairLevel(), timers = host.timers(), makeTimer = host.makeTimer, lastBpmFor = host.lastBpmFor, labelOf = host.labelOf, timerHTML = host.timerHTML, chipsHTML = host.chipsHTML;
      var c = document.getElementById("keys"), h = "";
      KEYS2.forEach(function(k) {
        var g1done = chordsAllClean(k.id);
        var g3open = enginesUnlocked(k.id);
        var pairs = pairsForKey2(k);
        var allPairsPassed = pairs.every(function(pn) {
          return pairPassed(k.id, pn);
        });
        var chordsH = "";
        k.loop.forEach(function(ch) {
          var clean = state.chords[k.id][ch] === true;
          chordsH += '<div class="chordcell' + (clean ? " clean" : "") + '" data-chord="' + k.id + "|" + ch + '"><div class="nm">' + ch + '</div><div class="fr">' + CHORDS2[ch] + '</div><div class="mk">' + (clean ? "\u2713 clean" : "tap if clean") + "</div></div>";
        });
        var g1 = '<div class="gate ' + (g1done ? "done" : "") + '"><div class="gate-head"><span class="gate-num">' + (g1done ? "\u2713" : "1") + '</span><span class="gate-title">Chords clean?</span><span class="gate-status">' + (g1done ? "all clean" : "tap each clean chord") + '</span></div><div class="gate-body"><div class="chordgrid">' + chordsH + "</div></div></div>";
        var keyUnlocked = enginesUnlocked(k.id);
        var minSec = keyUnlocked ? MIN_SEC_MAINT : MIN_SEC;
        var minTxt = keyUnlocked ? "2:00" : "3:00";
        var pairsH = "";
        pairs.forEach(function(pn) {
          var pd = state.pairs[k.id][pn];
          var passed = pairPassed(k.id, pn);
          var isOpen = openPair[k.id] === pn;
          var hm = honestMark[k.id + "|" + pn] || null;
          var pips = "";
          for (var s = 0; s < UNLOCK_STREAK; s++) {
            pips += '<span class="pip' + (s < pd.curStreak ? " on" : "") + '"></span>';
          }
          var tid = "sw-" + k.id + "-" + pn.replace(/[^A-Za-z0-9]/g, "");
          makeTimer(tid, minSec, { sig: "4/4" });
          if (lastUnlockState[k.id] !== keyUnlocked && idleSwitch(timers[tid])) {
            timers[tid].total = minSec;
            timers[tid].left = minSec;
          }
          var lastB = lastBpmFor("pair", "Key of " + k.id + " \xB7 " + pn);
          var bestTxt = pd.bestPassed > 0 ? "Best passed: <b>" + pd.bestPassed + " BPM</b>" : "Not yet passed at any speed";
          var bonusTxt = "";
          [1, 3, 4].forEach(function(bn) {
            if (pd.bonus && pd.bonus[bn]) bonusTxt += " \xB7 L" + bn + " best " + pd.bonus[bn];
          });
          var plv = pairLevel[k.id + "|" + pn] || pd.lastLevel || GATE_LEVEL;
          var tmP = timers[tid];
          var lvLocked = !!(tmP && (tmP.run || tmP.elapsed > 0 || tmP.completed));
          var lvlHTML = '<div class="lvlrow"><div class="lvl-lbl">Strum pattern \xB7 pick before you start \xB7 the gate counts at L2' + (lvLocked ? " \xB7 locked, reset the timer to change" : "") + '</div><div class="lvlchips">';
          [1, 2, 3, 4].forEach(function(ln) {
            lvlHTML += '<button class="lvl' + (plv === ln ? " sel" : "") + (lvLocked ? " dis" : "") + '" data-lvl="' + k.id + "|" + pn + "|" + ln + '">L' + ln + "<small>" + LEVELS[ln].s + "</small></button>";
          });
          lvlHTML += "</div></div>";
          var sprintTid = "sp-" + k.id + "-" + pn.replace(/[^A-Za-z0-9]/g, "");
          makeTimer(sprintTid, 60, { noMetro: true });
          var sMark = honestMark["sprint|" + k.id + "|" + pn] || null;
          var sBestTxt = pd.sprintBest > 0 ? pd.sprintBest + " switches \xB7 set " + (pd.sprintDate || "") + (pd.sprintMark ? " \xB7 " + labelOf(pd.sprintMark) : "") : "No attempts yet";
          var body = "";
          if (isOpen) {
            var instr = keyUnlocked ? "Maintenance mode \u2014 engines are open for this key. Keep " + pn + " warm. Min <b>" + minTxt + "</b> per session, " + UNLOCK_STREAK + " clean in a row still holds the streak." : "Play <b>" + pn + "</b> one switch per beat, continuously. Min <b>" + minTxt + "</b> to count. A streak is tracked per BPM and per pattern level \u2014 change the metronome or the level and the streak restarts. Need <b>" + UNLOCK_STREAK + " clean in a row at the same BPM</b>, at <b>" + UNLOCK_BPM + "+</b> at pattern <b>L2</b> to unlock engines.";
            body = '<div class="pairitem-body"><div class="pair-instr">' + instr + '</div><div class="lastbox">' + (lastB ? "Last session: <b>" + lastB + " BPM</b> \xB7 " : "") + bestTxt + bonusTxt + '</div><div class="streak-now">Streak now: <b>' + pd.curStreak + "/" + UNLOCK_STREAK + "</b> at <b>" + pd.curBpm + " BPM" + (pd.curLevel ? " \xB7 L" + pd.curLevel : " \xB7 level not set yet") + "</b></div>" + lvlHTML + '<div class="pair-ctrl" style="justify-content:flex-end">' + timerHTML(tid, minSec) + "</div>" + chipsHTML(
              "data-pmark",
              k.id + "|" + pn,
              hm,
              'data-bkind="sw" data-bandfor="' + tid + '"'
            ) + '<div style="text-align:right;margin-top:10px"><button class="savebtn" data-savefor="' + tid + '" data-psave="' + k.id + "|" + pn + '"' + (hm && timers[tid] && timers[tid].completed ? "" : " disabled") + '>Log session</button></div><div class="minnote">Logs the metronome BPM showing when you stop. Must run ' + minTxt + '+ to count toward streak.</div><div class="sprint-box"><div class="sprint-lbl">Switch-count sprint \xB7 1:00 fixed \xB7 no metronome</div><div class="sprint-best">Best: <b>' + sBestTxt + '</b></div><div class="sprint-row">' + timerHTML(sprintTid, 60) + '<input type="number" inputmode="numeric" min="0" class="sprint-input" id="spin-' + sprintTid + '" placeholder="count"></div><div class="honest" style="margin-top:8px"><button class="clean' + (sMark === "clean" ? " sel" : "") + '" data-smark="' + k.id + "|" + pn + '" data-v="clean">Mostly clean</button><button class="half' + (sMark === "half" ? " sel" : "") + '" data-smark="' + k.id + "|" + pn + '" data-v="half">About half</button><button class="sloppy' + (sMark === "sloppy" ? " sel" : "") + '" data-smark="' + k.id + "|" + pn + '" data-v="sloppy">Sloppy</button></div><div style="text-align:right;margin-top:8px"><button class="savebtn" data-savefor="' + sprintTid + '" data-spsave="' + k.id + "|" + pn + '"' + (timers[sprintTid] && timers[sprintTid].completed ? "" : " disabled") + ">Save count</button></div></div></div>";
          }
          var headTag;
          if (passed) {
            headTag = '<span class="pairitem-bpm">best ' + pd.bestPassed + "</span>";
          } else if (pd.curStreak > 0) {
            headTag = '<span class="pairitem-bpm dim">' + pd.curStreak + "/" + UNLOCK_STREAK + " @ " + pd.curBpm + "</span>";
          } else if (lastB) {
            headTag = '<span class="pairitem-bpm dim">last ' + lastB + "</span>";
          } else {
            headTag = "";
          }
          pairsH += '<div class="pairitem' + (passed ? " passed" : "") + (isOpen ? " open" : "") + '"><div class="pairitem-head" data-pairtoggle="' + k.id + "|" + pn + '"><span class="pairitem-name">' + pn + '</span><span class="streak-pips">' + pips + "</span>" + headTag + "</div>" + body + "</div>";
        });
        var g2locked = !g1done;
        var g2 = '<div class="gate ' + (allPairsPassed ? "done" : "") + (g2locked ? " locked" : "") + '"><div class="gate-head"><span class="gate-num">' + (allPairsPassed ? "\u2713" : "2") + '</span><span class="gate-title">Clean switches</span><span class="gate-status">' + (g2locked ? "locked" : allPairsPassed ? "all passed" : "play each pair") + '</span></div><div class="gate-body"><div class="pairlist">' + pairsH + "</div></div></div>";
        var engH = "";
        ENGINES2.forEach(function(en) {
          var isOpen = openEng[k.id] === en.n;
          var ed = state.engines[k.id][en.n];
          var tid = "eng-" + k.id + "-" + en.n;
          makeTimer(tid, ENG_SEC, { sig: en.sig });
          var ehm = honestMark["eng|" + k.id + "|" + en.n] || null;
          var epips = "";
          for (var es = 0; es < UNLOCK_STREAK; es++) {
            epips += '<span class="pip' + (es < ed.curStreak ? " on" : "") + '"></span>';
          }
          var ebestTxt = ed.bestPassed > 0 ? "Best clean: <b>" + ed.bestPassed + " BPM</b>" : "Not yet cleared at any speed";
          var body = "";
          if (isOpen) {
            body = '<div class="eng-body"><div class="pattern">' + en.pat + "</div>" + (en.note ? '<div class="pattern-note">' + en.note + "</div>" : "") + '<div class="lastbox">' + ebestTxt + ' \xB7 set your strum speed on the metronome up top</div><div class="streak-now">Streak now: <b>' + ed.curStreak + "/" + UNLOCK_STREAK + "</b> at <b>" + ed.curBpm + ' BPM</b></div><div class="eng-ctrl" style="justify-content:flex-end">' + timerHTML(tid, ENG_SEC) + "</div>" + chipsHTML(
              "data-emark",
              k.id + "|" + en.n,
              ehm,
              'data-bkind="sw" data-bandfor="' + tid + '"'
            ) + '<div style="text-align:right;margin-top:10px"><button class="savebtn" data-savefor="' + tid + '" data-esave="' + k.id + "|" + en.n + "|" + en.name + '"' + (ehm && timers[tid] && timers[tid].completed ? "" : " disabled") + '>Log session</button></div><div class="minnote">3 clean in a row at the same BPM clears this engine at that speed. No BPM gate \u2014 climb freely.</div></div>';
          }
          var eTag = ed.bestPassed > 0 ? '<span class="pairitem-bpm">best ' + ed.bestPassed + "</span>" : ed.curStreak > 0 ? '<span class="pairitem-bpm dim">' + ed.curStreak + "/" + UNLOCK_STREAK + " @ " + ed.curBpm + "</span>" : "";
          engH += '<div class="eng' + (isOpen ? " open" : "") + '"><div class="eng-head" data-engtoggle="' + k.id + "|" + en.n + '"><span class="eng-num">' + en.n + '</span><span class="eng-name">' + en.name + '</span><span class="streak-pips" style="margin-right:6px">' + epips + "</span>" + eTag + '<span class="eng-sig">' + en.sig + "</span></div>" + body + "</div>";
        });
        var g3 = '<div class="gate ' + (g3open ? "" : "locked") + '"><div class="gate-head"><span class="gate-num">3</span><span class="gate-title">Strum engines</span><span class="gate-status">' + (g3open ? "all 8 open" : "locked") + '</span></div><div class="gate-body"><div class="engines">' + engH + "</div></div></div>";
        var isKeyOpen = openKey[k.id] === true;
        var phase = g3open ? "engines open" : g1done ? "switch phase" : "chord phase";
        var passedCount = pairs.filter(function(pn) {
          return pairPassed(k.id, pn);
        }).length;
        var summaryBits = [];
        if (!g1done) {
          var cleanC = k.loop.filter(function(ch) {
            return state.chords[k.id][ch] === true;
          }).length;
          summaryBits.push("chords " + cleanC + "/" + k.loop.length);
        } else if (!g3open) {
          summaryBits.push("switches " + passedCount + "/" + pairs.length + " passed");
        } else {
          var engCleared = ENGINES2.filter(function(en) {
            return state.engines[k.id][en.n].bestPassed > 0;
          }).length;
          summaryBits.push("engines " + engCleared + "/" + ENGINES2.length);
        }
        var keySummary = phase + " \xB7 " + summaryBits.join(" \xB7 ");
        h += '<div class="kcard' + (isKeyOpen ? " open" : " closed") + '"><div class="kcard-head" data-keytoggle="' + k.id + '"><div class="kcard-head-l"><h3>Key of ' + k.id + '</h3></div><div class="kcard-head-r"><span class="kcard-summary">' + keySummary + '</span><span class="kcard-chev">' + (isKeyOpen ? "\u25BE" : "\u25B8") + "</span></div></div>" + (isKeyOpen ? '<div class="kcard-body">' + g1 + g2 + g3 + "</div>" : "") + "</div>";
        lastUnlockState[k.id] = keyUnlocked;
      });
      c.innerHTML = h;
    }
    function renderGuidedKeys() {
      const document = host.document(), state = host.state(), timers = host.timers(), crPair = host.coachPair, slugOf = host.slugOf, crBpmMetrics = host.bpmMetrics, crProgressSmall = host.progressSmall, crChord = host.coachChord, crExtraFormFor = host.extraForm, crPreview = host.preview;
      var root = document.getElementById("keys");
      root.querySelectorAll("[data-chord]").forEach(function(el) {
        var c = el.dataset.chord.split("|")[1];
        if (c === "A") {
          el.title = "Your A fingering: middle D2, index G2, ring B2";
          var f = el.querySelector(".fr");
          if (f)
            f.innerHTML = 'x02220 <span style="display:block;font-size:10px;color:var(--teal)">2\u20131\u20133</span>';
        }
      });
      root.querySelectorAll("[data-pairtoggle]").forEach(function(el) {
        var parts = el.dataset.pairtoggle.split("|"), k = parts[0], p = parts[1], c = crPair(k, p), pd = state.pairs[k][p], tag = el.querySelector(".pairitem-bpm"), pips = el.querySelector(".streak-pips");
        if (pips) pips.hidden = true;
        if (tag) tag.textContent = "best " + (pd.bestPassed || "\u2014") + " \xB7 " + c.working + " working";
      });
      root.querySelectorAll(".pairitem.open").forEach(function(el) {
        var head = el.querySelector("[data-pairtoggle]");
        if (!head) return;
        var parts = head.dataset.pairtoggle.split("|"), k = parts[0], p = parts[1], c = crPair(k, p), pd = state.pairs[k][p], body = el.querySelector(".pairitem-body"), tid = "sw-" + k + "-" + slugOf(p);
        if (!body) return;
        var instr = body.querySelector(".pair-instr");
        if (instr)
          instr.innerHTML = "L2 progression now uses 3+1 day consolidation and retention. The guided plan is in Today. This card is optional extra practice.";
        var sn = body.querySelector(".streak-now");
        if (sn) sn.innerHTML = crBpmMetrics(c, pd.bestPassed) + crProgressSmall(c);
        var note = body.querySelector(".minnote");
        if (note)
          note.textContent = "Extra sessions are logged with exact counts, but do not award CRS credit or unlock a new chord gate.";
        if (instr) {
          var cs = document.createElement("div");
          cs.className = "coach-chords";
          cs.innerHTML = p.split("\u2192").map(crChord).join("");
          instr.after(cs);
        }
        var old = body.querySelector("[data-pmark]");
        if (old) {
          var group2 = old.closest(".honest") || old.parentElement;
          var form = document.createElement("div");
          form.innerHTML = crExtraFormFor({ type: "pair", seconds: timers[tid].total }, tid);
          group2.replaceWith(form.firstElementChild);
        }
        var saveBtn = body.querySelector("[data-psave]");
        if (saveBtn) {
          saveBtn.disabled = !timers[tid].completed;
          saveBtn.textContent = "Log exact result";
        }
      });
      root.querySelectorAll(".eng.open").forEach(function(el) {
        var head = el.querySelector("[data-engtoggle]");
        if (!head) return;
        var p = head.dataset.engtoggle.split("|"), tid = "eng-" + p[0] + "-" + p[1], old = el.querySelector("[data-emark]");
        if (old && timers[tid]) {
          var group2 = old.closest(".honest") || old.parentElement, form = document.createElement("div");
          form.innerHTML = crExtraFormFor({ type: "engine", seconds: timers[tid].total }, tid);
          group2.replaceWith(form.firstElementChild);
        }
        var sb = el.querySelector("[data-esave]");
        if (sb) sb.disabled = !timers[tid].completed;
      });
      root.querySelectorAll("[data-cr-extra]").forEach(function(f) {
        crPreview(f, false);
      });
    }
    function button2(label, action, detail, disabled = false) {
      const crEsc = host.coachEscape;
      return '<button type="button" class="u73-row" data-u73-open="' + crEsc(action) + '" ' + (disabled ? "disabled" : "") + "><span><strong>" + crEsc(label) + "</strong><small>" + crEsc(detail || "") + '</small></span><span aria-hidden="true">\u203A</span></button>';
    }
    function renderLibrary() {
      const document = host.document(), state = host.state(), crEnabled = host.guidedEnabled, u73Free = host.free, u73Pending = host.pending, parseTid = host.parseTimerId, openKey = host.openKey(), openPair = host.openPair(), openEng = host.openEngine(), crRenderKeys = host.renderKeys, U73_REINFORCE = host.reinforce(), u73Category = host.category(), KEYS2 = host.keys(), ENGINES2 = host.engines(), WARMUPS2 = host.warmups(), chordsAllClean = host.chordsAllClean, enginesUnlocked = host.enginesUnlocked, pairsForKey2 = host.pairsForKey, crEsc = host.coachEscape, crMode = host.mode, crActive = host.active, crPair = host.coachPair, u73Button = host.button, crEnsure = host.coach, u731Initial = host.techInitial, fmt = host.formatTime, v7F = host.fullF, today = localProtectionDay();
      let root = document.getElementById("u73Library");
      if (!root || !crEnabled()) return;
      let free = u73Free(), pending = u73Pending();
      const enhanced = !!document.getElementById("gt-library-layout");
      if (enhanced && !captureInstalled && document.defaultView) {
        installSkillCategoryIntent(document.defaultView, root, () => {
          directoryOpen = false;
          categoryFocusRequested = true;
        });
        captureInstalled = true;
      }
      if (enhanced && previousCategory && root.querySelector("[data-gt-skill-detail]")) {
        openKeys.set(
          previousCategory,
          [...root.querySelectorAll("[data-gt-key][open]")].map((el) => el.dataset.gtKey)
        );
      }
      root.hidden = !!pending;
      document.getElementById("warmupDetails").classList.toggle("u73-legacy", !!pending);
      document.getElementById("keys").classList.toggle("u73-legacy", !!pending);
      if (pending) {
        let p = parseTid(pending);
        if (p) {
          openKey[p.k] = true;
          if (p.pn) openPair[p.k] = p.pn;
          if (p.kind === "eng") openEng[p.k] = p.n;
          crRenderKeys();
        }
        return;
      }
      const cats = [
        ["switches", "Chord switches"],
        ["engines", "Rhythm engines"],
        ["tech", "Technique & picking"],
        ["barre", "Full F barre"],
        ["sprint", "Switch-count sprint"],
        ["chords", "Chord shapes"],
        ["ear", "Ear & theory"]
      ];
      let h = '<h2 class="u73-heading">Skills</h2><p class="coach-small">' + (free ? U73_REINFORCE : crMode() === "rest" ? "Recovery: physical practice locked." : "Optional sessions open after Today is complete.") + '</p><div class="u73-tabs">' + cats.map(
        ([id2, n]) => '<button class="coach-secondary" data-u73-cat="' + id2 + '" aria-pressed="' + (id2 === u73Category) + '">' + n + "</button>"
      ).join("") + "</div>";
      if (["switches", "engines", "sprint", "chords"].includes(u73Category)) {
        for (let k of [...KEYS2].sort((a, b) => a.id === "A" ? -1 : b.id === "A" ? 1 : 0)) {
          let gate = chordsAllClean(k.id) || enginesUnlocked(k.id), eng = enginesUnlocked(k.id);
          h += '<details class="u73-group" ' + (k.id === "A" ? "open" : "") + "><summary>Key " + crEsc(k.id) + " <small>" + (!gate ? "Chord gate pending" : eng ? "Engines unlocked" : "Chord switches open") + "</small></summary>";
          if (u73Category === "chords") {
            h += k.loop.map(
              (c) => u73Button(
                c,
                "chord|" + k.id + "|" + c,
                state.chords[k.id][c] ? "Previously marked clean" : "Check fingering and clarity",
                crMode() === "rest" || !!crActive()
              )
            ).join("");
          } else if (u73Category === "engines") {
            h += ENGINES2.map(
              (en) => u73Button(
                "E" + en.n + " \xB7 " + en.name,
                "engine|" + k.id + "|" + en.n,
                eng ? state.engines[k.id][en.n].curBpm + " BPM \xB7 2:00" : "Engine gate locked",
                !free || !eng
              )
            ).join("");
          } else {
            h += pairsForKey2(k).map((p) => {
              let c = crPair(k.id, p), s = u73Category === "sprint", protection = pairProtection(c, today);
              return u73Button(
                p,
                (s ? "sprint" : "pair") + "|" + k.id + "|" + p,
                protection === "verified" ? "Retention passed today" : protection === "pending" ? "Retention pending" : s ? "1:00 \xB7 no metronome" : c.working + " BPM \xB7 " + (eng ? "2:00" : "3:00"),
                !free || !gate || !!protection
              );
            }).join("");
          }
          h += "</details>";
        }
      } else if (u73Category === "tech") {
        h += WARMUPS2.map((w, i) => {
          let a = crEnsure().tech?.[String(i)] || {
            working: u731Initial(i),
            days: [],
            status: "development"
          }, blocked = !!techniqueProtection(a, today, i === 8 ? 2 : 3);
          return u73Button(
            w.name,
            "warmup|" + i,
            blocked ? "Retention / maintenance scheduled" : fmt(w.sec) + " \xB7 " + a.working + " BPM",
            !free || blocked
          );
        }).join("");
      } else if (u73Category === "barre") {
        let w = v7F(), blocked = !!techniqueProtection(w, today, 3);
        h += u73Button(
          "Full F major \xB7 133211",
          "barre",
          blocked ? "Retention / maintenance scheduled" : "2:00 \xB7 clarity, not speed",
          !free || blocked
        );
      } else
        h += u73Button("Listening and pulse", "ear", "2:00 \xB7 no metronome", !free) + u73Button("Theory reflection", "theory", "2:00 \xB7 hands-free", !free);
      root.innerHTML = h;
      if (!enhanced) return;
      previousCategory = u73Category;
      root.dataset.gtSkillsDirectory = String(directoryOpen);
      const tabs = root.querySelector(".u73-tabs");
      const content = document.createElement("section");
      content.dataset.gtSkillDetail = "";
      const back = document.createElement("button");
      back.type = "button";
      back.className = "coach-secondary gt-library-back";
      back.dataset.gtSkillsHome = "";
      back.textContent = "\u2039 All skills";
      const heading = document.createElement("h3");
      heading.tabIndex = -1;
      heading.textContent = cats.find(([id2]) => id2 === u73Category)?.[1] || "Exercises";
      content.append(back, heading);
      const keys2 = [...KEYS2].sort((a, b) => a.id === "A" ? -1 : b.id === "A" ? 1 : 0);
      [...root.querySelectorAll(".u73-group")].forEach((group2, i) => {
        group2.dataset.gtKey = keys2[i].id;
        group2.open = (openKeys.get(u73Category) || ["A"]).includes(keys2[i].id);
      });
      content.append(
        ...[...root.children].filter((node2) => node2 !== tabs && !["H2", "P"].includes(node2.tagName))
      );
      root.append(content);
      if (categoryFocusRequested) {
        categoryFocusRequested = false;
        focusDestination(heading);
      }
      back.addEventListener("click", () => {
        directoryOpen = true;
        root.dataset.gtSkillsDirectory = "true";
        focusDestination(tabs.querySelector('[aria-pressed="true"]'));
      });
    }
    function renderOptionalPanel() {
      const document = host.document(), x734Queue = host.queue, u73Free = host.free, x734Next = host.next, x734Done = host.done, x734Catalog = host.catalog, x734Draft = host.draft(), fmt = host.formatTime, crEsc = host.coachEscape;
      let root = document.getElementById("u73Library");
      const manager = document.getElementById("gtOptionalFields");
      if (!root || root.hidden) {
        if (manager)
          manager.textContent = "Resolve pending practice before managing optional lessons.";
        return;
      }
      let q = x734Queue(), free = u73Free(), next = q ? x734Next(q) : -1, done = q ? q.tasks.reduce((n, t, i) => n + (x734Done(q, i) ? t.seconds : 0), 0) : 0, cat = new Map(x734Catalog());
      let h = '<details class="u73-group" ' + (q && next >= 0 ? "open" : "") + '><summary>Custom extra practice</summary><p class="coach-small">Optional technical and corrective cards, separate from Today. Maximum 20 minutes; full F up to 3 minutes per list. No progression credit; protected skills remain locked.</p>';
      if (q) {
        h += "<p><b>" + fmt(done) + " / " + fmt(q.tasks.reduce((n, t) => n + t.seconds, 0)) + "</b> \xB7 " + (next < 0 ? "Complete" : "Next card " + (next + 1) + " / " + q.tasks.length) + "</p>" + q.tasks.map(
          (t, i) => '<p class="coach-small">' + (x734Done(q, i) ? "\u2713 " : i === next ? "\u2192 " : "") + crEsc(cat.get(t.action) || t.action) + " \xB7 " + fmt(t.seconds) + "</p>"
        ).join("") + '<button class="coach-primary coach-full" id="x734Next" ' + (!free || next < 0 ? "disabled" : "") + '>Open next extra card</button><button class="coach-secondary coach-full" id="x734Cancel" ' + (!free ? "disabled" : "") + ">Close optional list</button>";
      }
      const form = '<label class="coach-label">Import coach extra-practice JSON<input id="x734File" type="file" accept=".json,application/json" ' + (!free ? "disabled" : "") + '></label><details class="coach-details"><summary>Build manually</summary><label class="coach-label">Exercise<select id="x734Action">' + [...cat].map(([a, n]) => '<option value="' + crEsc(a) + '">' + crEsc(n) + "</option>").join("") + '</select></label><label class="coach-label">Minutes (0.5 steps)<input id="x734Minutes" type="number" min="1" max="10" step="0.5" value="3"></label><label class="coach-label">BPM (blank = current)<input id="x734Bpm" type="number" min="30" max="250" inputmode="numeric"></label><label class="coach-label">Rhythm level<select id="x734Level">' + [1, 2, 3, 4].map((n) => "<option " + (n === 2 ? "selected" : "") + ">" + n + "</option>").join("") + '</select></label><label><input id="x734Quiet" type="checkbox"> Quiet / no metronome</label><label class="coach-label">Instructions<textarea id="x734Note" maxlength="600"></textarea></label><button class="coach-secondary coach-full" id="x734Add" ' + (!free ? "disabled" : "") + '>Add card to list</button><div id="x734Draft">' + x734Draft.map(
        (t, i) => "<p>" + crEsc(cat.get(t.action)) + " \xB7 " + fmt(t.seconds) + ' <button class="coach-secondary" data-x734-remove="' + i + '">Remove</button></p>'
      ).join("") + '</div><button class="coach-primary coach-full" id="x734Create" ' + (!free || !x734Draft.length ? "disabled" : "") + ">Save " + fmt(x734Draft.reduce((n, t) => n + t.seconds, 0)) + ' optional list</button></details><p class="coach-error" id="x734Error"></p>';
      let box = document.createElement("div");
      box.id = "x734Panel";
      if (manager) {
        const builderOpen = manager.querySelector("details")?.open === true;
        manager.innerHTML = '<p class="coach-small">' + (free ? "Optional list management. No progression credit." : "Complete Today and resolve pending work before importing or building extras.") + "</p>" + form;
        if (builderOpen) manager.querySelector("details").open = true;
        box.innerHTML = q ? h + "</details>" : "";
      } else box.innerHTML = h + form + "</details>";
      if (document.getElementById("gt-library-layout")) {
        const heading = box.querySelector("summary");
        if (heading) heading.textContent = "Assigned extra lessons";
      }
      root.querySelector("#x734Panel")?.remove();
      if (!manager || q) root.querySelector(".u73-tabs")?.before(box);
    }
    return { renderLegacyKeys, renderGuidedKeys, button: button2, renderLibrary, renderOptionalPanel };
  }

  // src/plans/allocation-summary.mjs
  var sec = (n) => Number.isFinite(n) && n >= 0 ? n : 0;
  function actual(row) {
    for (const n of [row.allocationActiveMs, row.assessmentActiveMs])
      if (Number.isFinite(n) && n >= 0) return n / 1e3;
    return sec(row.secs);
  }
  function summarizeAllocation(state, guide, day2, planId, active) {
    const rows = (state.log || []).filter(
      (r) => allocationDay(r.dayKey) === allocationDay(day2) && r.coachCompleted === true && (!r.coachPlanId || r.coachPlanId === planId)
    );
    const result2 = {
      assigned: guide.total,
      resolved: guide.seconds,
      remaining: Math.max(0, guide.total - guide.seconds),
      completedActual: 0,
      unused: 0,
      generatedAudio: 0,
      unknown: 0,
      activeActual: 0,
      activeStatus: null,
      hasAllocation: false
    };
    const seen = /* @__PURE__ */ new Set();
    for (const t of guide.done) {
      const key = signature(t);
      if (restMatches(state, t, day2, key, planId)) {
        result2.unused += t.seconds;
        result2.hasAllocation = true;
        continue;
      }
      const matches = rows.filter((r2) => matchesSlot(r2, t, day2, planId, key));
      const r = matches.find((x) => !x.coachSessionId || !seen.has(x.coachSessionId));
      if (!r) {
        result2.unknown++;
        continue;
      }
      if (r.coachSessionId) seen.add(r.coachSessionId);
      const timed2 = actual(r);
      result2.completedActual += timed2;
      result2.unused += Math.max(0, t.seconds - timed2);
      if (Number.isFinite(r.assessmentActiveMs))
        result2.generatedAudio += sec(r.assessmentActiveMs) / 1e3;
      if (r.allocationPolicy === 1) result2.hasAllocation = true;
    }
    if (active && allocationDay(active.day) === allocationDay(day2) && guide.roster.some(
      (t) => t.id === active.task?.id && signature(t) === active.task.rawSignature
    ) && !guide.done.some((t) => t.id === active.task.id) && (!active.task.planId || active.task.planId === planId)) {
      result2.activeStatus = active.status;
      result2.activeActual = Number.isFinite(active.l72?.actualMs) ? sec(active.l72.actualMs) / 1e3 : Number.isFinite(active.s71?.actualMs) ? sec(active.s71.actualMs) / 1e3 : Number.isFinite(active.remainingMs) ? Math.max(0, active.task.seconds - active.remainingMs / 1e3) : 0;
    }
    return result2;
  }
  function flexibleRoster(guide) {
    return guide.total === 4560 && guide.roster.filter((t) => t.type === "corrective").length < 4 || guide.roster.some((t) => t.learningObjective || t.type === "corrective" && t.key && t.pair);
  }
  function allocationSummaryHTML(summary) {
    const time2 = (s) => {
      const seconds2 = Math.floor(sec(s));
      return Math.floor(seconds2 / 60) + "m " + seconds2 % 60 + "s";
    };
    return '<div class="coach-notice"><strong>Practice allocation</strong><br>Assigned: ' + time2(summary.assigned) + " \xB7 Resolved: " + time2(summary.resolved) + "<br>Completed guided time: " + time2(summary.completedActual) + " \xB7 Unused resolved time: " + time2(summary.unused) + "<br>Unresolved assignment: " + time2(summary.remaining) + (summary.generatedAudio ? "<br>Generated lesson audio (includes teaching): " + time2(summary.generatedAudio) : "") + (summary.activeStatus ? "<br>Current attempt (not yet logged): " + time2(summary.activeActual) + (summary.activeStatus === "paused" ? " \xB7 paused" : summary.activeStatus === "finished" ? " \xB7 awaiting result" : "") : "") + (summary.unknown ? "<br>Some historical completions lack matching timed evidence." : "") + "</div>";
  }

  // src/ui/today-screen.mjs
  function createTodayScreen(host) {
    function renderLegacyWarmup() {
      const document = host.document(), dayStatus = host.dayStatus, WARMUPS2 = host.warmups(), makeTimer = host.makeTimer, wuMark = host.warmMarks(), lastBpmFor = host.lastBpmFor, timers = host.timers(), timerHTML = host.timerHTML, chipsHTML = host.chipsHTML, squeezeCardHTML = host.squeezeCard, refreshBandChips = host.refreshBandChips, refreshStartButtons = host.refreshStartButtons;
      var c = document.getElementById("warmup"), h = "";
      var st = dayStatus(), vis, head = "";
      host.setWarmSignature(host.warmSignature());
      if (st.complete) {
        vis = WARMUPS2.map(function(w, i) {
          return i;
        });
        head = `<div class="lockbanner open">Extra drills: today's target is met, so every warm-up is open.</div>`;
      } else if (st.core.complete) {
        c.innerHTML = `<div class="lockbanner">Warm-up core is done and locked. Extra drills open when today's target is met.</div>`;
        return;
      } else {
        vis = st.core.pool;
        head = `<div class="lockbanner part">Today's core: ` + st.core.remaining + " left" + (st.core.pick ? " \xB7 pick 1 ninja pair and 2 rubber-stamp strings" : "") + ". Other drills open as extras after today's target.</div>";
      }
      vis.forEach(function(i) {
        var w = WARMUPS2[i];
        var id2 = "wu" + i;
        makeTimer(id2, w.sec, { sig: "4/4" });
        if (wuMark[i] === void 0) wuMark[i] = null;
        var mk = wuMark[i];
        var lastW = lastBpmFor("warmup", w.name);
        h += '<div class="drill" id="drill-wu' + i + '"><div class="drill-top"><div><div class="drill-name">' + w.name + '</div><div class="drill-desc">' + w.desc + "</div></div>" + timerHTML(id2, w.sec) + '</div><div class="lastbox">' + (lastW ? "Last session: <b>" + lastW + " BPM</b>" : "No sessions logged yet") + "</div>" + chipsHTML(
          "data-wupf",
          i,
          mk,
          'data-bkind="' + (i === 8 || i === 9 ? "sw" : "wu") + '" data-bandfor="' + id2 + '"'
        ) + '<div style="text-align:right;margin-top:8px"><button class="savebtn" data-savefor="' + id2 + '" data-wusave="' + i + '"' + (mk && timers[id2] && timers[id2].completed ? "" : " disabled") + ">Log</button></div></div>";
      });
      if (st.core.sqReq || st.complete) h += squeezeCardHTML();
      c.innerHTML = head + h;
      refreshBandChips();
      refreshStartButtons();
    }
    function squeezeCard() {
      const state = host.state(), SQ_SEC = host.squeezeSeconds(), SQ_NAME = host.squeezeName(), makeTimer = host.makeTimer, timers = host.timers(), timerHTML = host.timerHTML;
      makeTimer("sq", SQ_SEC, { noMetro: true });
      var last = null;
      for (var i = 0; i < state.log.length; i++) {
        var e = state.log[i];
        if (e.type === "warmup" && e.head === SQ_NAME) {
          last = e;
          break;
        }
      }
      var tm = timers.sq;
      return '<div class="drill" id="drill-sq"><div class="drill-top"><div><div class="drill-name">' + SQ_NAME + '</div><div class="drill-desc">Thumb behind the neck, index flat across all 6 strings, squeeze 5 s, release fully, walk up and down the frets. No strumming, no metronome, no mark.</div></div>' + timerHTML("sq", SQ_SEC) + '</div><div class="lastbox">' + (last ? "Last done: <b>" + escapeMarkup(String(last.date)) + "</b>" : "Not logged yet") + '</div><div style="text-align:right;margin-top:8px"><button class="savebtn" data-savefor="sq" data-sqsave="1"' + (tm && tm.completed ? "" : " disabled") + ">Log</button></div></div>";
    }
    function renderLegacyToday() {
      const document = host.document(), window = host.window(), dayStatus = host.dayStatus, dayMode = host.dayMode, curDow = host.dayOfWeek, budget = host.budget, DOW_NAMES = host.dayNames(), PLAN = host.planDefaults(), activePlan = host.activePlan, escapeHtml = host.escapeHtml, timedSecsToday = host.timedSecsToday, todayKey = host.todayKey, STREAK_SEC = host.streakSeconds(), budRow = host.budgetRow, WARMUPS2 = host.warmups(), WU_TARGET = host.warmTargets(), fmt = host.formatTime, bandText = host.bandText, titem = host.taskRow, SQ_NAME = host.squeezeName(), wrapBlock = host.wrapBlock, todayLogs = host.todayLogs, isAHead = host.isAHead, MIN_SEC = host.minSeconds(), MIN_SEC_MAINT = host.maintenanceSeconds(), A_PAIRS = host.aPairs(), pairTarget = host.pairTarget, UNLOCK_STREAK = host.unlockStreak(), tgoBtn = host.goButton, weakestA = host.weakestA, maintTasks = host.maintenanceTasks, engTarget = host.engineTarget, ENGINES2 = host.engines(), songPlanToday = host.songPlan, round1 = host.round1, computeNext = host.computeNext, renderNextBar = host.renderNextBar;
      var el = document.getElementById("today");
      if (!el) return;
      var st = dayStatus(), m = dayMode(), dow = curDow(), isG = dow !== 2 && dow !== 4 && dow !== 6, core = st.core, t = st.t, bd = budget();
      var h = "";
      const literals = createLiteralAttributes();
      h += '<div class="thead"><b>' + DOW_NAMES[dow] + " \xB7 " + (dow === 0 ? "light day" : isG ? "G day" : "D day") + '</b><span class="tmode">' + (m === "short" ? "SHORT DAY" : m === "rest" ? "HANDS REST" : "NORMAL") + "</span></div>";
      h += '<div class="tmodes three"><button data-tmode="short" class="' + (m === "short" ? "on" : "") + '">Short day</button><button data-tmode="rest" class="' + (m === "rest" ? "on" : "") + '">Hands rest day</button><button data-tpain="1" class="pain">Pain: stop</button></div>';
      h += '<div class="tnote">Pain or an index flare? Tap Pain: stop. It logs a note and switches today to Hands rest day. Tap a mode again to return to normal.</div>';
      var pl = activePlan();
      if (pl && pl.note) h += '<div class="tstatus"><b>Plan:</b> ' + escapeHtml(pl.note) + "</div>";
      if (st.complete) {
        h += `<div class="tstatus met"><b>Today's target is met.</b> Free practice and extra drills are open. Anything more is extra for you.</div>`;
      } else {
        var nxt = !core.complete ? "Warm-up core (" + core.remaining + " left)" : !st.aMet ? "Key A block (" + st.a.count + "/" + t.aN + " sessions)" : !st.mMet ? "Maintenance (" + Math.max(0, Math.ceil((t.maintSec - st.m.sec) / 60)) + " min left)" : t.songSec === 1 ? "Songs (1 run-through)" : "Songs (" + Math.max(0, Math.ceil((t.songSec - st.s.sec) / 60)) + " min left)";
        h += '<div class="tstatus">Next: <b>' + nxt + "</b></div>";
      }
      var tsec = timedSecsToday(), counted = host.state().lastDay === todayKey();
      h += '<div class="tstatus' + (counted ? " met" : "") + '">' + (counted ? "<b>Streak day counted.</b> " + Math.round(tsec / 60) + " min logged today." : "Streak day: <b>" + Math.floor(tsec / 60) + " / " + STREAK_SEC / 60 + " min</b> logged. " + Math.max(0, Math.ceil((STREAK_SEC - tsec) / 60)) + " min to go.") + "</div>";
      var wPlan = core.short ? 4 : core.sqReq ? PLAN.warmMin : PLAN.warmMin - 2;
      if (m === "normal") {
        var amMin = PLAN.warmMin + t.aN * 3, pmMin = Math.round(t.maintSec / 60) + PLAN.songMin;
        h += '<div class="tnote2" style="margin:0 0 8px">Today about ' + (amMin + pmMin) + " min. Split it if you like: morning = " + (t.aN > 0 ? "blocks 1-2" : "block 1") + " (about " + amMin + " min), evening = blocks 3-4 (about " + pmMin + " min). Keep the order. Stop at any pain.</div>";
      }
      h += budRow("Warm-up core", bd.w, wPlan);
      h += budRow("Key A", bd.a, t.aN * 3);
      h += budRow("Maintenance", bd.m, Math.round(t.maintSec / 60));
      h += budRow("Songs", bd.s, PLAN.songMin);
      var order = core.short ? [0] : [0].concat(core.nIdx, core.rIdx, [8, 9]);
      var b1 = '<div class="tblock-h"><b>1 \xB7 Warm-up core</b><span>' + (core.complete ? "done" : core.remaining + " left") + "</span></div>";
      if (core.pick)
        b1 += '<div class="tnote2" style="margin:0 0 4px">Light day: pick 1 ninja pair and any 2 rubber-stamp strings.</div>';
      order.forEach(function(i) {
        var w = WARMUPS2[i], kd = i === 8 || i === 9 ? "sw" : "wu", bp = WU_TARGET[i] || 0;
        b1 += titem(
          core.done(i),
          w.name,
          fmt(w.sec) + (bp ? " \xB7 " + bp + " BPM" : "") + '<span class="bandline">' + bandText(kd, bp, w.sec) + "</span>",
          ""
        );
      });
      if (core.sqReq)
        b1 += titem(
          core.sqDone,
          SQ_NAME,
          "2:00 \xB7 timer in the Warm-up section \xB7 required \xB7 no mark",
          ""
        );
      else
        b1 += '<div class="tnote2">Hands rest day: the squeeze walk is skipped to protect the index.</div>';
      if (core.short)
        b1 += '<div class="tnote2">Short day (10 minutes): 1-2-3-4, squeeze timer, 1 Key A session, 1 song run-through.</div>';
      h += wrapBlock(1, b1, core.complete, "");
      var b2;
      if (t.aN === 0) {
        b2 = '<div class="tblock-h"><b>2 \xB7 Key A</b><span>skipped today</span></div><div class="tnote2" style="margin:0">' + (m === "rest" ? "Hands rest day: switch sessions are locked." : "Light day: no Key A block. Key A stays open if you want it.") + "</div>";
      } else {
        b2 = '<div class="tblock-h"><b>2 \xB7 Key A \xB7 ' + t.aN + " \xD7 3:00 \xB7 pattern L2</b><span>" + st.a.count + "/" + t.aN + "</span></div>";
        if (m === "short")
          b2 += '<div class="tnote2" style="margin:0 0 4px">Short day: 1 session counts. Pick any pair.</div>';
        var pairsDone = {};
        todayLogs().forEach(function(e) {
          if (e.type === "pair" && isAHead(e.head) && (e.secs || 0) >= MIN_SEC)
            pairsDone[e.head] = (pairsDone[e.head] || 0) + 1;
        });
        var covered = 0;
        A_PAIRS.forEach(function(pn) {
          var pd = host.state().pairs.A[pn], tg = pairTarget("A", pn), dn = (pairsDone["Key of A \xB7 " + pn] || 0) > 0;
          if (dn) covered++;
          b2 += titem(
            dn,
            pn,
            tg + " BPM \xB7 L2 \xB7 now " + pd.curStreak + "/" + UNLOCK_STREAK + " @ " + pd.curBpm + '<span class="bandline">' + bandText("sw", tg, 180) + "</span>",
            dn ? "" : tgoBtn('data-tgo="pair|A|' + pn + "|" + tg + '"')
          );
        });
        if (m !== "short") {
          var weak = weakestA(), reps = Math.max(0, Math.min(3, st.a.count - covered)), wtg = pairTarget("A", weak);
          b2 += titem(
            reps >= 3,
            "Repeat the weakest pair: " + weak,
            reps + "/3 repeats \xB7 " + wtg + ' BPM \xB7 L2<span class="bandline">' + bandText("sw", wtg, 180) + "</span>",
            reps >= 3 ? "" : tgoBtn('data-tgo="pair|A|' + weak + "|" + wtg + '"')
          );
        }
        b2 += '<div class="tnote2">Each pair once, then repeats. After 3 clean at the same BPM go +2. A failed pass: drop 2. Mark honestly, lower mark when torn.</div>';
      }
      h += wrapBlock(2, b2, t.aN > 0 && st.aMet, "2");
      var b3;
      if (t.maintSec === 0) {
        b3 = '<div class="tblock-h"><b>3 \xB7 Maintenance</b><span>skipped today</span></div><div class="tnote2" style="margin:0">' + (m === "rest" ? "Hands rest day." : "Short day: maintenance is optional.") + "</div>";
      } else {
        b3 = '<div class="tblock-h"><b>3 \xB7 ' + (isG ? "G" : "D") + " maintenance and engines \xB7 8 \xD7 2:00</b><span>" + Math.round(st.m.sec / 60) + " / " + Math.round(t.maintSec / 60) + " min</span></div>";
        var tl3 = todayLogs();
        maintTasks().forEach(function(tk) {
          var dn, label, sub, go;
          if (tk.kind === "pair") {
            var hd = "Key of " + tk.k + " \xB7 " + tk.pn, tg = pairTarget(tk.k, tk.pn);
            dn = tl3.some(function(e) {
              return e.type === "pair" && e.head === hd && (e.secs || 0) >= MIN_SEC_MAINT;
            });
            label = tk.k + " \xB7 " + tk.pn + " switch check";
            sub = tg + ' BPM \xB7 L2 \xB7 2:00<span class="bandline">' + bandText("sw", tg, 120) + "</span>";
            go = 'data-tgo="pair|' + tk.k + "|" + tk.pn + "|" + tg + '"';
          } else {
            var pre = "Key of " + tk.k + " \xB7 Eng " + tk.n + " ", tg2 = engTarget(tk.k, tk.n), en = ENGINES2[tk.n - 1];
            var cnt = tl3.filter(function(e) {
              return e.type === "engine" && e.head && e.head.indexOf(pre) === 0 && (e.secs || 0) >= MIN_SEC_MAINT;
            }).length;
            dn = cnt >= tk.occ;
            label = tk.k + " engine " + tk.n + " \xB7 " + en.name + (tk.of > 1 ? " (" + tk.occ + " of " + tk.of + ")" : "");
            sub = tg2 + " BPM \xB7 2:00 \xB7 " + en.sig + '<span class="bandline">' + bandText("sw", tg2, 120) + "</span>";
            go = 'data-tgo="eng|' + tk.k + "|" + tk.n + "|" + tg2 + '"';
          }
          b3 += titem(dn, label, sub, dn ? "" : tgoBtn(go));
        });
      }
      h += wrapBlock(3, b3, t.maintSec > 0 && st.mMet, "3");
      var songReq = t.songSec > 0, sl = songPlanToday();
      var b4 = '<div class="tblock-h"><b>4 \xB7 Songs \xB7 ' + (songReq ? "required" : "optional today") + "</b><span>" + (t.songSec === 1 ? st.sMet ? "1 run done" : "1 run-through" : Math.round(st.s.sec / 60) + " / " + PLAN.songMin + " min") + "</span></div>";
      if (!sl.length) b4 += titem(false, "Add songs in Repertoire to get a daily list", "", "");
      sl.forEach(function(x) {
        var sg = x.song;
        b4 += titem(
          x.done,
          escapeHtml(sg.name),
          round1(sg.mins || 0) + " min \xB7 " + escapeHtml(String(sg.key || "?")) + '<span class="bandline">' + bandText("song", 0, Math.round((sg.mins || 0) * 60)) + "</span>",
          x.done ? "" : tgoBtn(literals.attribute("data-tgo", "song|" + sg.id))
        );
      });
      b4 += '<div class="tnote2">' + (st.open123 ? "Open" : "Unlocks after blocks 1-3") + ' \xB7 pick a chip, then tap "+ practiced" in Repertoire after each run.</div>';
      h += wrapBlock(4, b4, songReq && st.sMet, "4");
      if (dow === 6 || dow === 0) {
        var wk = '<div class="tblock-h"><b>This week</b><span>' + DOW_NAMES[dow] + "</span></div>";
        if (dow === 6) {
          var sp = {};
          todayLogs().forEach(function(e) {
            if (e.type === "sprint" && isAHead(e.head)) sp[e.head] = 1;
          });
          var spn = Object.keys(sp).length;
          wk += titem(
            spn >= 4,
            "Sprint every Key A pair once",
            spn + "/4 \xB7 60 s each, no metronome \xB7 open a pair in Keys",
            ""
          );
        } else {
          wk += `<div class="tnote2" style="margin:0">Review day: back up, then send your tutor your hand pain (0-10), your energy (1-5) and one line on what you hear in your friends' recordings.</div>`;
        }
        h += '<div class="tblock">' + wk + "</div>";
      }
      h += '<div class="tstatus">' + host.backupStatusHTML() + ' <button class="tgo" data-tbackup="1">Back up</button><br><span class="sub" style="font-size:10.5px">Storage: ' + (window._persist === true ? "protected by the browser (not a backup)" : window._persist === false ? "not protected, the browser may clear it, so back up weekly" : "checking") + "</span></div>";
      h += '<div class="tnote2">Anything beyond the four blocks is extra for you.</div>';
      el.innerHTML = h;
      literals.apply(el);
      var nx0 = computeNext();
      if (nx0 && nx0.go) {
        var nb0 = findGoButton(el, nx0.go);
        if (nb0) nb0.closest(".titem").classList.add("next");
      }
      renderNextBar(nx0);
    }
    function renderGuidedToday() {
      const document = host.document(), crActive = host.active, crEnabled = host.guidedEnabled, crPrepare = host.prepare, crGuide = host.guide, crPlan = host.coachPlan, crMode = host.mode, todayKey = host.todayKey, crResolve = host.resolve, crTimedSecs = host.coachTimedSeconds, crEsc = host.coachEscape, crISO = host.iso, pendingUnloggedTimerId = host.pendingUnlogged, crRenderTask = host.renderTask, CRS_BLOCKS = host.blocks(), crDone = host.done, crPreview = host.preview, crSetMetroLock = host.setMetroLock, crDisplayClock = host.displayClock;
      var el = document.getElementById("today");
      if (!el) return;
      var a = crActive();
      if (!crEnabled()) {
        host.legacyToday();
        var n = document.createElement("div");
        n.className = "coach-notice";
        n.textContent = "New consolidation pilot begins Friday, December 4. Import your latest backup if needed; today\u2019s existing history is preserved.";
        el.prepend(n);
        return;
      }
      crPrepare();
      var g = crGuide(), p = crPlan(), mode = crMode(), tk = todayKey(), mins = Math.round(g.seconds / 60), total = Math.round(g.total / 60), t = a ? a.task : crResolve(g.next), todaySec = crTimedSecs(tk), hasAllocationRest = (Array.isArray(host.state().coach.allocationRests) ? host.state().coach.allocationRests : []).some(
        (r) => allocationDay(r.day) === allocationDay(tk) && g.done.some((t2) => t2.id === r.taskId && t2.seconds === r.plannedSecs)
      );
      var h = '<div class="coach-shell"><div class="coach-hero"><div class="coach-row"><div><div class="coach-overline">Guided practice</div><h2 class="coach-title">' + crEsc(
        host.date().toLocaleDateString(void 0, { weekday: "long", month: "short", day: "numeric" })
      ) + '</h2></div><div class="coach-sub">' + (p ? "Coach plan" : "Default schedule") + '</div></div><div class="coach-row"><span class="coach-small">' + (hasAllocationRest ? "Plan resolved (includes rest)" : "Practice target") + "</span><strong>" + mins + " / " + total + ' min</strong></div><div class="coach-meter"><span style="width:' + Math.min(100, total ? mins / total * 100 : 0) + '%"></span></div><div class="coach-row coach-small"><span>' + g.done.length + " / " + g.roster.length + " exercises</span><span>" + Math.round(todaySec / 60) + ' min timed today</span></div><div class="coach-row" style="margin-top:14px"><span class="coach-small">365-day streak goal</span><strong style="color:var(--amber)">' + Math.min(365, host.state().streak || 0) + ' / 365</strong></div><div class="coach-meter gold"><span style="width:' + Math.min(100, (host.state().streak || 0) / 365 * 100) + '%"></span></div><div class="coach-small">' + (todaySec >= 600 ? "Streak day counted \u2713" : Math.ceil(Math.max(0, 600 - todaySec) / 60) + " timed minutes to count today") + "</div></div>";
      const allocation = summarizeAllocation(host.state(), g, tk, p?.id || "fallback", a);
      if (p?.dailyBudgets || flexibleRoster(g) || hasAllocationRest || allocation.hasAllocation)
        h += allocationSummaryHTML(allocation);
      h += '<div class="coach-modes">' + [
        ["normal", "Normal"],
        ["short", "Tired day"],
        ["rest", "Recovery"]
      ].map(function(m) {
        return '<button data-coach-mode="' + m[0] + '" aria-pressed="' + (mode === m[0]) + '"' + (host.state().coach.painDay === crISO() && m[0] !== "rest" ? " disabled" : "") + ">" + m[1] + "</button>";
      }).join("") + '</div><button class="coach-danger coach-full" data-coach-pain="1">Pain / stop physical practice</button>';
      if (host.state().coach.painDay === crISO())
        h += '<div class="coach-notice danger">Physical training is locked for today. Recovery activities are optional if you need complete rest.</div>';
      if (!p)
        h += '<div class="coach-notice warn">No dated coach plan active. The fallback routine preserves your progress. Import a fresh weekly plan when available.</div>';
      else if (p.note)
        h += '<details class="coach-details"><summary>Coach\u2019s notes \xB7 ' + crEsc(p.weekOf) + " to " + crEsc(p.until) + '</summary><p class="coach-small">' + crEsc(p.note) + "</p></details>";
      var legacyPending = pendingUnloggedTimerId();
      if (legacyPending && legacyPending !== "coach")
        h += '<div class="coach-notice warn">A finished session from the previous interface is waiting. Open its original Skills or Warm-up card and log it first.</div>';
      if (a && a.day !== crISO() && a.status !== "finished")
        h += '<div class="coach-notice warn">This unfinished attempt belongs to ' + crEsc(a.day) + '. Discard it before starting today\u2019s plan.</div><button class="coach-secondary coach-full" data-coach-discard="1">Discard previous-day attempt</button>';
      else if (t) h += crRenderTask(t, a);
      else
        h += '<div class="coach-card"><div class="coach-overline">Daily plan complete</div><h2 class="coach-title">Training complete \u2713</h2><p class="coach-guide">' + (mode === "rest" ? "Recovery is complete. Physical extras remain locked." : "Your required work is done. Optional extra practice is open, but does not add consolidation credit.") + '</p><button class="coach-secondary coach-full" data-coach-export="1">Export practice backup</button>' + host.backupStatusHTML() + "</div>";
      h += '<div class="coach-section"><div class="coach-row"><strong>Training sequence</strong><span class="coach-small">Complete, not pass, to unlock next</span></div>';
      const orderedBlocks = g.roster.some((t2) => t2.type === "corrective") ? [
        ...CRS_BLOCKS.filter((b) => !["correction", "ear"].includes(b[0])),
        ...CRS_BLOCKS.filter((b) => b[0] === "correction"),
        ...CRS_BLOCKS.filter((b) => b[0] === "ear")
      ] : CRS_BLOCKS;
      orderedBlocks.forEach(function(b) {
        var ts = g.roster.filter(function(x) {
          return x.block === b[0];
        });
        if (!ts.length) return;
        var done = ts.filter(crDone).length, blockSec = ts.reduce(function(n2, x) {
          return n2 + x.seconds;
        }, 0), stateCls = done === ts.length ? "complete" : g.next && g.next.block === b[0] ? "current" : "locked";
        h += '<div class="coach-block ' + stateCls + '"><span class="status">' + (stateCls === "complete" ? "\u2713" : stateCls === "current" ? "\u25CF" : "\u25CB") + "</span><div><b>" + crEsc(b[1]) + "</b><br><small>" + done + "/" + ts.length + " completed</small></div><span>" + Math.round(blockSec / 60) + "m</span></div>";
      });
      h += '<div class="coach-small" style="margin-top:8px">' + (g.complete && mode !== "rest" ? "Free practice unlocked" : "Free practice locked until the assigned routine is complete") + "</div></div></div>";
      el.innerHTML = h;
      document.getElementById("todayDetails").open = true;
      document.body.classList.toggle("coach-active", !!a && a.status !== "finished");
      var nb = document.getElementById("nextBar");
      nb.innerHTML = "";
      var form = document.getElementById("coachResult");
      if (form && !t.ungraded) crPreview(form, false);
      crSetMetroLock();
      if (a) crDisplayClock();
    }
    function renderGuidedWarmup() {
      const document = host.document(), crEnabled = host.guidedEnabled, crGuide = host.guide, crMode = host.mode;
      if (crEnabled() && (!crGuide().complete || crMode() === "rest")) {
        document.getElementById("warmup").innerHTML = '<div class="lockbanner">Follow the assigned warm-up in Today. Optional drills open after your plan is complete (not on recovery days).</div>';
        return;
      }
      host.legacyWarmup();
    }
    function renderBarreNotice() {
      const document = host.document(), crGuide = host.guide, crMode = host.mode;
      let b = document.getElementById("warmup");
      if (b && crGuide().complete && crMode() !== "rest")
        b.insertAdjacentHTML(
          "afterbegin",
          '<p class="coach-notice">Optional legacy mini-F preparation is not full-F assessment. Use Today for full F; avoid rehearsal when retention is pending.</p>'
        );
    }
    function renderRecoveredWarmup() {
      const document = host.document(), u73Pending = host.pending, timers = host.timers(), WARMUPS2 = host.warmups(), SQ_NAME = host.squeezeName(), crEsc = host.coachEscape, fmt = host.formatTime, v7Select = host.select;
      let id2 = u73Pending(), m = /^wu(\d+)$/.exec(id2 || ""), tm = id2 && timers[id2];
      if (tm?.completed && (m || id2 === "sq")) {
        let n = m ? +m[1] : null, name = m ? WARMUPS2[n]?.name : SQ_NAME;
        if (name) {
          let root = document.getElementById("warmup");
          root.innerHTML = '<div class="coach-card"><div class="coach-overline">Recovered completed timer</div><h2 class="coach-title">' + crEsc(name) + "</h2><p>" + fmt(tm.total) + ' completed \xB7 legacy assessment only</p><label class="coach-label">Exact mistakes (blank if unknown)<input type="number" id="u73LegacyCount" min="0" max="10000" inputmode="numeric"></label>' + v7Select(
            "u73-legacy-hand",
            [
              ["", "Choose condition"],
              ["relaxed", "Relaxed"],
              ["tense", "Tense"],
              ["pain", "Pain"]
            ],
            "",
            "Hand condition"
          ) + '<label class="coach-label">Observation<textarea id="u73LegacyNote" maxlength="280"></textarea></label><button class="coach-primary coach-full" data-u73-legacy-save="' + crEsc(id2) + '">Save recovered result</button><p id="u73LegacyError" class="coach-error"></p><button class="coach-danger coach-full" data-coach-pain="1">Stop for pain</button></div>';
          return true;
        }
      }
      return false;
    }
    return {
      renderLegacyWarmup,
      squeezeCard,
      renderLegacyToday,
      renderGuidedToday,
      renderGuidedWarmup,
      renderBarreNotice,
      renderRecoveredWarmup
    };
  }

  // src/ui/browser-files.mjs
  function downloadBrowserFile(host, filename, content, mime, addBom) {
    let url = null, a = null;
    function cleanup() {
      try {
        if (a) a.remove();
      } catch {
      }
      try {
        if (url) host.revoke(url);
      } catch {
      }
    }
    try {
      const parts = addBom ? ["\uFEFF", content] : [content];
      const blob = host.blob(parts, { type: mime + ";charset=utf-8" });
      url = host.createURL(blob);
      a = host.document().createElement("a");
      a.href = url;
      a.download = filename;
      host.document().body.appendChild(a);
      a.click();
      host.schedule(cleanup, 100);
      return true;
    } catch {
      cleanup();
      host.alert("Export failed on this device. Try a different browser.");
      return false;
    }
  }
  function localDateStamp(d) {
    return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  }

  // src/ui/coaching-data-controls.mjs
  function createCoachingDataControls(host) {
    const element2 = (id2) => host.document().getElementById(id2);
    const clock = () => host.now ? host.now() : Date.now();
    const dispatch = (...args) => {
      if (host.download) return host.download(...args);
      const doc = host.document(), view = doc.defaultView;
      return downloadBrowserFile(
        {
          document: () => doc,
          blob: (parts, options) => new view.Blob(parts, options),
          createURL: (blob) => view.URL.createObjectURL(blob),
          revoke: (url) => view.URL.revokeObjectURL(url),
          schedule: (fn, ms2) => view.setTimeout(fn, ms2),
          alert: (message) => view.alert(message)
        },
        ...args
      );
    };
    function report(scope2, anchor2) {
      const now = clock(), today = localReportDay(now), state = host.state(), currentMode = host.mode();
      let liveSchedule = null;
      if (reportPeriod(anchor2, scope2).days.includes(today) && host.guide && host.coachPlan) {
        const planId = host.coachPlan()?.id || "fallback";
        liveSchedule = {
          ...summarizeAllocation(state, host.guide(), today, planId, state.coach?.active),
          planId
        };
      }
      return buildCoachingReport(state, { anchor: anchor2, scope: scope2, now, currentMode, liveSchedule });
    }
    let lastToday = null;
    let anchor = null;
    let scope = "weekly";
    let renderedAnchor = null;
    function mountOverview(region) {
      const doc = host.document();
      if (!managementEnabled(doc) || element2("gtOverviewControls")) return;
      const controls = doc.createElement("div");
      controls.id = "gtOverviewControls";
      controls.innerHTML = '<div class="gt-management-tabs"><button type="button" data-gt-overview-scope="daily">Daily</button><button type="button" data-gt-overview-scope="weekly">Weekly</button></div><label class="coach-label">Report date<input type="date" id="gtOverviewDate"></label><div class="gt-period-actions"><button type="button" id="gtOverviewPrev">Previous</button><button type="button" id="gtOverviewNext">Next</button><button type="button" id="gtOverviewCurrent">Current</button></div>';
      const reports = doc.createElement("div");
      reports.id = "gtOverviewReports";
      region.append(controls, reports);
      controls.querySelectorAll("[data-gt-overview-scope]").forEach((btn) => {
        btn.onclick = () => {
          scope = btn.dataset.gtOverviewScope;
          refresh();
        };
      });
      element2("gtOverviewDate").onchange = () => {
        anchor = validReportDay(element2("gtOverviewDate").value);
        refresh();
      };
      const move = (direction) => {
        const today = localReportDay(clock());
        anchor = shiftReportDay(anchor || today, direction * (scope === "weekly" ? 7 : 1), today);
        refresh();
      };
      element2("gtOverviewPrev").onclick = () => move(-1);
      element2("gtOverviewNext").onclick = () => move(1);
      element2("gtOverviewCurrent").onclick = () => {
        anchor = null;
        refresh();
      };
    }
    function refresh() {
      const region = element2("gtCoachingOverview");
      if (!region) return;
      const now = clock(), day2 = localReportDay(now);
      const picker = element2("gtCoachingDate");
      if (picker) {
        picker.max = day2;
        if (!picker.value || picker.value > day2 || picker.value === lastToday) picker.value = day2;
      }
      lastToday = day2;
      mountOverview(region);
      const target2 = managementEnabled(host.document()) ? element2("gtOverviewReports") || region : region;
      const enhanced = target2 !== region;
      const selected = anchor && anchor <= day2 ? anchor : day2;
      if (enhanced) {
        region.dataset.gtPeriod = scope;
        element2("gtOverviewDate").max = day2;
        element2("gtOverviewDate").value = selected;
        element2("gtOverviewNext").disabled = selected === day2;
        element2("gtOverviewControls").querySelectorAll("[data-gt-overview-scope]").forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn.dataset.gtOverviewScope === scope));
        });
      }
      try {
        const wasOpen = [...target2.querySelectorAll("details")].map((e) => e.open);
        target2.innerHTML = coachingOverviewMarkup(report("daily", selected), enhanced) + coachingOverviewMarkup(report("weekly", selected), enhanced);
        [...target2.querySelectorAll("details")].forEach((e, i) => {
          e.open = (!enhanced || renderedAnchor === selected) && !!wasOpen[i];
        });
        renderedAnchor = selected;
      } catch {
        target2.textContent = "Coaching evidence is unavailable. Your original practice history remains accessible.";
      }
    }
    function download(scope2, text = false) {
      try {
        const r = report(scope2, element2("gtCoachingDate").value);
        const name = "guitar-trainer-coaching-" + scope2 + "-" + r.period.from + (scope2 === "weekly" ? "_to_" + r.period.until : "");
        const ok = dispatch(
          name + (text ? ".txt" : ".json"),
          text ? coachingReportText(r) : JSON.stringify(r, null, 2),
          text ? "text/plain" : "application/json",
          false
        );
        if (ok === true)
          host.notify(
            "Coaching export requested",
            "Check the downloaded report. It is not a restorable backup."
          );
      } catch {
        host.notify(
          "Report unavailable",
          "Choose a valid date and try again. Your practice data has not changed."
        );
      }
    }
    function mount() {
      const doc = host.document(), oldText = element2("exportText"), progress = element2("weekBody"), body = element2("planDetails")?.querySelector(".det-body");
      if (!oldText || !progress || !body || element2("gtCoachingExports")) return;
      const oldActions = oldText.parentElement;
      const management = doc.createElement("details");
      management.className = "u73-group";
      management.id = "gtOptionalManager";
      management.innerHTML = '<summary>Import or build extra practice</summary><div id="gtOptionalFields"></div>';
      const exports = doc.createElement("details");
      exports.className = "u73-group";
      exports.id = "gtCoachingExports";
      exports.innerHTML = '<summary>Coaching exports</summary><p class="coach-small">Daily and Monday\u2013Sunday reports for your coach. Not restorable backups.</p><label class="coach-label">Report date<input type="date" id="gtCoachingDate"></label><div class="coach-actions"><button type="button" class="coach-secondary" id="gtDailyExport">Daily JSON</button><button type="button" class="coach-secondary" id="gtWeeklyExport">Weekly JSON</button></div><button type="button" class="coach-secondary coach-full" id="gtWeeklyText">Weekly text summary</button><details class="coach-details" id="gtLegacyText"><summary>Full history text (legacy)</summary></details>';
      body.append(management, exports);
      element2("gtLegacyText").append(oldText);
      if (oldActions) {
        oldActions.hidden = true;
        oldActions.style.display = "none";
      }
      element2("v61Export").textContent = "Export full backup";
      element2("v61Import").textContent = "Restore full backup";
      const title = element2("planDetails").querySelector("summary");
      if (title?.firstChild) title.firstChild.textContent = "Plans and data ";
      element2("gtDailyExport").onclick = () => download("daily");
      element2("gtWeeklyExport").onclick = () => download("weekly");
      element2("gtWeeklyText").onclick = () => download("weekly", true);
      const region = doc.createElement("div");
      region.id = "gtCoachingOverview";
      progress.before(region);
      const fields = element2("gtOptionalFields"), panel = element2("x734Panel");
      const input = element2("x734File"), builder = element2("x734Action")?.closest("details"), error = element2("x734Error");
      if (input && builder && error) {
        const label = input.closest("label");
        if (label) fields.append(label, builder, error);
        if (!element2("x734Next")) panel?.remove();
      } else fields.textContent = "Resolve pending practice before managing optional lessons.";
      refresh();
    }
    return { mount, refresh, download };
  }

  // src/ui/settings-screen.mjs
  function createSettingsScreen(host) {
    const dataControls = createCoachingDataControls(host);
    function renderLegacyPlan() {
      const document = host.document(), state = host.state(), planStartMs = host.planStartMs, activePlan = host.activePlan, MONTHS = host.months();
      var el = document.getElementById("planStatus");
      if (!el) return;
      var p = state.plan;
      if (!p || !p.weekOf) {
        el.className = "lockbanner";
        el.textContent = "No weekly plan applied. The card uses its defaults until your tutor's plan is pasted here.";
        return;
      }
      var s = host.dateFromMs(planStartMs(p)), a = activePlan(), lab = s.getDate() + " " + MONTHS[s.getMonth()];
      if (a) {
        el.className = "lockbanner open";
        el.textContent = "Plan active: week of " + lab + (p.note ? " \xB7 " + p.note : "");
      } else {
        el.className = "lockbanner";
        el.textContent = "The plan for the week of " + lab + " is not active today. Defaults are in use; ask for the next plan.";
      }
    }
    function renderLegacyLocks() {
      const document = host.document(), dayStatus = host.dayStatus, dayMode = host.dayMode, PLAN = host.planDefaults();
      var st = dayStatus(), m = dayMode();
      var kl = document.getElementById("keysLock");
      if (kl) {
        var cls = "lockbanner", tx;
        if (m === "rest") {
          tx = "Hands rest day: switch and engine sessions are locked today. Chord checks stay open.";
        } else if (!st.core.complete) {
          tx = "Locked until the warm-up core is done (" + st.core.remaining + " left).";
        } else if (!st.aMet) {
          tx = "Key A is open. Other keys open after the Key A block (" + st.a.count + "/" + st.t.aN + " sessions).";
          cls += " part";
        } else {
          tx = "Open. All keys available.";
          cls += " open";
        }
        kl.className = cls;
        kl.textContent = tx;
      }
      var sl = document.getElementById("songsLock");
      if (sl) {
        if (!st.open123) {
          sl.className = "lockbanner";
          sl.textContent = "Songs unlock after the warm-up core, the Key A block and maintenance are done.";
        } else if (!st.sMet) {
          sl.className = "lockbanner part";
          sl.textContent = "Songs are open and required today: " + Math.round(st.s.sec / 60) + " / " + PLAN.songMin + " min.";
        } else {
          sl.className = "lockbanner open";
          sl.textContent = "Open. Today's target is met.";
        }
      }
      ["freeMin", "freeNote", "freeLog"].forEach(function(id2) {
        var x = document.getElementById(id2);
        if (x) x.disabled = !st.complete;
      });
      var fl = document.getElementById("freeLockNote");
      if (fl)
        fl.textContent = st.complete ? "Counts toward minutes today. Never touches streaks or gates." : "Free practice unlocks after today's target is met, songs included.";
    }
    function renderGuidedLocks() {
      const document = host.document(), crEnabled = host.guidedEnabled, crGuide = host.guide, crMode = host.mode, crActive = host.active;
      if (!crEnabled()) {
        host.legacyLocks();
        return;
      }
      var g = crGuide(), rest = crMode() === "rest", free = g.complete && !rest && !crActive();
      ["keysLock", "songsLock"].forEach(function(id2) {
        var el = document.getElementById(id2);
        if (el) {
          el.className = "lockbanner" + (free ? " open" : "");
          el.textContent = rest ? "Recovery: physical extras are locked." : free ? "Optional extra practice is open. No extra CRS promotion credit." : "Guided practice is in Today. Extra sessions unlock after the assigned routine.";
        }
      });
      ["freeMin", "freeNote", "freeLog"].forEach(function(id2) {
        var e = document.getElementById(id2);
        if (e) e.disabled = !free;
      });
      var fl = document.getElementById("freeLockNote");
      if (fl)
        fl.textContent = free ? "Self-reported extra minutes; no streak or consolidation credit." : "Extra practice is locked.";
    }
    function renderGuidedPlan() {
      host.refreshBackupStatus();
      const document = host.document(), crEnsure = host.coach, crPlan = host.coachPlan, crISO = host.iso;
      var el = document.getElementById("planStatus"), c = crEnsure(), p = c.plan, active = crPlan();
      if (!el) return;
      if (active) {
        el.className = "lockbanner open";
        el.textContent = "Active \xB7 " + active.weekOf + " to " + active.until + " \xB7 " + active.note + (active.revision ? " \xB7 Revision " + active.revision : "") + (p && p.id !== active.id ? " \xB7 Next plan " + p.weekOf : "");
      } else {
        el.className = "lockbanner";
        el.textContent = p ? "Plan " + p.weekOf + " to " + p.until + " \xB7 " + (p.weekOf > crISO() ? "upcoming" : "expired \u2014 default routine in use") : "No dated plan; default routine in use.";
      }
      dataControls.refresh();
    }
    function mountUtilities() {
      const document = host.document();
      var util = document.createElement("div");
      util.className = "coach-card";
      util.id = "v61Utilities";
      util.innerHTML = '<h2 class="coach-title">Backup and restore</h2><div class="coach-actions"><button class="coach-secondary" id="v61Export">Export backup</button><button class="coach-secondary" id="v61Import">Import backup</button></div>' + host.backupStatusHTML();
      document.getElementById("planDetails").querySelector(".det-body").prepend(util);
      document.getElementById("v61Export").onclick = host.exportBackup();
      document.getElementById("v61Import").onclick = function() {
        document.getElementById("importFile").click();
      };
      dataControls.mount();
    }
    function mountSpotify() {
      const document = host.document(), crActive = host.active, p72El = host.element, flashToast = host.notify;
      let panel = document.createElement("details");
      panel.className = "coach-card";
      panel.id = "l72Spotify";
      panel.innerHTML = '<summary>Spotify listening reference (not graded)</summary><p class="coach-small">Standalone player; no practice timer or assessment. Full playback depends on Spotify and your browser.</p><label class="coach-label">Spotify track link<input type="url" id="l72SpotifyUrl" placeholder="https://open.spotify.com/track/\u2026"></label><button class="coach-secondary" id="l72SpotifyLoad">Open reference player</button><div id="l72SpotifyBox"></div>';
      document.getElementById("planDetails").querySelector(".det-body").append(panel);
      panel.querySelector("button").onclick = () => {
        if (crActive()) return;
        try {
          let u = new URL(p72El("l72SpotifyUrl").value), m = u.pathname.match(/^\/track\/([A-Za-z0-9]{22})$/);
          if (u.protocol !== "https:" || u.hostname !== "open.spotify.com" || !m) throw Error();
          let f = document.createElement("iframe");
          f.src = "https://open.spotify.com/embed/track/" + m[1];
          f.title = "Spotify listening reference";
          f.width = "100%";
          f.height = "152";
          f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
          f.loading = "lazy";
          p72El("l72SpotifyBox").replaceChildren(f);
        } catch (e) {
          flashToast("Invalid link", "Use an official Spotify track link.");
        }
      };
    }
    function organizePlanControls() {
      const document = host.document();
      const u73PlanBody = document.getElementById("planDetails").querySelector(".det-body"), u73PlanText = document.getElementById("planText"), u73PlanEdit = document.createElement("details");
      u73PlanEdit.className = "u73-group";
      u73PlanEdit.innerHTML = "<summary>Import or manage weekly plan</summary>";
      u73PlanText.before(u73PlanEdit);
      [
        u73PlanText,
        ...Array.from(u73PlanBody.querySelectorAll(":scope > .formbtns,:scope > .minnote"))
      ].forEach((x) => u73PlanEdit.append(x));
    }
    function organizeFreePractice() {
      const document = host.document();
      mountManagementNavigation(document);
      const u73FreeBox = document.querySelector("#songsDetails .freebox");
      if (u73FreeBox) {
        let d = document.createElement("details");
        d.className = "u73-group";
        d.innerHTML = "<summary>Self-reported extra practice</summary>";
        u73FreeBox.before(d);
        d.append(u73FreeBox);
      }
    }
    return {
      renderLegacyPlan,
      renderLegacyLocks,
      renderGuidedLocks,
      renderGuidedPlan,
      mountUtilities,
      mountSpotify,
      organizePlanControls,
      organizeFreePractice
    };
  }

  // src/storage/startup-recovery.mjs
  var KEY2 = "gt4";
  var PENDING2 = "gt4pending";
  function readSnapshot(getStorage) {
    const storage = getStorage();
    return { gt4: storage.getItem(KEY2), gt4pending: storage.getItem(PENDING2) };
  }
  function sameSnapshot(a, b) {
    return a.gt4 === b.gt4 && a.gt4pending === b.gt4pending;
  }
  function createStartupRecovery({
    getStorage,
    initial,
    normalize,
    inspect,
    now,
    origin,
    assertOwner = () => {
    }
  }) {
    if (initial.status !== "blocked") throw Error("Recovery requires a blocked startup.");
    let captured = null;
    let restored = false;
    function exportRaw(download) {
      captured = null;
      const snapshot = readSnapshot(getStorage);
      const date = now();
      const file = {
        name: "guitar-trainer-emergency-" + date.slice(0, 10).replaceAll("-", "") + ".json",
        content: JSON.stringify(
          { format: "guitar-trainer-raw-recovery-1", captured: date, origin, storage: snapshot },
          null,
          2
        ),
        type: "application/json"
      };
      download(file);
      captured = snapshot;
      return {
        canRestore: initial.reason !== "read-failed" && typeof initial.raw === "string" && initial.raw === snapshot.gt4 && snapshot.gt4pending === null && !restored,
        pending: snapshot.gt4pending !== null
      };
    }
    function restore(text, confirmSavedCopy, confirmReplace) {
      assertOwner();
      if (restored) throw Error("Backup already restored. Retry startup.");
      if (!captured || !confirmSavedCopy) {
        throw Error("Download and verify the emergency copy before restoring a backup.");
      }
      if (initial.reason === "read-failed" || typeof initial.raw !== "string" || captured.gt4 !== initial.raw || captured.gt4pending !== null) {
        throw Error(
          "Saved data or pending work needs review. Keep the emergency copy and retry startup."
        );
      }
      const parsed = JSON.parse(String(text).replace(/^\uFEFF/, ""));
      if (parsed?.state && (parsed.app !== "guitar-trainer" || parsed.version !== 7)) {
        throw Error("Choose a standard version-7 Guitar Trainer backup.");
      }
      if (inspect(() => JSON.stringify(parsed?.state ?? parsed)).status !== "ready") {
        throw Error("Backup does not contain a recognizable practice state.");
      }
      const incoming = normalize(parsed);
      const next = JSON.stringify(incoming);
      if (inspect(() => next).status !== "ready") throw Error("Backup cannot be loaded safely.");
      if (!confirmReplace(incoming.log.length)) return false;
      const storage = getStorage();
      const actual2 = { gt4: storage.getItem(KEY2), gt4pending: storage.getItem(PENDING2) };
      if (!sameSnapshot(captured, actual2)) {
        throw Error("Saved data changed. Retry startup before attempting recovery again.");
      }
      assertOwner();
      storage.setItem(KEY2, next);
      restored = true;
      return true;
    }
    return { exportRaw, restore };
  }

  // src/ui/startup-recovery.mjs
  function mountStartupRecovery({
    document,
    window,
    getStorage,
    initial,
    normalize,
    inspect,
    assertOwner
  }) {
    const recovery = createStartupRecovery({
      getStorage,
      initial,
      normalize,
      inspect,
      assertOwner,
      now: () => (/* @__PURE__ */ new Date()).toISOString(),
      origin: window.location.origin
    });
    const panel = document.createElement("main");
    panel.id = "gt-startup-recovery";
    panel.style.cssText = "max-width:30rem;margin:2rem auto;padding:1rem;overflow-wrap:anywhere;";
    function element2(tag, text, parent = panel) {
      const el = document.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    }
    function button2(id2, label2) {
      const el = element2("button", label2);
      el.type = "button";
      el.id = id2;
      el.className = "coach-secondary coach-full";
      el.style.marginTop = "0.75rem";
      return el;
    }
    const heading = element2("h1", "Saved progress needs recovery");
    heading.tabIndex = -1;
    element2(
      "p",
      "Practice is paused. The app did not start or overwrite your saved progress. Do not clear site data."
    );
    const reasons = {
      "read-failed": "The browser could not read your saved storage. Retry when storage is available.",
      "invalid-json": "The saved data could not be parsed.",
      "invalid-state": "The saved data is not a recognized practice state.",
      "migration-failed": "The saved data could not be migrated safely.",
      "orphan-pending": "A pending timer exists without its saved practice state."
    };
    element2("p", reasons[initial.reason] || "Saved progress could not be opened safely.");
    const raw = button2("gt-recovery-download", "Download emergency copy");
    const retry = button2("gt-recovery-retry", "Retry startup");
    const status2 = element2("p", "Keep the emergency copy private.");
    status2.id = "gt-recovery-status";
    status2.setAttribute("role", "status");
    const label = element2("label", "");
    const verified = element2("input", "", label);
    verified.id = "gt-recovery-verified";
    verified.type = "checkbox";
    verified.disabled = true;
    element2("span", " I verified that the emergency file is saved.", label);
    const fileLabel = element2("label", "Choose a known-good standard backup");
    fileLabel.htmlFor = "gt-recovery-file";
    const file = element2("input", "");
    file.id = "gt-recovery-file";
    file.type = "file";
    file.accept = "application/json,.json";
    file.disabled = true;
    file.style.cssText = "display:block;max-width:100%;margin:0.5rem 0;";
    const restore = button2("gt-recovery-restore", "Restore selected backup");
    restore.disabled = true;
    let eligible = false;
    let busy = false;
    function update() {
      verified.disabled = !eligible || busy;
      file.disabled = !eligible || busy;
      restore.disabled = !eligible || !verified.checked || !file.files?.length || busy;
    }
    function download({ name, content, type }) {
      const url = window.URL.createObjectURL(new window.Blob([content], { type }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = name;
      document.body.append(anchor);
      try {
        anchor.click();
      } finally {
        anchor.remove();
        window.setTimeout(() => window.URL.revokeObjectURL(url), 1e3);
      }
    }
    raw.addEventListener("click", () => {
      verified.checked = false;
      file.value = "";
      eligible = false;
      try {
        const result2 = recovery.exportRaw(download);
        eligible = result2.canRestore;
        status2.textContent = result2.pending ? "Emergency download requested. Pending practice data also needs review; automatic restore is blocked." : eligible ? "Emergency download requested. Verify the saved file before restoring a known-good backup." : "Emergency download requested. Retry startup before attempting a restore.";
      } catch {
        status2.textContent = "Emergency download failed or storage is unreadable. Retry without clearing data.";
      }
      update();
    });
    retry.addEventListener("click", () => window.location.reload());
    verified.addEventListener("change", update);
    file.addEventListener("change", update);
    restore.addEventListener("click", async () => {
      if (restore.disabled || busy) return;
      busy = true;
      raw.disabled = true;
      retry.disabled = true;
      update();
      let saved = false;
      try {
        const text = await file.files[0].text();
        if (recovery.restore(
          text,
          verified.checked,
          (count) => window.confirm(
            "Replace the unreadable saved progress with this backup (" + count + " historical records)? Keep the emergency copy and original backup."
          )
        )) {
          saved = true;
          eligible = false;
          status2.textContent = "Backup restored. Reopening the app.";
          window.location.reload();
        } else {
          status2.textContent = "Restore canceled. Saved data was not changed.";
        }
      } catch {
        status2.textContent = saved ? "Backup restored. Retry startup to reopen the app." : "Restore failed. No replacement was confirmed as saved. Keep your emergency copy and retry startup.";
      } finally {
        busy = false;
        raw.disabled = false;
        retry.disabled = false;
        update();
      }
    });
    document.body.replaceChildren(panel);
    heading.focus();
  }

  // src/ui/backup-restore-notice.mjs
  function mountBackupRestoreNotice({ document, window }) {
    const existing = document.getElementById("gt-restore-reload");
    if (existing) return;
    const panel = document.createElement("section");
    panel.id = "gt-restore-reload";
    panel.setAttribute("role", "alertdialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "gt-restore-reload-title");
    panel.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:1rem;background:#151515;color:#fff;overflow:auto;";
    const card = document.createElement("div");
    card.style.cssText = "max-width:30rem;width:100%;overflow-wrap:anywhere;";
    const heading = document.createElement("h2");
    heading.id = "gt-restore-reload-title";
    heading.textContent = "Backup saved \u2014 reopen required";
    const detail = document.createElement("p");
    detail.textContent = "The backup write succeeded, but the practice screen could not finish refreshing. No rollback was attempted. Reopen the latest saved app before practicing; keep your original backup.";
    const button2 = document.createElement("button");
    button2.type = "button";
    button2.className = "coach-primary coach-full";
    button2.id = "gt-restore-reopen";
    button2.textContent = "Reopen saved app";
    button2.addEventListener("click", () => window.location.reload());
    card.append(heading, detail, button2);
    panel.append(card);
    for (const child of document.body.children) child.inert = true;
    document.body.append(panel);
    button2.focus();
  }

  // src/storage/backup-export.mjs
  var DAY_MS = 864e5;
  var validTime = (value, now) => Number.isSafeInteger(value) && value > 0 && value <= now;
  function describeBackupStatus(state, now, pendingAt = null) {
    const request = validTime(state.lastBackup, now) ? state.lastBackup : null;
    const confirmed = validTime(state.lastBackupConfirmed, now) && request !== null && state.lastBackupConfirmed <= request ? state.lastBackupConfirmed : null;
    const canConfirm = validTime(pendingAt, now);
    const requestedAt = canConfirm ? pendingAt : request;
    const age = confirmed === null ? null : Math.floor((now - confirmed) / DAY_MS);
    const ago = (timestamp) => {
      const days = Math.floor((now - timestamp) / DAY_MS);
      return days === 0 ? "today" : days + " day" + (days === 1 ? "" : "s") + " ago";
    };
    let message = confirmed === null ? "No personally confirmed backup yet." : "Last personally confirmed backup: " + ago(confirmed) + ".";
    if (requestedAt !== null && (canConfirm || confirmed === null || requestedAt > confirmed)) {
      message += (canConfirm ? " Download requested " : " Last export attempt: ") + ago(requestedAt) + "; not confirmed.";
    }
    const due = age === null || age >= 3;
    if (due) message += " Back up now.";
    return { due, age, requestedAt, confirmedAt: confirmed, canConfirm, message };
  }
  function backupStatusContents(status2) {
    return status2.message + (status2.canConfirm ? ' <button type="button" class="coach-secondary" data-backup-confirm="1">I saved the backup file</button><span class="coach-small"> Confirm only after checking your saved JSON file.</span>' : "");
  }
  function backupStatusMarkup(status2) {
    return '<div data-gt-backup-status="1" class="coach-notice' + (status2.due ? " warn" : "") + '">' + backupStatusContents(status2) + "</div>";
  }
  function createBackupExport(host) {
    let pending = null;
    function activeRequest() {
      return pending?.owner === host.state() && validTime(pending.at, host.now()) ? pending : null;
    }
    function status2() {
      return describeBackupStatus(host.state(), host.now(), activeRequest()?.at);
    }
    function persistMetadata(owner, fields) {
      if (owner !== host.state()) throw Error("Practice state changed");
      const previous = Object.keys(fields).map((key) => [
        key,
        Object.prototype.hasOwnProperty.call(owner, key),
        owner[key]
      ]);
      Object.assign(owner, fields);
      try {
        host.save();
      } catch (error) {
        for (const [key, existed, value] of previous) {
          if (existed) owner[key] = value;
          else delete owner[key];
        }
        throw error;
      }
    }
    function report(title, message) {
      try {
        host.refresh();
      } catch {
      }
      try {
        host.notify(title, message);
      } catch {
      }
    }
    function request() {
      pending = null;
      const owner = host.state(), at = host.now();
      try {
        const file = host.exportFile(
          { ...owner, lastBackup: at },
          new Date(at).toISOString(),
          host.stamp()
        );
        if (host.download(file) !== true) throw Error("Download request failed");
      } catch {
        report("Backup request failed", "No new backup request was recorded. Try exporting again.");
        return "failed";
      }
      pending = { owner, at };
      try {
        persistMetadata(owner, { lastBackup: at });
      } catch {
        report(
          "Download requested",
          "Check that the JSON file was saved. The request timestamp could not be stored."
        );
        return "requested-unrecorded";
      }
      report("Download requested", "Check your saved JSON file, then personally confirm it here.");
      return "requested";
    }
    function confirm() {
      const request2 = activeRequest();
      if (!request2) {
        report(
          "No current download request",
          "Export a new backup and check the saved file before confirming."
        );
        return "unavailable";
      }
      try {
        persistMetadata(request2.owner, { lastBackup: request2.at, lastBackupConfirmed: request2.at });
      } catch {
        report(
          "Confirmation not saved",
          "Your backup confirmation could not be stored. Verify the file and retry."
        );
        return "not-recorded";
      }
      pending = null;
      report(
        "Confirmation recorded",
        "You confirmed the saved backup file. The app cannot verify that it is retained."
      );
      return "confirmed";
    }
    return { request, confirm, status: status2 };
  }

  // src/ui/guided-task-renderer.mjs
  function createGuidedTaskRenderer(host) {
    function subtitle(t) {
      const fmt = host.formatTime;
      if (!t) return "";
      return (t.correctionRecipe?.version === 2 ? "Guided correction \xB7 " : t.correctionRecipe ? "Self-paced \xB7 " : t.bpm ? t.bpm + " BPM \xB7 " : "") + (t.level ? "L" + t.level + " \xB7 " : "") + fmt(t.seconds) + (t.purpose === "retention" ? " \xB7 Retention" : t.purpose === "maintenance" ? " \xB7 Maintenance" : t.purpose === "consolidate" ? " \xB7 Consolidation" : "");
    }
    function card(t, a) {
      const crEsc = host.escape, CRS_BLOCKS = host.blocks(), crTaskSub = subtitle, crChord = host.chord, crPair = host.pair, crBpmMetrics = host.bpmMetrics, crProgressSmall = host.progressSmall, crResultHTML = host.result, fmt = host.formatTime;
      var h = '<div class="coach-card" id="coachPractice"><div class="coach-overline">' + crEsc(
        t.purpose === "retention" ? "Retention test" : (CRS_BLOCKS.find(function(b) {
          return b[0] === t.block;
        }) || ["", "Training"])[1]
      ) + '</div><h2 class="coach-title">' + crEsc(t.title) + '</h2><p class="coach-sub">' + crEsc(crTaskSub(t)) + "</p>";
      if (t.pair && ["pair", "corrective"].includes(t.type)) {
        h += '<div class="coach-chords">' + t.pair.split("\u2192").map(crChord).join("") + "</div>";
        if (t.level === 2 && t.type === "pair")
          h += '<div class="coach-pattern"><div class="coach-small">L2 \xB7 eighth-note downstrokes \xB7 change each beat</div><div class="coach-beats">' + ["1", "&", "2", "&", "3", "&", "4", "&"].map(function(b) {
            return "<span>" + b + "<b>\u2193</b></span>";
          }).join("") + "</div></div>";
        var c = crPair(t.key, t.pair);
        h += crBpmMetrics(c, host.state().pairs[t.key][t.pair].bestPassed) + crProgressSmall(c);
      } else if (t.type === "warmup" && t.drill === 8) {
        h += '<div class="coach-chords" style="grid-template-columns:1fr">' + crChord("G") + '</div><div class="coach-pattern mono">6\u20135\u20134\u20133\u20132\u20131\u20132\u20133\u20134\u20135\u20136</div>';
      } else if (t.type === "warmup" && t.drill === 9) {
        h += '<div class="coach-pattern mono" style="font-size:13px;white-space:pre">e|0--3| B|0--3| G|0--2|<br>D|0--2| A|0--2| E|0--3|</div>';
      }
      h += '<p class="coach-guide">' + crEsc(t.focus || "Complete the assigned activity at a comfortable pace.") + "</p>";
      if (t.substitution) h += '<p class="coach-notice">' + crEsc(t.substitution) + "</p>";
      if (t.type === "corrective" && !t.correctionRecipe) {
        h += '<div class="coach-notice" id="coachPhase">1 / 3 \xB7 Silent movement isolation</div><div class="coach-small">60 sec silent movements \xB7 60 sec single controlled downstrokes \xB7 60 sec L2 at a comfortable pulse.</div>';
      }
      if (t.purpose === "consolidate")
        h += '<details class="coach-details"><summary>How to qualify</summary><p class="coach-small">Two full 3-minute sessions, 0\u20133 mistakes each, relaxed hand, same BPM and L2. Do not count the same failed change twice.</p></details>';
      if (t.purpose === "retention")
        h += '<div class="coach-notice">This must be your first targeted attempt after at least 24 hours. If you pause or rehearse first, the test cannot qualify.</div>';
      if (a && a.status === "finished") {
        return h + crResultHTML(t, "coachResult", a.draft || host.draft(), false) + "</div>";
      }
      h += '<div class="coach-timer" id="coachClock" role="timer">' + (a && a.status === "countin" ? Math.max(1, host.countLeft()) : fmt(a ? Math.ceil(a.remainingMs / 1e3) : t.seconds)) + '</div><p class="coach-timer-label" id="coachClockLabel">' + (a ? a.status === "paused" ? "Paused \xB7 resume when ready" : a.status === "countin" ? "Get ready \u2014 count-in" : "Playing time remaining" : "Assigned duration") + "</p>";
      h += '<div class="coach-actions"><button type="button" class="coach-primary" id="coachStart" data-coach-start="1">' + (a && (a.status === "countin" || a.status === "running") ? "Pause" : a ? "Resume session" : "Start next exercise") + "</button>" + (a && a.status === "paused" ? '<button class="coach-secondary" data-coach-discard="1">Discard attempt</button>' : "") + "</div>";
      return h + "</div>";
    }
    function sprint(u73RenderTask) {
      return function(t, a) {
        const crEsc = host.escape;
        let h = u73RenderTask(t, a);
        if (t.type === "sprint") {
          h = h.replace(
            '<p class="coach-guide">',
            '<div class="v7-chord-now"><div><small>First chord</small><b>' + crEsc(t.pair.split("\u2192")[0]) + "</b></div><div><small>Second chord</small><b>" + crEsc(t.pair.split("\u2192")[1]) + '</b></div></div><p class="coach-guide">'
          );
        }
        return h;
      };
    }
    function preparation(v61RenderToday) {
      return function() {
        const document = host.document(), crEnabled = host.enabled, crActive = host.active, crCurrent = host.current, crEsc = host.escape, crTaskSub = subtitle, v61Guide = host.guide, v61Show = host.show;
        v61RenderToday();
        var card2 = document.getElementById("coachPractice");
        if (card2 && crEnabled()) {
          var a = crActive(), t = a ? a.task : crCurrent();
          if (!t) return;
          if (!host.focus() && !a) {
            var summary = document.createElement("div");
            summary.className = "coach-card v61-next";
            summary.innerHTML = '<div class="coach-overline">Up next</div><h2 class="coach-title">' + crEsc(t.title) + '</h2><p class="coach-sub">' + crEsc(crTaskSub(t)) + '</p><button class="coach-primary coach-full" data-v61-open>Start practice</button>' + v61Guide(t, false);
            card2.replaceWith(summary);
            summary.parentElement.prepend(summary);
          } else {
            var back = document.createElement("div");
            back.className = "coach-row v61-back";
            back.innerHTML = '<button class="coach-secondary" data-v61-home>\u2039 Today</button><button class="coach-danger" data-coach-pain="1">Stop for pain</button>';
            card2.prepend(back);
            if (a) back.querySelector("[data-v61-home]").disabled = true;
            var h = card2.querySelector(".coach-guide");
            if (h) {
              var guide = document.createElement("div");
              guide.innerHTML = v61Guide(t, true);
              h.before(guide);
            }
            if (t.type === "pair")
              card2.querySelectorAll(".coach-pattern").forEach(function(x) {
                if (!x.classList.contains("v61-pattern")) x.remove();
              });
            if (t.type === "warmup" && t.drill === 8)
              card2.querySelectorAll(".coach-pattern:not(.v61-pattern),.coach-chords").forEach(function(x) {
                x.remove();
              });
          }
        } else if (!crActive()) host.setFocus(false);
        v61Show();
      };
    }
    function pin(card2, controls) {
      const document = host.document();
      controls.classList.add("u73-controls");
      let pain = card2.querySelector("[data-coach-pain]");
      if (pain) controls.append(pain);
      document.body.classList.add("u73-pinned");
    }
    function focus() {
      const document = host.document(), crActive = host.active, crCurrent = host.current, u73Key = host.taskKey, s71song = host.isSong, l72Is = host.isListening, KEYS2 = host.keys(), crEsc = host.escape, crChord = host.chord, u73Retention = host.retention, LEVELS = host.levels();
      let card2 = document.getElementById("coachPractice"), a = crActive(), t = a?.task || (host.focus() ? crCurrent() : null);
      if (!card2 || !t) return;
      let key = a?.id || u73Key(t);
      if (key !== host.focusKey()) {
        host.setFocusKey(key);
        host.setFingering(
          practiceLayoutEnabled(document) && !host.retention(t) && (["pair", "corrective", "chord-drill"].includes(t.type) || t.v7Kind === "fullF" || t.type === "warmup" && t.drill === 8)
        );
      }
      let review = a?.status === "finished" || ["review", "result"].includes(a?.s71?.phase) || ["review", "result"].includes(a?.l72?.phase);
      card2.classList.toggle("u73-review", !!review);
      card2.classList.add("u73-practice");
      document.body.classList.toggle("u73-reviewing", !!review);
      if (s71song(t) || l72Is(t)) {
        if (!review) {
          let ctl = card2.querySelector(".s71-actions");
          if (!ctl && l72Is(t)) {
            let b = card2.querySelector("[data-l72=start],[data-l72=pause]");
            if (b) {
              ctl = document.createElement("div");
              b.before(ctl);
              ctl.append(b);
            }
          }
          if (ctl) pin(card2, ctl);
        }
        return;
      }
      let form = card2.querySelector("#coachResult");
      if (review && form) {
        let keep = [
          form,
          card2.querySelector(".v61-back"),
          card2.querySelector(".coach-overline"),
          card2.querySelector(".coach-title")
        ];
        Array.from(card2.children).forEach((el) => {
          if (!keep.includes(el)) el.hidden = true;
        });
        form.querySelector("details")?.setAttribute("open", "");
        return;
      }
      if (t.type === "chord-drill" && t.key && KEYS2.some((k) => k.id === t.key)) {
        let k = KEYS2.find((k2) => k2.id === t.key), panel = document.createElement("div");
        panel.className = "u73-chord-instruction";
        panel.innerHTML = '<label class="coach-label">Chord to inspect<select data-u73-chord-reference>' + k.loop.map((c) => "<option>" + crEsc(c) + "</option>").join("") + "</select></label><div data-u73-chord-diagram>" + crChord(k.loop[0]) + "</div>";
        card2.querySelector(".coach-guide")?.before(panel);
      }
      if (t.type === "pair") {
        let g = card2.querySelector(".coach-guide");
        if (g)
          g.textContent = u73Retention(t) ? "First targeted attempt after the retention interval. Keep the pulse and count failed changes once." : "Change on every numbered beat. Count each failed change once; keep your hand relaxed.";
      }
      let stages = card2.querySelector(".v7-stages");
      if (stages) {
        let d = document.createElement("details");
        d.className = "coach-details u73-stage-list";
        d.innerHTML = "<summary>Stage sequence (" + (t.v7Stages?.length || 0) + ")</summary>";
        stages.before(d);
        d.append(stages);
      }
      let diagrams = [...card2.querySelectorAll(".coach-chords,.coach-chord")].filter(
        (x) => !x.parentElement.closest(".coach-chords") && !x.closest(".u73-chord-instruction")
      );
      if (diagrams.length) {
        let hold = document.createElement("div");
        hold.className = "u73-diagrams";
        let open = host.fingering() || t.type === "chord-drill";
        hold.hidden = !open;
        let toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "coach-secondary coach-full";
        toggle.dataset.u73Fingering = "1";
        toggle.textContent = open ? "Hide fingering" : "Show fingering";
        toggle.setAttribute("aria-expanded", String(open));
        diagrams.forEach((x) => hold.append(x));
        let controls = card2.querySelector(".coach-actions");
        card2.insertBefore(toggle, controls || null);
        card2.insertBefore(hold, controls || null);
      }
      let metric = card2.querySelector(".coach-metrics");
      if (metric) {
        let d = document.createElement("details");
        d.className = "coach-details u73-reference";
        d.innerHTML = "<summary>Target and retention details</summary>";
        let siblings = [metric, metric.nextElementSibling, card2.querySelector(".coach-pips")].filter(
          Boolean
        );
        metric.before(d);
        siblings.forEach((x) => {
          if (x !== d && x.parentElement) d.append(x);
        });
      }
      if (t.v7Extra && !a?.started && t.type === "pair") {
        let row = document.createElement("label");
        row.className = "coach-label";
        row.innerHTML = 'Rhythm level<select id="u73Level">' + [1, 2, 3, 4].map(
          (n) => '<option value="' + n + '" ' + (t.level === n ? "selected" : "") + ">L" + n + " \xB7 " + LEVELS[n].s + "</option>"
        ).join("") + "</select>";
        card2.querySelector(".coach-sub")?.after(row);
      }
      if (a?.task.v7Extra && !a.started) {
        let b = card2.querySelector("[data-v61-home]");
        if (b) {
          b.disabled = false;
          b.removeAttribute("data-v61-home");
          b.dataset.u73Back = "1";
          b.textContent = "\u2039 Skills";
        }
      }
      let clock = card2.querySelector("#coachClock");
      if (clock) {
        let label = card2.querySelector("#coachClockLabel"), bar = document.createElement("div");
        bar.className = "u73-clockbar";
        card2.querySelector(".coach-title")?.after(bar);
        bar.append(clock);
        if (label) bar.append(label);
        let sub = card2.querySelector(".coach-sub");
        if (sub) bar.append(sub);
      }
      let main = card2.querySelector(".coach-actions");
      if (main?.querySelector("[data-coach-start]")) {
        let start = main.querySelector("[data-coach-start]");
        if (a && !a.started) {
          start.textContent = "Start practice";
          let label = card2.querySelector("#coachClockLabel");
          if (label) label.textContent = "Ready \xB7 assigned duration";
        }
        let discard = main.querySelector("[data-coach-discard]");
        if (discard) {
          if (a && !a.started && a.task.v7Extra) discard.remove();
          else {
            let opt = document.createElement("details");
            opt.className = "coach-details";
            opt.innerHTML = "<summary>Session options</summary>";
            main.before(opt);
            opt.append(discard);
          }
        }
        pin(card2, main);
      }
    }
    function repertoireDecoration(v7TodayBase) {
      return function() {
        const document = host.document(), crActive = host.active, v7MediaSync = host.mediaSync;
        v7TodayBase();
        let a = crActive(), t = a?.task;
        if (t && t.v7Kind === "correction") {
          let old = document.getElementById("coachPhase");
          if (old) old.parentNode.removeChild(old);
        }
        if (t && a.status === "finished" && t.v7Kind) {
          let details = document.getElementById("v7StageDetails");
          if (details) details.hidden = true;
        }
        if (a && t.v7Extra) {
          let p = document.getElementById("coachPractice");
          if (p) p.querySelector(".coach-overline").textContent = "Optional guided practice";
        }
        v7MediaSync();
      };
    }
    function focusDecoration(u73Today) {
      return function() {
        const document = host.document(), crActive = host.active, U73_REINFORCE = host.reinforce();
        u73Today();
        document.body.classList.remove("u73-reviewing", "u73-pinned");
        if (host.view() === "today" && (host.focus() || crActive())) focus();
        let root = document.getElementById("today"), next = root?.querySelector(".v61-next");
        if (next) {
          [...next.children].forEach((x) => {
            if (!x.matches(".coach-overline,.coach-title,.coach-sub,[data-v61-open]")) x.remove();
          });
        }
        root?.querySelectorAll(".coach-guide").forEach((e) => {
          if (e.textContent.includes(
            "Optional extra practice is open, but does not add consolidation credit."
          ))
            e.textContent = "Your required work is done. " + U73_REINFORCE;
        });
      };
    }
    function recoveryDecoration(u732Today) {
      return function() {
        const document = host.document(), crActive = host.active, v61Show = host.show, crEsc = host.escape, fmt = host.formatTime, crISO = host.iso, u732StageUpdate = host.stageUpdate;
        u732Today();
        let a = crActive(), card2 = document.getElementById("coachPractice"), shell = document.querySelector("#today .coach-shell");
        if (!shell) return;
        if (!card2) {
          v61Show();
          if (a) {
            let b = shell.querySelector("[data-coach-discard]");
            if (b) b.textContent = "Discard unfinished attempt and return to Today";
            let n = document.createElement("div");
            n.className = "coach-notice";
            n.innerHTML = "<b>Session recovery</b><p>" + crEsc(a.task.title) + " \xB7 " + crEsc(a.day) + " \xB7 " + fmt(Math.ceil(a.remainingMs / 1e3)) + ' remaining. Your saved history is untouched.</p><button class="coach-secondary coach-full" data-u732-raw>Export emergency storage copy</button>';
            shell.prepend(n);
          }
          return;
        }
        if (a) {
          let controls = document.createElement("div");
          controls.className = "coach-details u732-actions";
          controls.innerHTML = '<p class="coach-small">' + (a.day !== crISO() ? "Previous-day session" : "Session controls") + " \xB7 completed history protected</p>" + (["running", "countin"].includes(a.status) ? '<button class="coach-secondary coach-full" data-u732-pause>Pause all</button>' : "") + (!["running", "countin"].includes(a.status) ? (a.day === crISO() ? '<button class="coach-secondary coach-full" data-u732-restart>Restart exercise</button>' : "") + '<button class="coach-secondary coach-full" data-u732-discard>Discard and exit</button>' : "") + '<button class="coach-secondary coach-full" data-u732-raw>Emergency backup</button>';
          let ref = card2.querySelector(".u73-controls");
          if (ref) ref.before(controls);
          else card2.append(controls);
        }
        u732StageUpdate();
      };
    }
    function handsFreeDecoration(u733Today) {
      return function() {
        const document = host.document(), crActive = host.active, crCurrent = host.current;
        u733Today();
        let t = crActive()?.task || (host.focus() ? crCurrent() : null);
        document.body.classList.toggle(
          "u733-rest",
          !!(t?.u733Replacement && document.getElementById("coachPractice"))
        );
      };
    }
    function optionalDecoration(x734Today) {
      return function() {
        const document = host.document(), crActive = host.active, fmt = host.formatTime;
        x734Today();
        let a = crActive(), t = a?.task, card2 = document.getElementById("coachPractice");
        if (!t?.x734Id || !card2) return;
        let title = card2.querySelector(".coach-overline");
        if (title) title.textContent = "Optional practice \xB7 card " + (t.x734Index + 1);
        let guide = card2.querySelector(".coach-guide");
        if (guide && t.x734Action.startsWith("silent|")) {
          guide.textContent = t.focus;
          let sub = card2.querySelector(".coach-sub");
          if (sub) sub.textContent = fmt(t.seconds) + " \xB7 Self-paced \xB7 no strumming";
          card2.querySelectorAll(".v61-pattern,.coach-pattern,#u73Level").forEach((x) => {
            if (x.id === "u73Level") x.closest("label")?.remove();
            else x.remove();
          });
        }
        if (t.x734Instruction && !card2.classList.contains("u73-review")) {
          let n = document.createElement("p");
          n.className = "coach-notice";
          n.textContent = t.x734Instruction;
          card2.querySelector(".coach-title")?.after(n);
        }
      };
    }
    function dailyDecoration(t737Today) {
      return function() {
        const document = host.document(), crActive = host.active, t737Decorate = host.decorate, t737UITick = host.uiTick, crGuide = host.dailyGuide, crEnsure = host.ensure, crISO = host.iso, crEsc = host.escape;
        t737Today();
        t737Decorate();
        let a = crActive();
        if (a) t737UITick(a);
        let root = document.getElementById("today");
        if (!a && root && host.view() === "today" && crGuide().complete && !root.querySelector("#t737Daily")) {
          let x = document.createElement("details");
          x.id = "t737Daily";
          x.className = "coach-card";
          x.innerHTML = '<summary>Daily coach observation (optional)</summary><p class="coach-small">Any important discoveries, difficulties or fatigue? This does not affect your streak.</p><textarea id="t737DailyNote" maxlength="2000" rows="5">' + crEsc(crEnsure().dailyNotes737?.[crISO()] || "") + '</textarea><button class="coach-secondary" data-t737-daily>Save observation</button>';
          root.append(x);
        }
        applyPracticeLayout(document, host.view(), a, host.focus());
      };
    }
    function hideNotes(card2) {
      const document = host.document();
      for (let ta of card2.querySelectorAll("textarea")) {
        if (ta.closest("details")) continue;
        let label = ta.closest("label");
        if (!label) continue;
        let d = document.createElement("details");
        d.className = "coach-details";
        d.innerHTML = "<summary>Optional observation</summary>";
        label.before(d);
        d.append(label);
      }
    }
    function intentDecoration() {
      const document = host.document(), crActive = host.active, crCurrent = host.current, t737Intent = host.intent, t737Stages = host.stages, t737StagePanel = host.stagePanel;
      let a = crActive(), t = a?.task || (host.focus() ? crCurrent() : null), card2 = document.getElementById("coachPractice");
      if (!card2 || !t) return;
      let intent = t737Intent(t), review = a?.status === "finished" || ["review", "result"].includes(a?.s71?.phase) || ["review", "result"].includes(a?.l72?.phase);
      if (["silent", "quiet", "reflection"].includes(intent)) {
        const previousGuides = card2.querySelectorAll(
          ".coach-guide,.v61-pattern,.coach-pattern,.v61-beat,.u73-correction-hand"
        );
        const previousDetails = card2.querySelectorAll(".coach-small");
        let stageShown = !!card2.querySelector("#t737Stage");
        if (!review && !stageShown && t737Stages(t)?.length) {
          let clock = card2.querySelector(".u73-clockbar") || card2.querySelector("#coachClock");
          let markup = clock ? t737StagePanel(t, a) : "";
          if (clock && markup) {
            clock.after(document.createRange().createContextualFragment(markup));
            stageShown = !!card2.querySelector("#t737Stage");
          }
        }
        previousGuides.forEach((e) => {
          if (e.matches(".coach-guide") && !review && !stageShown) return;
          if (intent !== "quiet" || !e.matches(".v61-pattern,.coach-pattern")) e.remove();
        });
        for (let e of previousDetails)
          if (/one note per beat|follow the assigned strokes|change on every numbered beat|0–2 errors|zero errors|qualifying days|no new test credit/i.test(
            e.textContent
          ))
            e.remove();
        if (intent === "silent") {
          card2.querySelector("#u73Level")?.closest("label")?.remove();
          card2.querySelectorAll(".v61-pattern,.coach-pattern").forEach((e) => e.remove());
        }
        let notice = card2.querySelector(".coach-title")?.nextElementSibling;
        if ((review || stageShown) && t.x734Instruction && notice?.classList.contains("coach-notice") && notice.textContent === t.x734Instruction)
          notice.remove();
        if (!review && intent === "reflection" && t.lesson737?.kind === "harmony") {
          card2.querySelector("#t737Stage")?.insertAdjacentHTML(
            "beforeend",
            '<button type="button" class="coach-secondary" data-t737-demo="harmony">Hear major and minor (optional)</button>'
          );
        }
      }
      if (review) {
        hideNotes(card2);
        if (a?.task.interrupted) {
          let g = card2.querySelector("[data-cr-grade]");
          if (g) g.textContent = "Interrupted attempt \u2014 log the observed result; no test credit.";
        }
      }
      if (a) {
        for (let el of card2.querySelectorAll(".u732-actions")) {
          let d = document.createElement("details");
          d.className = "coach-details";
          d.innerHTML = "<summary>Session options / emergency backup</summary>";
          el.before(d);
          d.append(el);
        }
      }
    }
    function intentFeedback(t737Decorate2) {
      return function() {
        const document = host.document(), crActive = host.active, crCurrent = host.current, t737Feedback = host.feedback, u732IsSol = host.isSolfege;
        t737Decorate2();
        let a = crActive(), t = a?.task || (host.focus() ? crCurrent() : null), card2 = document.getElementById("coachPractice");
        if (!card2 || !t) return;
        let f = card2.querySelector(".t737-form");
        if (f) t737Feedback(f);
        if (u732IsSol(t)) card2.querySelectorAll(".coach-guide").forEach((e) => e.remove());
        if (t.module735 && a?.l72?.phase === "result" && a.l72.grade?.correct == null && t.module735.track !== "song") {
          let h = card2.querySelector("h3");
          if (h) h.textContent = "Not assessed";
        }
        if (t.module735) {
          for (let e of card2.querySelectorAll("p.coach-small"))
            if (e.textContent.startsWith("Two correct full lessons"))
              e.textContent = "Two correct lessons on separate days, at least 24 hours apart, establish a checkpoint. New lesson levels require coach approval.";
        }
      };
    }
    function intentLegacy(t737Decorate3) {
      return function() {
        const document = host.document(), crActive = host.active, crCurrent = host.current, t737Intent = host.intent, crEsc = host.escape, queueMicrotask = host.microtask;
        t737Decorate3();
        let a = crActive(), t = a?.task || (host.focus() ? crCurrent() : null), card2 = document.getElementById("coachPractice");
        if (!card2 || !t) return;
        if (t.x734Instruction && ["silent", "quiet", "reflection"].includes(t737Intent(t)) && !card2.querySelector(".t737-legacy")) {
          let d = document.createElement("details");
          d.className = "coach-details t737-legacy";
          d.innerHTML = '<summary>Original coach assignment</summary><p class="coach-small">Current guided steps and assessment take precedence over older timing or grading instructions.</p><p>' + crEsc(t.x734Instruction) + "</p>";
          card2.querySelector("#t737Stage")?.after(d);
        }
        let review = a?.status === "finished" || a?.s71?.phase === "review" || a?.l72?.phase === "review";
        if (review) {
          for (let ta of card2.querySelectorAll("textarea")) {
            if (ta.closest("details")) continue;
            let label = ta.closest("label");
            if (!label) {
              let prev = ta.previousElementSibling;
              if (prev?.matches("label")) {
                let d = document.createElement("details");
                d.className = "coach-details";
                d.innerHTML = "<summary>Optional observation</summary>";
                prev.before(d);
                d.append(prev, ta);
              }
            }
          }
          let f = card2.querySelector("#coachResult");
          if (f?.querySelector(".cr-count")) {
            let cause = f.querySelector(".cr-cause"), label = f.querySelector('label[for="coachResult-cause"]'), count = f.querySelector(".cr-count");
            if (cause && label) {
              let sync = () => {
                let need = f.querySelector(".cr-lost")?.checked || +count.value > 0;
                cause.hidden = !need;
                label.hidden = !need;
              };
              sync();
              f.addEventListener("input", sync);
              f.addEventListener("change", sync);
              f.addEventListener("click", () => queueMicrotask(sync));
            }
          }
        }
        if (t.module735 && !t.u733Replacement?.eligibleAt && !t.u733Replacement?.maintenanceDue) {
          let p = card2.querySelector("h2 + p.coach-small");
          if (p && p.textContent.includes("Hands-free activity"))
            p.textContent = "Guided hands-free lesson";
        }
      };
    }
    return {
      subtitle,
      card,
      sprint,
      preparation,
      focus,
      repertoireDecoration,
      focusDecoration,
      recoveryDecoration,
      handsFreeDecoration,
      optionalDecoration,
      dailyDecoration,
      intentDecoration,
      intentFeedback,
      intentLegacy
    };
  }

  // src/ui/guided-result-renderer.mjs
  function createGuidedResultRenderer(host) {
    function base(t, id2, draft, extra) {
      const crEsc = host.escape, CRS_CAUSES = t.type === "rhythm-transition" ? [
        ["", "Choose difficulty"],
        ["none", "None"],
        ["timing", "Lost pulse / uneven subdivision"],
        ["strumming", "Skipped stroke / wrong direction"],
        ["pattern-change", "Hesitation when changing pattern"],
        ["dynamics", "Uncontrolled accents / dynamics"],
        ["wrong", "Wrong chord"],
        ["pressure", "Tension / pressure"],
        ["mixed", "Mixed difficulties"],
        ["unknown", "Unsure"]
      ] : host.causes();
      var d = draft || {}, n = d.count == null ? "" : String(d.count), lost = !!d.lost, hand = d.hand || "", cause = d.cause || "", kind = t.type;
      if (t.ungraded) {
        return '<div id="' + id2 + '" class="coach-form"><div class="coach-grade good"><strong>Activity completed</strong>Log the time. No BPM progression credit.</div><label class="coach-label" for="cr-note">Observation (optional)</label><textarea id="cr-note" maxlength="280" placeholder="What did you notice?">' + crEsc(d.note || "") + '</textarea><button class="coach-primary coach-full" data-coach-save="1" style="margin-top:12px">Save and continue</button><p class="coach-error" id="coachError"></p></div>';
      }
      var h = '<div class="coach-form" id="' + id2 + '" data-cr-kind="' + kind + '" data-cr-seconds="' + t.seconds + '"' + (extra ? ' data-cr-extra="' + crEsc(extra) + '"' : "") + '><div class="coach-overline" style="margin-top:15px">Session completed \xB7 record your result</div><label class="coach-label" for="' + id2 + '-count">Exact mistakes</label><div class="coach-count"><button class="coach-secondary" type="button" data-cr-count="-1" aria-label="Subtract mistake">\u2212</button><input id="' + id2 + '-count" class="cr-count" type="number" inputmode="numeric" min="0" max="10000" step="1" placeholder="Enter count" value="' + crEsc(n) + '"' + (lost ? " disabled" : "") + '><button class="coach-secondary" type="button" data-cr-count="1" aria-label="Add mistake">+</button></div><div class="coach-actions" style="margin-top:6px"><button type="button" class="coach-secondary" data-cr-count="zero">0 mistakes</button><label class="coach-check"><input type="checkbox" class="cr-lost"' + (lost ? " checked" : "") + "> Lost count</label></div>";
      h += '<label class="coach-label" for="' + id2 + '-cause">Main difficulty</label><select id="' + id2 + '-cause" class="cr-cause">' + CRS_CAUSES.map(function(x) {
        return '<option value="' + x[0] + '"' + (cause === x[0] ? " selected" : "") + ">" + crEsc(x[1]) + "</option>";
      }).join("") + "</select>" + (!extra && ["pair", "engine", "warmup", "rhythm-transition"].includes(kind) && cause === "mixed" && (lost || d.count > 0) ? mixedCauseMarkup(d) : "") + '<div class="coach-label">Hand condition</div><div class="coach-radio">' + [
        ["relaxed", "Relaxed"],
        ["tense", "Tense"],
        ["pain", "Pain"]
      ].map(function(x) {
        return '<label><input type="radio" name="' + id2 + '-hand" value="' + x[0] + '"' + (hand === x[0] ? " checked" : "") + ">" + x[1] + "</label>";
      }).join("") + "</div>";
      if (kind === "song")
        h += '<label class="coach-check"><input class="cr-fullrun" type="checkbox"' + (d.fullRun ? " checked" : "") + "> Completed a full uninterrupted song run (otherwise log timed section practice)</label>";
      h += '<details class="coach-details"><summary>Optional coach note</summary><textarea class="cr-note" maxlength="280" placeholder="Timing, finger movement, fatigue\u2026">' + crEsc(d.note || "") + '</textarea></details><div class="coach-grade" data-cr-grade aria-live="polite"><strong>Enter result</strong>Grade and credit are calculated automatically.</div>';
      if (!extra)
        h += '<button class="coach-primary coach-full" data-coach-save="1" style="margin-top:12px">Save and continue</button><p class="coach-error" id="coachError"></p>';
      return h + "</div>";
    }
    function repertoire(v7ResultBase) {
      return function(t, id2, draft, extra) {
        const crEsc = host.escape, v7Select = host.select, V7_CRITERIA = host.criteria(), V7_SONGS = host.songs();
        let d = draft || {};
        if (t.v7Kind === "fullF" || t.v7Kind === "song") {
          let f = t.v7Kind === "fullF", h2 = '<div class="coach-form v7-form" id="' + id2 + '" data-v7-kind="' + t.v7Kind + '"><h3 class="coach-title">' + (f ? "Six-string clarity" : "Musical performance") + '</h3><p class="coach-small">Self-assessment. Untested is not a pass. Completion and mastery are separate.</p>';
          if (f) {
            ["Low E \xB7 F", "A \xB7 C", "D \xB7 F", "G \xB7 A", "B \xB7 C", "High e \xB7 F"].forEach((n, i) => {
              h2 += v7Select(
                "v7-string",
                [
                  ["untested", "Untested"],
                  ["unclear", "Unclear"],
                  ["clear", "Clear"]
                ],
                d.strings?.[i] || "untested",
                n
              );
            });
            h2 += '<label class="coach-check"><input type="checkbox" class="v7-fresh" ' + (d.fresh ? "checked" : "") + "> At least two fresh, comfortable full-F formations with all six strings clear" + (t.fPurpose === "retention" ? " \u2014 first attempts, without rehearsal" : "") + "</label>";
          } else {
            V7_CRITERIA.forEach((n, i) => {
              h2 += v7Select(
                "v7-rating",
                [
                  ["untested", "Untested"],
                  ["weak", "Needs work"],
                  ["good", "Good"]
                ],
                d.ratings?.[i] || "untested",
                n
              );
            });
            let x = V7_SONGS[t.libraryIndex];
            t.v7Stages.forEach((s, i) => {
              if (s.run)
                h2 += '<label class="coach-check"><input type="checkbox" class="v7-run" value="' + i + '" ' + (d.runs?.includes(i) ? "checked" : "") + "> " + crEsc(s.name) + " \u2014 completed recording pass</label>";
            });
            if (x.current_playable_arrangement)
              h2 += '<p class="coach-small">Planned silence is allowed. Recording passes are playable-arrangement runs, not full-arrangement mastery.</p>';
          }
          h2 += v7Select(
            "v7-hand",
            [
              ["", "Select hand condition"],
              ["relaxed", "Relaxed"],
              ["moderate", "Moderate effort"],
              ["tense", "Excessive tension"],
              ["pain", "Pain"]
            ],
            d.hand || "",
            "Hand condition"
          ) + '<label class="coach-label">Observation<textarea class="v7-note" maxlength="280">' + crEsc(d.note || "") + '</textarea></label><button class="coach-primary coach-full" data-coach-save="1">Save and continue</button><p class="coach-error" id="coachError"></p></div>';
          return h2;
        }
        let h = v7ResultBase(t, id2, draft, extra);
        if (t.type === "pair" && t.level === 2)
          h = h.replace(
            '<div class="coach-grade" data-cr-grade',
            '<label class="coach-check"><input type="checkbox" class="v7-l2" ' + (d.l2 ? "checked" : "") + '> I used two downstrokes each beat and changed chord on every numbered beat.</label><div class="coach-grade" data-cr-grade'
          );
        return h;
      };
    }
    function sprint(u73Result) {
      return function(t, id2, d, extra) {
        const crEsc = host.escape, v7Select = host.select;
        if (t.type === "sprint" && !extra) {
          d = d || {};
          return '<div id="coachResult" class="coach-form u73-sprint"><div class="coach-overline">Session completed \xB7 record your result</div><label class="coach-label">Successful switches<input class="u73-sprint-count" type="number" min="0" max="10000" inputmode="numeric" value="' + crEsc(d.switches ?? "") + '"></label>' + v7Select(
            "u73-sprint-mark",
            [
              ["", "Choose accuracy"],
              ["clean", "Mostly clean"],
              ["half", "About half"],
              ["sloppy", "Sloppy"]
            ],
            d.mark || "",
            "Accuracy"
          ) + v7Select(
            "u73-sprint-hand",
            [
              ["", "Choose condition"],
              ["relaxed", "Relaxed"],
              ["tense", "Tense"],
              ["pain", "Pain"]
            ],
            d.hand || "",
            "Hand condition"
          ) + '<label class="coach-label">Coach observation<textarea class="u73-sprint-note" maxlength="280">' + crEsc(d.note || "") + '</textarea></label><button class="coach-primary coach-full" data-coach-save="1">Save and return</button><p id="coachError" class="coach-error"></p></div>';
        }
        let h = u73Result(t, id2, d, extra);
        if (t.type === "corrective" && !extra)
          h = h.replace(
            '<button class="coach-primary coach-full" data-coach-save',
            v7Select(
              "u73-correction-hand",
              [
                ["", "Choose condition"],
                ["relaxed", "Relaxed"],
                ["tense", "Tense"],
                ["pain", "Pain"]
              ],
              d?.hand || "",
              "Hand condition"
            ) + '<button class="coach-primary coach-full" data-coach-save'
          );
        return h;
      };
    }
    function correction(u731Result) {
      return function(t, id2, d, extra) {
        const crActive = host.active, crEsc = host.escape;
        let h = u731Result(t, id2, d, extra);
        if (t.type !== "corrective" || extra) return h;
        let a = crActive(), v = a?.correctionNotes || [];
        let fields = '<details class="coach-details" open><summary>Review each correction stage</summary>' + (t.correctionRecipe ? t.v7Stages.map((s) => crEsc(s.name)) : ["Silent movement", "Single downstroke", "L2 integration"]).map(
          (x, i) => '<label class="coach-label">' + x + '<select data-u731-stage="' + i + '"><option value="">Not assessed</option>' + ["comfortable", "some difficulty", "very difficult"].map(
            (k) => "<option " + (v[i]?.rating === k ? "selected" : "") + ">" + k + "</option>"
          ).join("") + '</select><textarea maxlength="280" data-u731-stage-note="' + i + '" placeholder="What happened?">' + crEsc(v[i]?.note || "") + "</textarea></label>"
        ).join("") + "</details>";
        return h.replace(
          '<button class="coach-primary coach-full" data-coach-save',
          fields + (t.correctionRecipe?.version === 2 ? correctionReviewMarkup(t, a?.correctionReview) : "") + '<button class="coach-primary coach-full" data-coach-save'
        );
      };
    }
    function solfege(u732Result) {
      return function(t, id2, d, extra) {
        const u732IsSol = host.isSolfege, crActive = host.active, u732SolStages = host.solfegeStages(), crEsc = host.escape;
        let h = u732Result(t, id2, d, extra);
        if (!u732IsSol(t)) return h;
        let notes = crActive()?.solfegeNotes732 || [];
        return h.replace(
          '<button class="coach-primary coach-full" data-coach-save',
          u732SolStages.slice(0, t.seconds >= 360 ? 3 : 1).map(
            (s, i) => '<label class="coach-label">' + crEsc(s.name) + ' \xB7 observation<textarea maxlength="280" data-u732-sol-note="' + i + '" placeholder="Could you match the pitch?">' + crEsc(notes[i] || "") + "</textarea></label>"
          ).join("") + '<button class="coach-primary coach-full" data-coach-save'
        );
      };
    }
    function intent(t737Result) {
      return function(t, id2, d, extra) {
        const t737Intent = host.intent, t737Option = host.option, T737_QUALITY = host.quality(), T737_HAND = host.handOptions(), u732SolStages = host.solfegeStages(), t737Note = host.note;
        d = d || {};
        let k = t737Intent(t), h;
        if (["silent", "quiet", "solfege", "reflection"].includes(k)) {
          h = '<div class="coach-form t737-form" id="' + id2 + '" data-intent="' + k + '"><h3 class="coach-title">' + (k === "solfege" ? "Pitch and sequence self-assessment" : k === "reflection" ? "Learning check" : "Correction result") + "</h3>";
          if (k === "silent" || k === "quiet") {
            h += t737Option(
              "t737-accuracy",
              T737_QUALITY,
              d.accuracy,
              k === "silent" ? "Finger placement" : "Picking / movement accuracy"
            ) + t737Option(
              "t737-movement",
              [
                ["", "Choose"],
                ["smooth", "Smooth"],
                ["awkward", "Awkward"],
                ["untested", "Not assessed"]
              ],
              d.movement,
              "Movement"
            ) + (k === "silent" ? t737Option(
              "t737-landing",
              [
                ["", "Choose"],
                ["on-pulse", "Mostly on internal pulse"],
                ["late", "Often late"],
                ["untested", "Not assessed"]
              ],
              d.landing,
              "Final internal-pulse stage"
            ) : "") + t737Option("t737-hand", T737_HAND, d.hand, "Hand condition");
          } else if (k === "solfege") {
            h += u732SolStages.slice(0, t.seconds >= 360 ? 3 : 1).map(
              (s, i) => t737Option(
                "t737-sol-" + i,
                [
                  ["", "Choose"],
                  ["matched", "Matched by ear"],
                  ["difficulty", "Still learning"],
                  ["untested", "Not assessed"]
                ],
                d.sol?.[i],
                s.name
              )
            ).join("") + t737Option("t737-hand", T737_HAND, d.hand, "Hand condition");
          } else if (t.lesson737) {
            let l = t.lesson737;
            h += t737Option(
              "t737-answer",
              [
                ["", "Choose"],
                ...l.options.map((s, i) => [String(i), s]),
                ["unsure", "Unsure / not assessed"]
              ],
              d.answer,
              l.question
            ) + '<p id="t737Feedback" class="coach-small"></p>';
          } else
            h += t737Option(
              "t737-answer",
              [
                ["", "Choose"],
                ["understood", "Understood"],
                ["difficulty", "Still learning"],
                ["unsure", "Not assessed"]
              ],
              d.answer,
              "Did you understand the task?"
            );
          h += t737Note(d) + '<button class="coach-primary coach-full" data-coach-save="1">Save and continue</button><p id="coachError" class="coach-error"></p></div>';
          return h;
        }
        h = t737Result(t, id2, d, extra);
        if (k === "correction") {
          h = h.replace(
            /(<textarea[^>]*data-u731-stage-note="\d+"[^>]*>[\s\S]*?<\/textarea>)/g,
            '<details class="coach-details"><summary>Optional stage observation</summary>$1</details>'
          );
        }
        return h;
      };
    }
    return { base, repertoire, sprint, correction, solfege, intent };
  }

  // src/practice/optional-workflow.mjs
  function createOptionalWorkflow(host) {
    function launchDirect(action) {
      if (!host.free())
        return host.lockNotice("Complete Today first; finish pending work or recovery.");
      const [kind, k, p] = action.split("|");
      let raw, t, tid;
      if (kind === "pair" || kind === "sprint") {
        if (!host.state().pairs[k]?.[p]) return;
        tid = (kind === "pair" ? "sw-" : "sp-") + k + "-" + host.slug(p);
        if (host.lockReason(tid)) return host.lockNotice(host.lockReason(tid));
        raw = host.task("extra-" + tid, "maintenance", "pair", host.enginesUnlocked(k) ? 120 : 180, {
          key: k,
          pair: p,
          level: 2,
          purpose: "extra"
        });
        t = host.resolve(raw);
        if (kind === "sprint") {
          t = {
            ...t,
            type: "sprint",
            seconds: 60,
            title: p + " \xB7 Switch-count sprint",
            noMetro: true,
            ungraded: false,
            focus: "Count successful chord changes in one minute. Use one controlled downstroke per chord; no metronome.",
            purpose: "extra"
          };
          delete t.bpm;
          delete t.level;
        }
      } else if (kind === "engine") {
        tid = "eng-" + k + "-" + p;
        if (host.lockReason(tid)) return host.lockNotice(host.lockReason(tid));
        t = host.resolve(
          host.task("extra-" + tid, "maintenance", "engine", 120, {
            key: k,
            engine: +p,
            purpose: "extra"
          })
        );
      } else if (kind === "warmup" || kind === "barre") {
        const i = kind === "barre" ? "barre" : +k;
        if (kind === "warmup" && !host.warmups()[i]) return;
        const w = kind === "barre" ? host.fullF() : host.tech(i, host.techInitial(i));
        if (techniqueProtection(w, host.today(), i === 8 ? 2 : 3))
          return host.lockNotice(
            "Retention or maintenance pending. Use Today for the scheduled check."
          );
        t = host.resolve(
          host.task(
            "extra-warmup-" + i,
            "warmup",
            "warmup",
            i === "barre" ? 120 : host.warmups()[i].sec,
            { drill: i }
          )
        );
        if (t.type !== "warmup" || host.retention(t))
          return host.lockNotice("Use the scheduled retention or maintenance exercise.");
      } else if (kind === "ear" || kind === "theory") {
        t = host.resolve(
          host.task("extra-" + kind, "ear", kind, 120, {
            title: kind === "ear" ? "Listening and pulse" : "Theory reflection",
            focus: kind === "ear" ? "Listen, tap the steady pulse, count beats per bar and describe what you hear." : "Recall note names, scale degrees or chord functions; explain from memory."
          })
        );
      }
      if (!t || !["pair", "engine", "warmup", "sprint", "ear", "theory"].includes(t.type) || host.isListening(t))
        return;
      t.v7Extra = true;
      t.u73Origin = "skills";
      t.purpose = "extra";
      if (!t.noMetro) {
        host.stopMetro();
        host.setSig(t.sig || "4/4");
        host.setBpm(t.bpm);
      }
      host.state().coach.active = {
        id: "u73-" + host.now() + "-" + host.random().toString(36).slice(2),
        task: t,
        day: host.today(),
        remainingMs: t.seconds * 1e3,
        status: "paused",
        draft: null,
        createdAt: host.now(),
        started: false
      };
      host.setView("today");
      host.setFocus(true);
      host.setFingering(false);
      host.flags(host.active());
      host.lockMetro();
      host.persist();
      host.renderToday();
      host.scroll();
    }
    function catalog() {
      const out = [
        ["barre", "Full F corrective"],
        ["ear", "Listening and pulse"],
        ["theory", "Theory reflection"]
      ];
      host.warmups().forEach((w, i) => out.push(["warmup|" + i, w.name]));
      host.keys().forEach((k) => {
        host.pairsForKey(k).forEach((p) => {
          out.push(
            ["silent|" + k.id + "|" + p, "Silent " + k.id + " \xB7 " + p],
            ["pair|" + k.id + "|" + p, "Switch " + k.id + " \xB7 " + p],
            ["corrective|" + k.id + "|" + p, "Correction " + k.id + " \xB7 " + p]
          );
        });
        host.engines().forEach(
          (e) => out.push(["engine|" + k.id + "|" + e.n, "Rhythm " + k.id + " \xB7 E" + e.n + " " + e.name])
        );
      });
      return out;
    }
    function queue() {
      const q = host.ensure().extra734;
      if (!q || q.date !== host.today() || q.cancelled) return null;
      try {
        host.parse(q);
        return q;
      } catch (e) {
        return null;
      }
    }
    function done(q, i) {
      return host.state().log.some((e) => e.extraSessionId === q.id && e.extraTaskIndex === i && e.coachCompleted);
    }
    function next(q) {
      return q.tasks.findIndex((_, i) => !host.done(q, i));
    }
    function build(a, q, i) {
      const why = host.blocked(a);
      if (why) throw Error(why);
      const [kind, k, p] = a.action.split("|");
      const id2 = "x734-" + q.id + "-" + i;
      let t, raw;
      if (["pair", "silent", "corrective"].includes(kind)) {
        raw = host.task(id2, "maintenance", "pair", a.seconds, {
          key: k,
          pair: p,
          level: kind === "silent" ? 1 : a.level,
          purpose: "extra"
        });
        t = host.resolve(raw);
        if (t.type !== "pair") throw Error("Chord card unavailable");
        if (kind === "corrective") {
          Object.assign(t, {
            type: "corrective",
            v7Kind: "correction",
            v7Stages: host.copy(host.correctionStages()),
            level: 2,
            ungraded: true,
            noMetro: true,
            bpm: Math.max(30, host.pair(k, p).working - 2),
            title: "Corrective practice \xB7 " + p,
            focus: host.correctionCue(p)
          });
        }
        if (kind === "silent") {
          t.title = "Silent transitions \xB7 " + p;
          t.focus = host.correctionCue(p) + " Form, release and switch slowly. No strumming or pulse target.";
          t.noMetro = true;
          delete t.bpm;
        }
      } else if (kind === "barre") {
        t = host.resolve(host.task(id2, "warmup", "warmup", a.seconds, { drill: "barre" }));
        if (t.v7Kind !== "fullF") throw Error("Full F unavailable");
        const n = Math.floor(a.seconds / 3);
        t.v7Stages = [
          {
            seconds: n,
            name: "Isolated C",
            task: "B string fret 1. Pluck gently, release and repeat with rest."
          },
          {
            seconds: n,
            name: "Mini barre",
            task: "B and high e fret 1. Check both, release pressure between checks."
          },
          {
            seconds: a.seconds - 2 * n,
            name: "Full F formations",
            task: "Form 133211, check all six strings quietly, release fully. Rest as needed; stop for pain."
          }
        ];
      } else if (kind === "warmup") {
        t = host.resolve(host.task(id2, "warmup", "warmup", a.seconds, { drill: +k }));
        if (t.type !== "warmup" || host.retention(t)) throw Error("Technique protected");
      } else if (kind === "engine") {
        t = host.resolve(
          host.task(id2, "maintenance", "engine", a.seconds, { key: k, engine: +p, purpose: "extra" })
        );
        if (t.type !== "engine") throw Error("Engine unavailable");
      } else {
        t = host.resolve(
          host.task(id2, "ear", kind, a.seconds, {
            title: kind === "ear" ? "Listening and pulse" : "Theory reflection",
            focus: "Listen or recall musical concepts without playing protected skills."
          })
        );
      }
      if (!t || host.retention(t))
        throw Error("Scheduled retention cannot be replaced by extra practice");
      if (kind !== "silent" && kind !== "barre" && !["ear", "theory"].includes(kind) && a.bpm != null) {
        if (a.bpm > t.bpm) throw Error("Extra BPM may not exceed the current target " + t.bpm);
        t.bpm = a.bpm;
      }
      if (a.quiet && kind !== "corrective") {
        t.noMetro = true;
        delete t.bpm;
      }
      t.x734Instruction = a.instructions;
      t.x734Quiet = !!t.noMetro && kind !== "corrective";
      if (t.x734Quiet) t.u733Replacement = true;
      return Object.assign(t, {
        v7Extra: true,
        u73Origin: "skills",
        purpose: "extra",
        x734Id: q.id,
        x734Index: i,
        x734Action: a.action
      });
    }
    function launchQueue() {
      try {
        if (!host.free()) throw Error("Complete Today first; recovery and pending locks apply.");
        const q = host.queue();
        if (!q) throw Error("Import or create today\u2019s optional list first.");
        const i = host.next(q);
        if (i < 0) throw Error("All optional cards are complete.");
        const t = host.build(q.tasks[i], q, i), old = host.ensure().active;
        host.ensure().active = {
          id: "x734-" + host.now() + "-" + host.random().toString(36).slice(2),
          task: t,
          day: host.today(),
          remainingMs: t.seconds * 1e3,
          status: "paused",
          createdAt: host.now(),
          started: false,
          draft: null
        };
        try {
          host.safeSave();
        } catch (e) {
          host.ensure().active = old;
          throw e;
        }
        host.setView("today");
        host.setFocus(true);
        host.setFingering(false);
        host.flags(host.active());
        host.lockMetro();
        host.renderToday();
        host.show();
        host.scroll();
      } catch (e) {
        host.notify("Extra practice unavailable", host.escape(e.message));
      }
    }
    function cancelQueue() {
      if (!host.free() || !host.confirm("Close this optional list? Saved records remain.")) return;
      const q = host.queue();
      if (q) {
        q.cancelled = true;
        try {
          host.safeSave();
        } catch (err) {
          delete q.cancelled;
          throw err;
        }
        host.library();
      }
    }
    function withIntent(prior) {
      return function(a, q, i) {
        let t = prior(a, q, i);
        const intent = host.intent(t);
        if (intent === "silent" || intent === "quiet") {
          t.ungraded = true;
          t.focus = "Follow the current corrective step. No speed test.";
        }
        if (intent === "reflection") {
          const s = a.instructions || "";
          const kind = /solf[eéè]ge/i.test(s) ? "sol" : /harmony|triad|minor/i.test(s) ? "harmony" : "rhythm";
          t = host.lesson(t, kind);
        }
        return t;
      };
    }
    function withStages(prior) {
      return function(a, q, i) {
        const t = prior(a, q, i);
        if (a.stages?.length) {
          if (t.v7Kind === "fullF")
            throw Error("Full F uses the safe built-in stages and six-string check.");
          t.stages737 = a.stages.map((s) => ({ ...s }));
        }
        return t;
      };
    }
    function withListening(prior) {
      return function(action) {
        if (action !== "ear") return prior(action);
        if (!host.free())
          return host.lockNotice("Complete Today first; finish pending work or recovery.");
        let t = host.resolve(
          host.task("extra-ear", "ear", "ear", 120, {
            title: "Listening and pulse",
            focus: "Guided pulse recognition."
          })
        );
        if (!t || !host.isListening(t)) return prior(action);
        t = { ...t, v7Extra: true, u73Origin: "skills", purpose: "extra" };
        host.state().coach.active = {
          id: "ear-" + host.now() + "-" + host.random().toString(36).slice(2),
          task: t,
          day: host.today(),
          remainingMs: t.seconds * 1e3,
          status: "paused",
          createdAt: host.now(),
          started: false
        };
        host.setView("today");
        host.setFocus(true);
        host.flags(host.active());
        host.lockMetro();
        host.persist();
        host.renderToday();
      };
    }
    function begin(prior) {
      host.stopDemo();
      const a = host.active();
      if (a?.task.x734Id && !a.started) {
        const q = host.queue(), x = q?.tasks[a.task.x734Index];
        const why = x ? host.blocked(x) : "Optional assignment unavailable";
        if (why) return host.notify("Protected / unavailable", host.escape(why));
      }
      return prior();
    }
    return {
      launchDirect,
      catalog,
      queue,
      done,
      next,
      build,
      launchQueue,
      cancelQueue,
      withIntent,
      withStages,
      withListening,
      begin
    };
  }

  // src/music/fingering.mjs
  var FINGERINGS = {
    G: [2, 1, 0, 0, 0, 3],
    C: [null, 3, 2, 0, 1, 0],
    D: [null, null, 0, 1, 3, 2],
    Em: [0, 2, 3, 0, 0, 0],
    A: [null, 0, 2, 1, 3, 0],
    E: [0, 2, 3, 1, 0, 0],
    Dm: [null, null, 0, 2, 3, 1],
    Am: [null, 0, 2, 3, 1, 0],
    F: [null, null, 3, 2, 1, 1],
    B7: [null, 2, 1, 3, 0, 4]
  };
  function renderChord(ch, escape) {
    var frets = CHORDS[ch], fingers = FINGERINGS[ch];
    if (!frets || !fingers) return "";
    var svg = '<svg viewBox="0 0 150 145" role="img" aria-label="' + escape(ch + " chord " + frets.split("").join(" ")) + '"><text x="75" y="14" fill="var(--text)" text-anchor="middle" font-size="14" font-weight="700">' + escape(ch) + "</text>";
    ["E", "A", "D", "G", "B", "e"].forEach(function(str, i) {
      var x = 25 + i * 20;
      svg += '<text x="' + x + '" y="29" fill="var(--muted)" text-anchor="middle" font-size="9">' + str + '</text><path d="M' + x + ' 46V130" stroke="var(--muted)" stroke-width="' + (i === 0 ? 1.7 : 1) + '"/>';
      var f = frets[i];
      if (f === "x")
        svg += '<text x="' + x + '" y="42" text-anchor="middle" fill="var(--red)" font-size="13">\xD7</text>';
      if (f === "0")
        svg += '<circle cx="' + x + '" cy="38" r="3.5" stroke="var(--text)" fill="none"/>';
    });
    for (var j = 0; j <= 4; j++)
      svg += '<path d="M25 ' + (46 + j * 21) + 'H125" stroke="var(--muted)" stroke-width="' + (j === 0 ? 3 : 1) + '"/>';
    frets.split("").forEach(function(f, i) {
      if (+f > 0) {
        var x = 25 + i * 20, y = 35.5 + Number(f) * 21;
        svg += '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + (fingers[i] === 1 ? "var(--teal)" : "#a9c4d8") + '"/><text x="' + x + '" y="' + (y + 3.5) + '" font-size="10" text-anchor="middle" fill="#101518" font-weight="700">' + fingers[i] + "</text>";
      }
    });
    return '<div class="coach-chord">' + svg + '</svg><span class="coach-small mono">' + escape(frets.split("").join(" ")) + "</span></div>";
  }
  function correctionCue(p) {
    if (p === "Dm\u2192A")
      return "With your A fingering (2\u20131\u20133), the index moves from high e fret 1 to G fret 2; middle from G fret 2 to D fret 2; ring from B fret 3 to B fret 2. No stationary anchor. Keep fingers close and release pressure before moving.";
    if (p === "A\u2192D")
      return "Assuming standard D fingering, keep index lightly on G fret 2; move middle to high e fret 2 and ring to B fret 3. Verify every string.";
    if (p === "D\u2192E")
      return "Assuming standard shapes, guide index along G from fret 2 to fret 1. Move middle to A fret 2 and ring to D fret 2. Release rather than squeeze.";
    if (p === "E\u2192Dm")
      return "Release pressure. Rehearse the coordinated move to Dm: index to high e fret 1, middle to G fret 2, ring to B fret 3. Strum from D only.";
    return "Release fretting pressure, keep your fingertips close to the strings, and rehearse the shortest comfortable movement. Check the chord tones individually.";
  }

  // src/practice/technique.mjs
  var PICKING_SEQUENCES = {
    1: [6, 5, 4, 3, 2, 1, 2, 3, 4, 5, 6],
    2: [6, 3, 2, 3],
    3: [6, 3, 2, 1]
  };
  function pickingSequence(w) {
    return w.stage === 1 ? PICKING_SEQUENCES[1] : w.stage === 2 ? PICKING_SEQUENCES[w.pattern ? 3 : 2] : [6, 3, 2, 1];
  }
  var FULL_F_STAGES = [
    {
      seconds: 20,
      name: "Isolated C",
      task: "B string fret 1, index finger. Pluck, release, repeat gently."
    },
    {
      seconds: 15,
      name: "Mini barre",
      task: "B and high e, fret 1. Roll index slightly; check both strings."
    },
    {
      seconds: 15,
      name: "Minimum pressure",
      task: "Release until buzz, then restore just enough pressure. No sustained squeeze."
    },
    {
      seconds: 50,
      name: "Full F formations",
      task: "Form 133211, pluck all six, release fully. Repeat comfortably; index must sound low E, B and high e."
    },
    {
      seconds: 20,
      name: "Fresh clarity checks",
      task: "Form and release at least twice if comfortable. Test E A D G B e individually; stop for pain."
    }
  ];
  var FULL_F_RETENTION = [
    {
      seconds: 20,
      name: "First fresh formations",
      task: "Without rehearsing, form full F, pluck six strings and release. Repeat once if comfortable. Judge only these first attempts."
    },
    {
      seconds: 80,
      name: "Rest and reflect",
      task: "Hands off strings. Recall which strings sounded clearly and whether you used relaxed pressure. Do not rehearse again during the test."
    },
    {
      seconds: 20,
      name: "Recall clarity",
      task: "Hands off. Prepare to record the clarity of the first two formations, not any later attempt."
    }
  ];
  var CORRECTIVE_STAGES = [
    {
      seconds: 60,
      name: "Silent movement",
      task: "Release pressure; move between shapes without strumming."
    },
    {
      seconds: 60,
      name: "Controlled single strokes",
      task: "One downstroke per chord per numbered beat. Verify shape and release."
    },
    {
      seconds: 60,
      name: "Correct L2",
      task: "Two downstrokes per numbered beat, switch on next numbered beat. Keep the hand relaxed."
    }
  ];
  var SOLFEGE_STAGES = [
    {
      name: "Major scale",
      task: "Pick, listen and sing Do\u2013Re\u2013Mi\u2013Fa\u2013Sol\u2013La\u2013Ti\u2013Do. Descend slowly. Match the pitch in a comfortable octave.",
      seq: [0, 1, 2, 3, 4, 5, 6, 7]
    },
    {
      name: "Tonic recognition",
      task: "Pick and sing Do\u2013Mi\u2013Sol\u2013Mi\u2013Do. Try singing before picking, then check the pitch.",
      seq: [0, 2, 4, 2, 0]
    },
    {
      name: "Dominant recognition",
      task: "Pick and sing Sol\u2013Ti\u2013higher Re. Then recall Do and check it with the guitar.",
      seq: [4, 6, 8]
    }
  ];
  var SOLFEGE_NOTES = [
    ["E", 3, "Do"],
    ["E", 5, "Re"],
    ["A", 2, "Mi"],
    ["A", 3, "Fa"],
    ["A", 5, "Sol"],
    ["D", 2, "La"],
    ["D", 4, "Ti"],
    ["D", 5, "Do"],
    ["G", 2, "Re"]
  ];
  function timedStage(t, remaining) {
    let passed = Math.max(0, t.seconds - remaining / 1e3), at = 0, ss = t.v7Stages || [];
    for (let i = 0; i < ss.length; i++) {
      let end = at + ss[i].seconds;
      if (passed < end || i === ss.length - 1)
        return { i, s: ss[i], left: Math.max(0, Math.ceil(end - passed)) };
      at = end;
    }
    return null;
  }
  function solfegeStage(t, ms2) {
    let n = t.seconds >= 360 ? 3 : 1, span = t.seconds / n, elapsed = Math.max(0, t.seconds - ms2 / 1e3), i = Math.min(n - 1, Math.floor(elapsed / span));
    return { i, n, left: Math.max(0, Math.ceil((i + 1) * span - elapsed)), s: SOLFEGE_STAGES[i] };
  }
  function splitStages(seconds2, steps) {
    let total = steps.reduce((s, x) => s + x[0], 0), left = seconds2;
    return steps.map(([weight, action], i) => {
      let n = i === steps.length - 1 ? left : Math.floor(seconds2 * weight / total);
      left -= n;
      return { seconds: n, action };
    }).filter((s) => s.seconds > 0);
  }
  function createTechnique(ports) {
    function profile(id2, initial) {
      var c = ports.ensure();
      if (!c.tech) c.tech = {};
      var k = String(id2);
      if (!c.tech[k])
        c.tech[k] = {
          working: ports.clampBpm(initial || 60),
          stable: null,
          days: [],
          lastAt: 0,
          stage: 1,
          pattern: 0,
          status: "development",
          checks: [],
          history: [],
          failDays: [],
          due: null
        };
      return c.tech[k];
    }
    function fullFProfile() {
      let c = ports.ensure();
      if (!c.fullF) c.fullF = { days: [], lastAt: 0, status: "development", due: null, history: [] };
      return c.fullF;
    }
    const isSolfege = (t) => t?.type === "ear" && /solf[eéè]ge/i.test(t.title || "") && !ports.isListening(t);
    function intent(t) {
      if (!t) return "";
      if (t.v7Kind === "fullF") return "barre";
      if (ports.isSong(t)) return "song";
      if (ports.isListening(t)) return "listening";
      if (ports.isSolfege(t)) return "solfege";
      if (t.type === "corrective") return "correction";
      if (t.type === "rhythm-transition") return "rhythm-transition";
      if (t.noMetro && t.type === "pair") return "silent";
      if (t.noMetro && ["warmup", "engine"].includes(t.type)) return "quiet";
      if (t.type === "sprint") return "sprint";
      if (t.ungraded) return "reflection";
      return "timed";
    }
    function stages(t) {
      let k = ports.intent(t), ch = t.pair?.split("\u2192") || [];
      if (k === "silent")
        return splitStages(t.seconds, [
          [
            1,
            "Form " + ch[0] + ", release pressure and lift slightly. Reform accurately. Repeat with " + ch[1] + "."
          ],
          [
            1,
            "Switch between " + ch.join(" and ") + " slowly. Keep fingertips near the strings. No strumming."
          ],
          [
            2,
            "Count 1\u20132\u20133\u20134 at an easy internal pulse. Alternate the shapes on each number. Slow the pulse if you land late. No strumming."
          ]
        ]);
      if (k === "quiet") {
        if (t.drill === 8) {
          let w = ports.tech(t.techId, t.techBpm), seq = w.stage < 3 ? pickingSequence(w).join("\u2013") : w.stage === 3 ? "G: 6\u20133\u20132\u20131; C: 5\u20133\u20132\u20131; D: 4\u20133\u20132\u20131; Em: 6\u20133\u20132\u20131" : "G: 6\u20133\u20132\u20133; C: 5\u20133\u20132\u20131; D: 4\u20133\u20132\u20133; Em: 6\u20133\u20132\u20131";
          return splitStages(t.seconds, [
            [1, "Find the strings with the pick. " + seq + ". Keep fretting pressure light."],
            [
              2,
              "Pick or touch the strings in this order: " + seq + ". Alternate down/up, at your own pace."
            ],
            [1, "Repeat the difficult string crossing slowly. Keep the pick close to the strings."]
          ]);
        }
        return splitStages(t.seconds, [
          [1, "Review the displayed movement or pattern. Find the starting position."],
          [2, "Practise slowly, without a pulse target. Keep movements small and relaxed."],
          [1, "Repeat the difficult movement and check accuracy. Stop if uncomfortable."]
        ]);
      }
      if (k === "reflection" && t.lesson737) return t.lesson737.stages;
      return null;
    }
    function withCustomStages(prior) {
      return (t) => t.stages737?.length ? t.stages737 : prior(t);
    }
    return { profile, fullFProfile, isSolfege, intent, stages, withCustomStages };
  }

  // src/ui/exercise-guide.mjs
  function createExerciseGuide(ports) {
    function beatCells(groups, labels3, chords) {
      return '<div class="coach-pattern v61-pattern"><div class="v61-grid" style="grid-template-columns:repeat(' + groups.length + ',minmax(0,1fr))">' + groups.map(function(g, i) {
        return '<div class="v61-beat" data-v61-beat="' + i + '">' + (chords ? "<strong>" + ports.escape(chords[i]) + "</strong>" : "") + "<small>" + ports.escape(labels3[i]) + '</small><div class="v61-strokes">' + g.split("").map(function(x, j) {
          return '<b data-v61-sub="' + j + '">' + ports.escape(x) + "</b>";
        }).join("") + "</div></div>";
      }).join("") + "</div></div>";
    }
    function baseGuide(t, full) {
      var h = "";
      if (t.type === "rhythm-transition") {
        h += rhythmMarkup(t, ports.escape, beatCells);
      } else if (t.type === "pair") {
        var ch = t.pair.split("\u2192"), lev = t.level || 2, pattern = lev === 1 ? "\u2193" : lev === 2 ? "\u2193\u2193" : lev === 3 ? "\u2193\u2191" : "\u2193\u2191\u2193\u2191";
        h += (!full ? '<div class="coach-chords">' + ch.map(ports.chord).join("") + "</div>" : "") + beatCells(Array(4).fill(pattern), ["1", "2", "3", "4"], [ch[0], ch[1], ch[0], ch[1]]) + '<p class="coach-small">L' + lev + " \xB7 Change on every numbered beat. " + (lev === 2 ? "Play two downstrokes per beat." : "Follow the assigned strokes.") + "</p>";
      } else if (t.type === "engine") {
        var en = ENGINES[t.engine - 1], groups = en.pat.trim().split(/\s+/);
        h += '<div class="coach-small">' + ports.escape(KEYS.find((k) => k.id === t.key).loop.join(" \u2192 ")) + " \xB7 " + en.sig + "</div>" + beatCells(
          groups,
          groups.map((_, i) => String(i + 1))
        ) + '<p class="coach-small">\u2193 down \xB7 \u2191 up \xB7 \xD7 mute \xB7 _ silent. Beat groups follow the original engine pattern.</p>';
      } else if (t.type === "warmup" && t.techId != null) {
        var w = ports.tech(t.techId, t.techBpm);
        h += '<div class="coach-small">' + ports.escape(t.techPurpose || "development") + " \xB7 " + w.days.length + "/" + t.techMinDays + " qualifying days \xB7 Stable " + (w.stable ?? "\u2014") + "</div>";
        if (t.drill === 8) {
          h += '<div class="coach-chords" style="grid-template-columns:1fr">' + (w.stage >= 3 ? ["G", "C", "D", "Em"].map(ports.chord).join("") : ports.chord("G")) + '</div><div class="coach-pattern v61-pattern">' + (w.stage < 3 ? ports.pickingSequence(w).join(" \u2192 ") : w.stage === 3 ? "G: 6\u20133\u20132\u20131 | C: 5\u20133\u20132\u20131 | D: 4\u20133\u20132\u20131 | Em: 6\u20133\u20132\u20131" : "G: 6\u20133\u20132\u20133 | C: 5\u20133\u20132\u20131 | D: 4\u20133\u20132\u20133 | Em: 6\u20133\u20132\u20131") + '</div><div class="coach-small">One note per beat \xB7 alternate \u2193 \u2191</div>';
        } else if (t.drill === 9)
          h += '<div class="coach-pattern mono v61-pattern">e 0\u20133 \xB7 B 0\u20133 \xB7 G 0\u20132<br>D 0\u20132 \xB7 A 0\u20132 \xB7 E 0\u20133</div>';
        else if (t.drill === "barre")
          h += '<div class="coach-chords" style="grid-template-columns:1fr">' + ports.chord("F") + '</div><p class="coach-small">Check each of the four required strings individually.</p>';
        else if (t.drill === 0)
          h += '<div class="coach-pattern v61-pattern">1 \u2192 2 \u2192 3 \u2192 4 \xB7 reverse<br>\u2193 \u2191 \u2193 \u2191</div>';
        else if (t.drill <= 3)
          h += '<div class="coach-pattern v61-pattern">Fingers ' + t.drill + " \u2194 " + (t.drill + 1) + "</div>";
        else
          h += '<div class="coach-pattern v61-pattern">Root string: ' + ["E", "A", "D", "G"][t.drill - 4] + "<br>Major scale: 1 2 3 4 5 6 7 1</div>";
        h += '<p class="coach-small">' + (t.drill === 8 || t.drill === "barre" ? "Zero errors" : "0\u20132 errors") + " \xB7 relaxed \xB7 separate-day retention. " + (w.due ? "Next maintenance: " + w.due : "") + "</p>";
      }
      if (!full && t.focus) h += '<p class="coach-guide">' + ports.escape(t.focus) + "</p>";
      return h;
    }
    function fullFDiagram() {
      return '<div class="coach-chord"><svg viewBox="0 0 150 155" role="img" aria-label="Full F 133211 index barre all strings fret one, ring A3, little D3, middle G2"><text x="75" y="13" text-anchor="middle" fill="var(--text)" font-size="13">F major \xB7 133211</text>' + ["E", "A", "D", "G", "B", "e"].map(
        (s, i) => '<text x="' + (25 + i * 20) + '" y="28" text-anchor="middle" fill="var(--muted)" font-size="10">' + s + '</text><path d="M' + (25 + i * 20) + ' 34V130" stroke="var(--muted)"/>'
      ).join("") + [34, 66, 98, 130].map(
        (y, i) => '<path d="M25 ' + y + 'H125" stroke="var(--muted)" stroke-width="' + (i === 0 ? 3 : 1) + '"/>'
      ).join("") + '<rect x="16" y="41" width="118" height="18" rx="9" fill="var(--teal)"/><text x="75" y="54" text-anchor="middle" fill="#101518" font-size="11">1</text>' + [
        [45, 114, 3],
        [65, 114, 4],
        [85, 82, 2]
      ].map(
        (p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#a9c4d8"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" fill="#101518" font-size="11">' + p[2] + "</text>"
      ).join("") + "</svg></div>";
    }
    function stageList(t, a) {
      let q = ports.timedStage(t, a ? a.remainingMs : t.seconds * 1e3);
      if (!q) return "";
      let x = t.v7Kind === "song" ? ports.songs()[t.libraryIndex] : null;
      return '<div class="v7-stages">' + t.v7Stages.map(
        (s, i) => '<div class="v7-stage ' + (i === q.i ? "current" : "") + '"><span>' + (i + 1) + ". " + ports.escape(s.name) + "</span><b>" + ports.formatTime(s.seconds) + "</b></div>"
      ).join("") + '</div><div class="coach-notice" id="v7StageCue"><b>' + ports.escape(q.s.name) + '</b> \xB7 <span id="v7StageLeft">' + ports.formatTime(q.left) + "</span><p>" + ports.escape(q.s.task) + (t.correctionRecipe?.version === 2 ? '</p><p class="coach-small">' + (q.s.pulse ? "Practice click: " + ports.escape(q.s.pulse.meter) + " \xB7 " + q.s.pulse.bpm + " BPM" : "Self-paced \xB7 metronome off") + " \xB7 Pause for rest or clarification; completion is not mastery." : "") + '</p></div><div id="v7StageDetails">' + (x ? ports.songSection(x, a?.v7Section || 0, q.s.ear, a?.v7Pattern) : t.v7Kind === "correction" ? correctionPattern(t, q.i) : "") + "</div>" + (x && !q.s.ear ? ports.songArrangement(x) : "");
    }
    function correctionPattern(t, i) {
      let ch = t.pair.split("\u2192");
      return i === 0 ? '<p class="coach-small">No strumming \xB7 ' + ports.escape(ch.join(" \u2194 ")) + "</p>" : beatCells(
        Array(4).fill(i === 1 ? "\u2193" : "\u2193\u2193"),
        ["1", "2", "3", "4"],
        [ch[0], ch[1], ch[0], ch[1]]
      );
    }
    function withRepertoireGuide(prior) {
      return function(t, full) {
        if (t.v7Kind === "fullF")
          return fullFDiagram() + '<p class="coach-small">' + ports.fullF().days.length + "/3 separate qualifying days \xB7 " + ports.escape(t.fPurpose) + " \xB7 no speed target</p>" + (full ? stageList(t, ports.active()) : "");
        if (t.v7Kind === "song") {
          let x = ports.songs()[t.libraryIndex];
          return ports.songInfo(x) + (full ? stageList(t, ports.active()) : '<p class="coach-small">' + t.v7Stages.length + " guided stages \xB7 " + ports.formatTime(t.seconds) + "</p>");
        }
        if (t.v7Kind === "correction" || t.v7Kind === "cause-correction")
          return full ? stageList(t, ports.active()) : '<p class="coach-small">Three timed corrective stages; no progression credit.</p>';
        if (t.type === "pair" || t.type === "engine") {
          let p = t.type === "pair" ? t.pair.split("\u2192") : t.v7Progression || KEYS.find((k) => k.id === t.key).loop;
          let box = '<div class="v7-chord-now"><div><small>Current chord</small><b id="v7Current">' + ports.escape(p[0]) + '</b></div><div><small>Next chord</small><b id="v7Next">' + ports.escape(p[1]) + "</b></div></div>";
          if (t.type === "pair") return box + prior(t, full);
          let en = ENGINES[t.engine - 1], groups = en.pat.trim().split(/\s+/);
          return box + '<p class="coach-small">' + ports.escape(p.join(" \u2192 ")) + " \xB7 one bar/chord \xB7 " + en.sig + "</p>" + beatCells(
            groups,
            groups.map((_, i) => String(i + 1))
          ) + '<p class="coach-small">\u2193 down \xB7 \u2191 up \xB7 \xD7 mute \xB7 _ silent. Original engine pattern.</p>';
        }
        return prior(t, full);
      };
    }
    function solfegeDiagram(s) {
      let strings = ["G", "D", "A", "E"], used = [...new Set(s.seq)];
      return '<svg viewBox="0 0 290 144" role="img" aria-label="Movable G major, frets 2 to 5, no open strings" style="width:100%;max-width:300px;display:block;margin:auto">' + strings.map(
        (v, i) => '<text x="8" y="' + (39 + i * 30) + '" fill="var(--text)" font-size="12">' + v + '</text><path d="M30 ' + (35 + i * 30) + 'H282" stroke="var(--muted)"/>'
      ).join("") + [0, 1, 2, 3, 4].map(
        (i) => '<path d="M' + (30 + i * 63) + ' 23V132" stroke="var(--muted)"/>' + (i < 4 ? '<text x="' + (61.5 + i * 63) + '" y="14" text-anchor="middle" fill="var(--text)" font-size="12">' + (i + 2) + "</text>" : "")
      ).join("") + used.map((i) => {
        let [str, f, n] = SOLFEGE_NOTES[i], x = 61.5 + (f - 2) * 63, y = 35 + strings.indexOf(str) * 30;
        return '<rect x="' + (x - 20) + '" y="' + (y - 10) + '" width="40" height="20" rx="9" fill="var(--teal)"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" fill="#101518" font-size="12">' + n + "</text>";
      }).join("") + '</svg><p class="coach-small mono">' + s.seq.map((i) => SOLFEGE_NOTES[i].slice(0, 2).join("")).join(" \xB7 ") + "</p>";
    }
    function barreDiagram(q, t) {
      if (t.fPurpose === "retention")
        return '<p class="coach-small">Independent retention \xB7 no fingering prompts.</p>';
      if (q.s.name === "Isolated C" || q.s.name === "Mini barre" || q.s.name === "Minimum pressure") {
        let mini = q.s.name !== "Isolated C";
        return '<svg viewBox="0 0 160 120" role="img" aria-label="' + (mini ? "Index on B and high e fret one" : "Index on B fret one") + '" style="display:block;width:155px;margin:auto">' + ["E", "A", "D", "G", "B", "e"].map(
          (s, i) => '<text x="' + (25 + i * 22) + '" y="16" fill="var(--text)" text-anchor="middle" font-size="11">' + s + '</text><path d="M' + (25 + i * 22) + ' 25V109" stroke="var(--muted)"/>'
        ).join("") + [25, 53, 81, 109].map(
          (y, i) => '<path d="M25 ' + y + 'H135" stroke="var(--muted)" stroke-width="' + (i === 0 ? 3 : 1) + '"/>'
        ).join("") + (mini ? '<rect x="103" y="29" width="42" height="20" rx="10" fill="var(--teal)"/><text x="124" y="43" text-anchor="middle" fill="#101518" font-size="12">1</text>' : '<circle cx="113" cy="39" r="10" fill="var(--teal)"/><text x="113" y="43" text-anchor="middle" fill="#101518" font-size="12">1</text>') + '</svg><p class="coach-small">' + (mini ? "Pick B and high e only." : "Pick B only; other strings not tested.") + "</p>";
      }
      return fullFDiagram().replace('class="coach-chord"', 'class="u732-f-diagram"');
    }
    function physicalStagePanel(t, a) {
      if (!t || a?.status === "finished") return "";
      let q, diagram, next, n;
      if (ports.isSolfege(t)) {
        q = ports.solfegeStage(t, a ? a.remainingMs : t.seconds * 1e3);
        diagram = solfegeDiagram(q.s);
        n = q.n;
        next = q.i + 1 < n ? SOLFEGE_STAGES[q.i + 1].name : "Assessment";
      } else if (t.v7Kind === "fullF") {
        q = ports.timedStage(t, a ? a.remainingMs : t.seconds * 1e3);
        if (!q) return "";
        n = t.v7Stages.length;
        diagram = barreDiagram(q, t);
        next = t.v7Stages[q.i + 1]?.name || "Six-string assessment";
      } else return "";
      return '<div class="coach-notice" id="u732Stage" data-stage="' + q.i + '"><div class="coach-row"><b>Stage ' + (q.i + 1) + " / " + n + '</b><b id="u732StageLeft">' + ports.formatTime(q.left) + "</b></div><h3>" + ports.escape(q.s.name) + "</h3>" + diagram + "<p>" + ports.escape(q.s.task) + '</p><p class="coach-small">Next: ' + ports.escape(next) + "</p></div>";
    }
    function withPhysicalGuide(prior) {
      return function(t, full) {
        if (t.v7Kind === "fullF" || ports.isSolfege(t))
          return full ? ports.physicalStagePanel(t, ports.active()) : '<p class="coach-small">Guided stages \xB7 ' + ports.formatTime(t.seconds) + "</p>";
        return prior(t, full);
      };
    }
    function updatePhysicalStage() {
      let a = ports.active(), el = ports.element("u732Stage");
      if (!a || !el || a.status === "finished") return;
      let t = a.task, q = ports.isSolfege(t) ? ports.solfegeStage(t, a.remainingMs) : t.v7Kind === "fullF" ? ports.timedStage(t, a.remainingMs) : null;
      if (!q) return;
      if (+el.dataset.stage !== q.i) {
        el.outerHTML = ports.physicalStagePanel(t, a);
      } else {
        let l = ports.element("u732StageLeft");
        if (l) l.textContent = ports.formatTime(q.left);
      }
    }
    function intentStagePanel(t, a) {
      let ss = ports.stages(t);
      if (!ss) return "";
      let elapsed = Math.max(0, t.seconds - (a?.remainingMs ?? t.seconds * 1e3) / 1e3), offset = 0, i = 0;
      while (i < ss.length - 1 && elapsed >= offset + ss[i].seconds) {
        offset += ss[i].seconds;
        i++;
      }
      return '<div id="t737Stage" class="coach-notice" data-stage="' + i + '"><div class="coach-row"><b>Step ' + (i + 1) + " / " + ss.length + "</b><b>" + ports.formatTime(Math.max(0, Math.ceil(offset + ss[i].seconds - elapsed))) + "</b></div><p>" + ports.escape(ss[i].action) + '</p><p class="coach-small">Next: ' + (i + 1 < ss.length ? ports.escape(ss[i + 1].action) : "Quick assessment") + "</p></div>";
    }
    function withSolfegeSequence(prior) {
      return function(t, a) {
        let h = prior(t, a);
        if (!ports.isSolfege(t) || !h) return h;
        let q = ports.solfegeStage(t, a ? a.remainingMs : t.seconds * 1e3), seq = q.s.seq.map((i) => SOLFEGE_NOTES[i]);
        let text = seq.map(([s, f, n], i) => i + 1 + ". " + n + " (" + s + " string, fret " + f + ")").join(" \u2192 ");
        return h.replace("</div></div>", "</div></div>").replace(
          "</h3>",
          '</h3><p class="coach-small">' + ports.escape(text) + "</p><p>Pick one note, listen, sing it in a comfortable octave, then check against the guitar. Move to the next note only when ready.</p>" + (a?.status === "running" ? "" : '<button type="button" class="coach-secondary" data-t737-demo="sol-' + q.i + '">Hear this sequence</button>')
        );
      };
    }
    return {
      beatCells,
      baseGuide,
      fullFDiagram,
      stageList,
      correctionPattern,
      withRepertoireGuide,
      solfegeDiagram,
      barreDiagram,
      physicalStagePanel,
      withPhysicalGuide,
      updatePhysicalStage,
      intentStagePanel,
      withSolfegeSequence
    };
  }

  // src/practice/assessment.mjs
  function createAssessment(ports) {
    function crReadForm(form) {
      if (!form) return { count: null, lost: false, cause: "", hand: "", note: "" };
      var v = form.querySelector(".cr-count"), h = form.querySelector("input[type=radio]:checked"), l = form.querySelector(".cr-lost"), c = form.querySelector(".cr-cause"), n = form.querySelector(".cr-note"), f = form.querySelector(".cr-fullrun");
      const draft = {
        count: v && v.value.trim() !== "" ? Number(v.value) : null,
        lost: !!(l && l.checked),
        cause: c ? c.value : "",
        hand: h ? h.value : "",
        note: n ? n.value.trim().slice(0, 280) : "",
        fullRun: !!(f && f.checked)
      };
      const direct = readDirectChoices(form, draft);
      if (direct) return { ...draft, ...direct };
      if (draft.cause === "mixed" && (draft.lost || draft.count > 0) && form.querySelector(".cr-mixed-causes")) {
        Object.assign(
          draft,
          mixedDetails({
            mistakeCauses: [...form.querySelectorAll("[data-cr-detail]:checked")].map(
              (el) => el.dataset.crDetail
            ),
            primaryCause: form.querySelector(".cr-primary-cause")?.value
          })
        );
      }
      return draft;
    }
    function crPreview(form, persist) {
      if (!form || !form.querySelector("[data-cr-grade]")) return;
      var d = ports.crReadForm(form), i = form.querySelector(".cr-count");
      i.disabled = d.lost;
      if (d.lost && !d.cause) {
        form.querySelector(".cr-cause").value = "unknown";
        d.cause = "unknown";
      }
      if (d.count === 0 && !d.lost && !d.cause) {
        form.querySelector(".cr-cause").value = "none";
        d.cause = "none";
      }
      if (!syncDirectChoices(form, d) && form.id === "coachResult" && ["pair", "engine", "warmup", "rhythm-transition"].includes(form.dataset.crKind)) {
        const show = d.cause === "mixed" && (d.lost || d.count > 0);
        if (show && !form.querySelector(".cr-mixed-causes"))
          form.querySelector(".cr-cause")?.insertAdjacentHTML?.("afterend", mixedCauseMarkup(d));
        const group2 = form.querySelector(".cr-mixed-causes");
        if (group2) {
          group2.hidden = !show;
          const primary = form.querySelector(".cr-primary-cause");
          if (show && primary) {
            for (const option of primary.options)
              option.disabled = !!option.value && !d.mistakeCauses?.includes(option.value);
            if (!d.primaryCause) primary.value = "";
          }
        }
      }
      var result2 = ports.crGrade(
        d.count,
        d.hand,
        d.lost,
        +form.dataset.crSeconds,
        form.dataset.crKind
      ), g = form.querySelector("[data-cr-grade]");
      g.className = "coach-grade " + (result2.qualifies ? "good" : result2.code === "unstable" || result2.code === "pain" ? "bad" : result2.code === "pending" ? "" : "warn");
      var msg = result2.code === "pending" ? "Enter count and hand condition." : d.hand === "pain" ? "Physical practice stops; recovery mode opens." : d.hand === "tense" ? "No consolidation credit. Correct tension first." : result2.qualifies ? "Accuracy qualifies, subject to the exercise and retention rules." : result2.code === "unknown" ? "Unknown count never qualifies." : result2.code === "unstable" ? "Stop speed testing for this pair today." : "Hold BPM and diagnose.";
      if (form.dataset.crKind === "rhythm-transition" && result2.code !== "pending" && d.hand !== "pain") {
        g.className = "coach-grade";
        msg = "Self-reported rhythm practice only; no technical qualification.";
      }
      g.innerHTML = "<strong>" + ports.crEsc(result2.label) + "</strong>" + ports.crEsc(msg);
      if (form.id === "coachResult") {
        ports.coachDraft = d;
        var a = ports.crActive();
        if (a && a.status === "finished") {
          a.draft = d;
          if (persist) ports.save();
        }
      } else if (form.dataset.crExtra) ports.coachExtraDraft[form.dataset.crExtra] = d;
    }
    function techCommit(previous, t, d, ts, uuid, opts) {
      var r = previous(t, d, ts, uuid, opts);
      if (r.entry && t.type === "warmup" && t.techId != null && !(opts && opts.extra)) {
        const prior = ports.crEnsure().tech?.[String(t.techId)]?.lastAt;
        if (["retention", "maintenance-test"].includes(t.techPurpose) && Number.isFinite(prior) && prior > 0 && Number.isFinite(t.testStartedAt) && t.testStartedAt >= prior)
          r.entry.retentionRestMs = t.testStartedAt - prior;
        var n = d.lost ? null : d.count, g = ports.crGrade(n, d.hand, d.lost, t.seconds, t.type);
        var o = ports.v61TechResult(t, g, n, d.hand, ts, ports.crISO(new Date(ts)));
        r.entry.techId = t.techId;
        r.entry.techStage = t.techStage;
        r.entry.techPattern = t.techPattern;
        r.entry.techPurpose = t.techPurpose;
        r.entry.qualified = o.credit;
        r.entry.retentionPassed = !!o.retention;
        r.entry.decision = o.decision;
        r.entry.meta += " \xB7 " + o.decision;
        r.outcome = o;
      }
      return r;
    }
    function techPreview(previous, form, persist) {
      previous(form, persist);
      var a = ports.crActive();
      if (form && form.id === "coachResult" && a && a.task.techId != null && a.task.type === "warmup") {
        var d = ports.crReadForm(form), g = form.querySelector("[data-cr-grade]"), limit = a.task.drill === 8 || a.task.drill === "barre" ? 0 : 2;
        if (g && d.hand === "relaxed" && !d.lost && Number.isInteger(d.count) && (d.count > limit || a.task.interrupted)) {
          g.className = "coach-grade warn";
          g.innerHTML = "<strong>Logged \u2014 no technical credit</strong>" + (a.task.interrupted ? "Interrupted attempt cannot qualify." : "This exercise requires " + limit + " or fewer mistakes.");
        }
      }
    }
    function v7Read(previous, form) {
      if (form?.dataset.v7Kind)
        return {
          hand: form.querySelector(".v7-hand").value,
          note: form.querySelector(".v7-note").value.slice(0, 280),
          strings: [...form.querySelectorAll(".v7-string")].map((s) => s.value),
          ratings: [...form.querySelectorAll(".v7-rating")].map((s) => s.value),
          fresh: !!form.querySelector(".v7-fresh")?.checked,
          runs: [...form.querySelectorAll(".v7-run:checked")].map((s) => +s.value),
          count: null,
          lost: true,
          cause: "unknown"
        };
      let d = previous(form);
      d.l2 = !!form?.querySelector(".v7-l2")?.checked;
      return d;
    }
    function v7Validate(previous, t, d) {
      if (t.v7Kind === "fullF" || t.v7Kind === "song")
        return ["relaxed", "moderate", "tense", "pain"].includes(d.hand) ? "" : "Select your hand condition.";
      return previous(t, d);
    }
    function v7Preview(previous, f, p) {
      previous(f, p);
      if (f?.querySelector(".v7-l2") && !f.querySelector(".v7-l2").checked) {
        let g = f.querySelector("[data-cr-grade]");
        if (g) g.innerHTML += "<br>Correct L2 rhythm not confirmed \u2014 no progression credit.";
      }
    }
    function fullFResult(t, d, ts, day2, hand, e) {
      let qualified = false, retained = false, decision = "Completed \u2014 self-assessment only";
      let w = ports.v7F(), str = Array.from(
        { length: 6 },
        (_, i) => ["clear", "unclear", "untested"].includes(d.strings?.[i]) ? d.strings[i] : "untested"
      );
      let ok = t.seconds === 120 && str.every((s) => s === "clear") && d.fresh && hand === "relaxed" && !t.interrupted;
      const maintenance2 = w.status === "maintenance" && t.fPurpose === "retention";
      const redevelopment = w.status === "maintenance" && t.fPurpose === "development";
      const mayRedevelop = redevelopment && t.lifecycleAction === "redevelop" && !t.interrupted && !t.v7Extra && !t.u73Assisted && ["relaxed", "tense"].includes(hand) && redevelopmentAllowed(w, day2, t.testStartedAt) && d.fresh && str.every((s) => s !== "untested");
      let rest = t.testStartedAt - (t.fPriorAt || 0);
      if (t.fPurpose === "retention" && t.fPriorAt > 0 && Number.isFinite(rest) && rest >= 0)
        e.retentionRestMs = rest;
      w.lastAt = Math.max(w.lastAt, ts);
      e.barreShape = "133211";
      e.stringClarity = str;
      e.freshFormations = !!d.fresh;
      e.clearStrings = str.filter((s) => s === "clear").length;
      e.testedStrings = str.filter((s) => s !== "untested").length;
      if (mayRedevelop) beginRedevelopment(w);
      if (maintenance2) e.maintenanceReview = true;
      const reviewEligible = !t.interrupted && !t.v7Extra && !t.u73Assisted && t.seconds === 120 && t.fPriorAt > 0 && rest >= ports.CRS_DAY_MS && !maintenanceCheckedToday(w, day2) && !w.history.some((r) => r.day === day2) && d.fresh && str.every((s) => s !== "untested") && ["relaxed", "tense"].includes(hand);
      if (maintenance2 && !reviewEligible) {
        decision = "Maintenance review not eligible; no technical failure inferred";
      } else if (maintenance2 && !ok) {
        decision = maintenanceReviewFailed(w, day2);
      } else if (redevelopment && !mayRedevelop) {
        decision = "Development not approved or eligible; retained history unchanged";
      } else if (ok && t.fPurpose === "retention" && t.fPriorAt > 0 && rest >= ports.CRS_DAY_MS) {
        if (maintenance2) maintenanceReviewPassed(w);
        retained = qualified = true;
        w.status = "maintenance";
        w.due = ports.v61DatePlus(day2, 7);
        w.days = [];
        w.history.push({ day: day2, ts, retained: true });
        decision = "Full F retained; next review " + w.due;
      } else if (ok && t.fPurpose === "development") {
        if (!w.days.includes(day2)) w.days.push(day2);
        qualified = true;
        decision = w.days.length >= 3 ? "Three days complete; delayed retention next" : "Full F consolidation " + w.days.length + "/3";
      } else if (!ok) {
        decision = "Full F not yet qualified; diagnose clarity and effort";
        if (t.fPurpose === "retention") {
          w.status = "development";
          w.days = w.days.slice(0, 2);
          w.due = null;
        }
      }
      e.qualified = qualified;
      e.retentionPassed = retained;
      e.meta = e.clearStrings + "/6 clear \xB7 " + e.testedStrings + "/6 tested \xB7 " + hand + " \xB7 " + decision;
      return { qualified, retained, decision };
    }
    function u73SprintDraft() {
      let f = ports.document.querySelector(".u73-sprint"), v = f?.querySelector(".u73-sprint-count")?.value;
      return {
        switches: v == null || v === "" ? null : Number(v),
        mark: f?.querySelector(".u73-sprint-mark")?.value || "",
        hand: f?.querySelector(".u73-sprint-hand")?.value || "",
        note: f?.querySelector(".u73-sprint-note")?.value || ""
      };
    }
    function sprintRead(previous, f) {
      return f?.classList.contains("u73-sprint") ? ports.u73SprintDraft() : previous(f);
    }
    function optionalCommit(previous, t, d, ts, uuid, opts) {
      if (ports.state.log.some((e) => e.coachSessionId === uuid)) return { duplicate: true };
      let extra = !!t.v7Extra, assist = !!t.u73Assisted, full = t.v7Kind === "fullF", tech = t.techId != null && t.type === "warmup", protect = (extra || assist) && (full || tech), prior = protect ? ports.crCopy(full ? ports.v7F() : ports.v61Tech(t.techId, t.techBpm)) : null;
      if (t.type === "sprint") {
        let pd = ports.state.pairs[t.key][t.pair], count = Number.isInteger(d.switches) && d.switches >= 0 ? d.switches : null, best = count !== null && count > pd.sprintBest && !t.interrupted && d.hand !== "pain";
        if (best) {
          pd.sprintBest = d.switches;
          let date = new Date(ts);
          pd.sprintDate = date.getDate() + " " + ports.MONTHS[date.getMonth()];
          pd.sprintMark = d.mark;
        }
        let pc = ports.crPair(t.key, t.pair);
        pc.lastTargetedAt = Math.max(pc.lastTargetedAt || 0, ts);
        let e = {
          type: "sprint",
          head: "Key of " + t.key + " \xB7 " + t.pair,
          secs: 60,
          sprintCount: count,
          newBest: best,
          meta: (count === null ? "Count unverified" : count + " switches in 1:00") + " \xB7 " + (d.mark ? ports.labelOf(d.mark) : "unassessed"),
          hand: d.hand,
          coachNote: d.note,
          coachSessionId: uuid,
          coachCompleted: true,
          coachPurpose: "extra",
          qualified: false,
          interrupted: !!t.interrupted
        };
        ports.crRecord(e, ts);
        return { entry: e, outcome: { credit: false, decision: "Sprint logged; no CRS credit" } };
      }
      if (t.type === "corrective" && ports.document.querySelector(".u73-correction-hand"))
        d = { ...d, hand: ports.document.querySelector(".u73-correction-hand").value || "unknown" };
      if (t.type === "corrective" && t.correctionRecipe?.version === 2)
        d = {
          ...d,
          correctionReview: readCorrectionReview(t, ports.document.getElementById("coachResult")) || ports.crActive()?.correctionReview || d.correctionReview
        };
      let r = previous(
        assist && t.type === "pair" ? { ...t, purpose: "reinforcement" } : t,
        d,
        ts,
        uuid,
        opts
      );
      if (r.entry) {
        if (protect) {
          prior.lastAt = Math.max(prior.lastAt || 0, ts);
          if (full) ports.crEnsure().fullF = prior;
          else ports.crEnsure().tech[String(t.techId)] = prior;
          r.entry.qualified = false;
          r.entry.retentionPassed = false;
          r.entry.decision = assist ? "Assisted attempt; no independent qualification" : "Optional reinforcement; no technical progression";
          r.entry.meta = full ? r.entry.clearStrings + "/6 clear \xB7 " + r.entry.testedStrings + "/6 tested \xB7 " + r.entry.hand + " \xB7 " + r.entry.decision : (t.bpm ? t.bpm + " BPM \xB7 " : "") + (r.entry.mistakes == null ? "Count unknown" : r.entry.mistakes + " mistakes") + " \xB7 " + r.entry.hand + " \xB7 " + r.entry.decision;
          r.outcome = { credit: false, retention: false, decision: r.entry.decision };
        }
        if (assist) {
          r.entry.assisted = true;
          r.entry.qualified = false;
          r.entry.retentionPassed = false;
          r.entry.coachPurpose = t.purpose || t.techPurpose || t.fPurpose;
          r.entry.meta = (t.bpm ? t.bpm + " BPM \xB7 " : "") + (full ? r.entry.clearStrings + "/6 clear" : r.entry.mistakes == null ? "Count unknown" : r.entry.mistakes + " mistakes") + " \xB7 " + r.entry.hand + " \xB7 Assisted; no independent qualification";
          r.entry.decision = "Fingering assistance used; not an independent retention test";
          r.outcome = { credit: false, retention: false, decision: r.entry.decision };
        }
        if (extra) r.entry.optionalPractice = true;
      }
      return r;
    }
    function optionalPreview(previous, f, p) {
      previous(f, p);
      let t = ports.crActive()?.task, g = f?.querySelector("[data-cr-grade]");
      if (g && t && (t.v7Extra || t.u73Assisted)) {
        let d = ports.crReadForm(f), r = ports.crGrade(d.count, d.hand, d.lost, t.seconds, t.type);
        if (r.qualifies)
          g.innerHTML = "<strong>" + ports.crEsc(r.label) + "</strong>" + ports.crEsc(
            t.u73Assisted ? "Assisted; not an independent retention test." : t.type === "engine" ? "Optional engine evidence; engine-specific achievements remain separate from CRS." : ports.U73_REINFORCE
          );
      }
    }
    function optionalSave(previous) {
      let a = ports.crActive();
      if (a?.status === "finished" && a.task.type === "sprint") {
        let d = ports.u73SprintDraft(), err = ports.document.getElementById("coachError");
        if (!Number.isInteger(d.switches) || d.switches < 0 || d.switches > 1e4 || !d.mark || !d.hand) {
          err.textContent = "Enter successful switches, accuracy and hand condition.";
          return;
        }
        if (d.hand === "pain") return ports.crPain(true, d);
        let old = ports.crCopy(ports.state);
        try {
          ports.crCommit(a.task, d, a.finishedAt, a.id, { extra: true });
          ports.state.coach.active = null;
          delete ports.timers.coach;
          ports.crSafeSave();
          ports.crSetMetroLock();
          ports.crRenderAll();
        } catch (e) {
          ports.state = old;
          ports.crRenderToday();
        }
        return;
      }
      if (a?.status === "finished" && a.task.type === "corrective") {
        let h = ports.document.querySelector(".u73-correction-hand");
        if (h && !h.value) {
          ports.document.getElementById("coachError").textContent = "Select your hand condition.";
          return;
        }
        if (h?.value === "pain")
          return ports.crPain(true, {
            note: ports.document.getElementById("cr-note")?.value || "",
            hand: "pain"
          });
      }
      return previous();
    }
    function t737Read(f) {
      let val = (c) => f?.querySelector("." + c)?.value || "";
      return {
        accuracy: val("t737-accuracy"),
        movement: val("t737-movement"),
        landing: val("t737-landing"),
        hand: val("t737-hand") || "unknown",
        sol: [...f.querySelectorAll('[class^="t737-sol-"]')].map((x) => x.value),
        answer: val("t737-answer"),
        note: val("cr-note"),
        count: null,
        lost: false,
        cause: "unknown"
      };
    }
    function intentRead(previous, f) {
      return f?.classList.contains("t737-form") ? ports.t737Read(f) : previous(f);
    }
    function t737Validate(t, d) {
      let k = ports.t737Intent(t);
      if (k === "silent" || k === "quiet") {
        if (!d.accuracy || !d.movement || k === "silent" && !d.landing || !ports.document.querySelector(".t737-hand")?.value)
          return "Select the movement result and hand condition, or Not assessed.";
      }
      if (k === "solfege" && (d.sol.length !== (t.seconds >= 360 ? 3 : 1) || d.sol.some((x) => !x) || !ports.document.querySelector(".t737-hand")?.value))
        return "Select a result for each sequence and hand condition.";
      if (k === "reflection" && !d.answer) return "Choose an answer or Unsure / not assessed.";
      return "";
    }
    function intentSave(previous) {
      let a = ports.crActive(), f = ports.document.getElementById("coachResult");
      if (a?.status !== "finished" || !f?.classList.contains("t737-form")) return previous();
      let d = ports.t737Read(f), err = ports.t737Validate(a.task, d);
      if (err) {
        ports.document.getElementById("coachError").textContent = err;
        return;
      }
      if (d.hand === "pain") return ports.crPain(true, d);
      a.draft = d;
      let snapshot = ports.crCopy(ports.state);
      try {
        let t = { ...a.task, ungraded: true };
        let r = ports.crCommit(
          t,
          d,
          a.finishedAt || ports.now(),
          a.id,
          t.v7Extra ? { extra: true } : {}
        );
        if (!r.entry && !r.duplicate) throw Error("No result");
        ports.state.coach.active = null;
        delete ports.timers.coach;
        ports.coachDraft = null;
        ports.crSafeSave();
        ports.crSetMetroLock();
        ports.crRenderAll();
        ports.flashToast(
          "Session saved",
          "Learning / correction result saved. No technical qualification."
        );
      } catch (e) {
        ports.state = snapshot;
        ports.crTimerFlags(ports.crActive());
        ports.crRenderToday();
        ports.flashToast("Not saved", "Result kept. Export backup and retry.");
      }
    }
    function intentCommit(previous, t, d, ts, id2, opts) {
      let intent = ports.t737Intent(t), r = previous(t, d, ts, id2, opts);
      if (!r.entry) return r;
      let e = r.entry, a = ports.crActive();
      e.assessmentVersion = 737;
      e.trainingIntent = intent;
      if (intent === "rhythm-transition") {
        e.rhythmTransition = rhythmEvidence(t, e);
        e.qualified = false;
        e.qualifiedDay = false;
        e.retentionPassed = false;
        e.decision = "Rhythm-transition self-report \u2014 no qualification";
        e.grade = t.interrupted ? "interrupted" : "done";
        e.meta = t.bpm + " BPM \xB7 " + (e.mistakes == null ? "count unknown" : e.mistakes + " mistakes") + " \xB7 " + e.hand + " \xB7 " + e.decision + (t.substitution ? " \xB7 " + t.substitution : "");
        r.outcome = { decision: e.decision, credit: false };
      }
      if (["silent", "quiet", "solfege", "reflection"].includes(intent)) {
        e.mistakes = null;
        delete e.range;
        e.grade = "done";
        e.qualified = false;
        e.qualifiedDay = false;
        e.retentionPassed = false;
        if (intent === "silent" || intent === "quiet") {
          e.movementReview = {
            accuracy: d.accuracy || "untested",
            movement: d.movement || "untested",
            landing: d.landing || "untested"
          };
          e.meta = "Self-paced \xB7 " + e.movementReview.accuracy + " \xB7 " + e.movementReview.movement + " \xB7 " + (d.hand || "unknown") + " \xB7 no qualification";
        } else if (intent === "solfege") {
          e.solfegeStageReviews = ports.u732SolStages.slice(0, t.seconds >= 360 ? 3 : 1).map((s, i) => ({ stage: s.name, result: d.sol?.[i] || "untested" }));
          e.meta = "Solf\xE8ge self-assessment \xB7 pitch not independently verified";
        } else {
          let l = t.lesson737;
          e.learningReview = {
            answer: d.answer || null,
            correct: l && d.answer !== "" && d.answer !== "unsure" ? Number(d.answer) === l.answer : null,
            expected: l?.options[l.answer] || null,
            kind: l?.kind || "reflection"
          };
          e.meta = "Guided learning \xB7 " + (e.learningReview.correct === true ? "correct answer" : e.learningReview.correct === false ? "needs review" : "unassessed");
        }
        e.hand = d.hand || "unknown";
        e.decision = "Learning / correction \u2014 no technical qualification";
      }
      if (a?.ui737) e.ui737 = ports.crCopy(a.ui737);
      return r;
    }
    function intentPreview(previous, f, p) {
      previous(f, p);
      let a = ports.crActive(), g = f?.querySelector("[data-cr-grade]");
      if (a && g && f.id === "coachResult") {
        let d = ports.crReadForm(f), r = ports.crGrade(d.count, d.hand, d.lost, a.task.seconds, a.task.type);
        if (r.code !== "pending") {
          g.innerHTML = "<strong>" + ports.crEsc(r.label) + "</strong>" + ports.crEsc(
            a.task.type === "rhythm-transition" ? d.hand === "pain" ? "Physical practice stops; recovery mode opens." : a.task.interrupted ? "Interrupted rhythm observation; no technical qualification." : "Self-reported rhythm practice only; no technical qualification." : a.task.interrupted ? "Interrupted: no qualification." : a.task.v7Extra || a.task.u73Assisted ? "Reinforcement / assisted: no independent credit." : "Observed accuracy only. Final credit depends on pattern, exercise and retention rules."
          );
        }
      }
    }
    function interruptionCommit(previous, t, d, ts, id2, opts) {
      let a = ports.crActive(), f = t.v7Kind === "fullF" && t.interrupted, engine = t.type === "engine" && t.interrupted, old = f ? ports.crCopy(ports.v7F()) : engine ? ports.crCopy(ports.state.engines[t.key][t.engine]) : null;
      if (a) ports.t737UITick(a);
      let r = previous(t, d, ts, id2, opts);
      if (old && r.entry) {
        if (f) {
          old.lastAt = Math.max(old.lastAt || 0, ts);
          ports.crEnsure().fullF = old;
        } else ports.state.engines[t.key][t.engine] = old;
        r.entry.qualified = false;
        r.entry.retentionPassed = false;
        delete r.entry.advancedTo;
        r.entry.decision = "Interrupted \u2014 no technical failure inferred";
        r.entry.meta += " \xB7 No progression change";
        r.outcome = { credit: false, retention: false, decision: r.entry.decision };
      }
      return r;
    }
    function persistV7(f, a) {
      if (f && a && a.status === "finished") {
        a.draft = ports.crReadForm(f);
        ports.save();
      }
    }
    function persistOptionalChange(e, a) {
      if (a?.status === "finished" && a.task?.type === "corrective" && a.task.correctionRecipe?.version === 2 && e.target.matches("[data-cr-outcome],[data-cr-cause-review],[data-cr-new-cause]")) {
        a.correctionReview = readCorrectionReview(a.task, e.target.closest(".coach-form"));
        ports.crPersist();
      }
      if (e.target.matches(".u73-correction-hand") && a?.status === "finished") {
        a.draft = {
          note: ports.document.getElementById("cr-note")?.value || "",
          hand: e.target.value
        };
        ports.crPersist();
      }
      if (e.target.closest(".u73-sprint") && a?.status === "finished") {
        a.draft = ports.u73SprintDraft();
        ports.crPersist();
      }
    }
    function persistOptionalInput(e, a) {
      if (e.target.closest(".u73-sprint") && a?.status === "finished") {
        a.draft = ports.u73SprintDraft();
        ports.crPersist();
      }
      if (e.target.id === "cr-note" && a?.task.type === "corrective" && a.status === "finished") {
        a.draft = {
          note: e.target.value,
          hand: ports.document.querySelector(".u73-correction-hand")?.value || ""
        };
        ports.crPersist();
      }
    }
    function persistIntent(e) {
      let f = e.target.closest(".t737-form"), a = ports.crActive();
      if (f && a) {
        a.draft = ports.t737Read(f);
        ports.crPersist();
      }
    }
    function persistBaseInput(e) {
      var f = e.target.closest(".coach-form");
      if (f && f.querySelector("[data-cr-grade]")) ports.crPreview(f, true);
      else if (e.target.id === "cr-note" && ports.crActive() && ports.crActive().status === "finished") {
        ports.crActive().draft = { note: e.target.value.slice(0, 280) };
        ports.save();
      }
    }
    function persistBaseChange(e) {
      var f = e.target.closest(".coach-form");
      if (f && f.querySelector("[data-cr-grade]")) ports.crPreview(f, true);
    }
    return {
      crReadForm,
      crPreview,
      techCommit,
      techPreview,
      v7Read,
      v7Validate,
      v7Preview,
      fullFResult,
      u73SprintDraft,
      sprintRead,
      optionalCommit,
      optionalPreview,
      optionalSave,
      t737Read,
      intentRead,
      t737Validate,
      intentSave,
      intentCommit,
      intentPreview,
      interruptionCommit,
      persistV7,
      persistOptionalChange,
      persistOptionalInput,
      persistIntent,
      persistBaseInput,
      persistBaseChange
    };
  }

  // src/practice/legacy-assessment.mjs
  function createLegacyAssessment(ports) {
    function crExtraPendingPayload(id2, t) {
      var p = {
        id: id2,
        total: t.total,
        bpm: t.bpmAtStop || null,
        noMetro: !!t.noMetro,
        dayKey: ports.todayKey()
      };
      if (t.extraResult) p.extraResult = t.extraResult;
      return JSON.stringify(p);
    }
    function crExtraPendingToken(p) {
      var x = p.extraResult;
      return x && typeof x.id === "string" && Number.isFinite(x.ts) && (x.id === "extra-" + p.id + "-" + x.ts || x.id.startsWith("extra-" + p.id + "-" + x.ts + "-")) && typeof x.pain === "boolean" ? x : null;
    }
    function syncPending() {
      if (typeof ports.gtPainIntent !== "undefined" && ports.gtPainIntent) return;
      try {
        var id2 = ports.pendingUnloggedTimerId();
        if (id2) {
          var t = ports.timers[id2];
          ports.t737Store.writePending(crExtraPendingPayload(id2, t));
        } else ports.t737Store.writePending(null);
      } catch (e) {
      }
    }
    function restorePending() {
      try {
        var raw = ports.t737Store.readPending();
        if (!raw) return;
        var p = JSON.parse(raw);
        if (p && Object.prototype.hasOwnProperty.call(p, "painStop")) {
          if (p.painStop && typeof p.painStop.id === "string" && ports.state.log.some((e) => e.type === "pain" && e.painStopId === p.painStop.id)) {
            try {
              ports.t737Store.writePending(null);
            } catch (e) {
              ports.t737Store.requireReload();
              ports.flashToast(
                "Pain stop saved",
                "Pending cleanup failed. Reopen the app before continuing."
              );
            }
          } else ports.gtPainIntent = p.painStop || { invalid: true };
          return;
        }
        if (!p || !p.id) {
          ports.t737Store.writePending(null);
          return;
        }
        var token = crExtraPendingToken(p);
        if (token && ports.state.log.some((e) => e.coachSessionId === token.id)) {
          try {
            ports.t737Store.writePending(null);
          } catch (e) {
            ports.t737Store.requireReload();
            ports.flashToast(
              "Result already saved",
              "Pending cleanup failed. Reopen the app before continuing."
            );
          }
          return;
        }
        if (p.dayKey !== ports.todayKey()) {
          ports.state.legacyPendingArchive = Array.isArray(ports.state.legacyPendingArchive) ? ports.state.legacyPendingArchive : [];
          if (!ports.state.legacyPendingArchive.some((x) => x.id === p.id && x.dayKey === p.dayKey)) {
            ports.state.legacyPendingArchive.push({
              ...p,
              reason: "Previous-day completed timer; assessment unavailable, not counted"
            });
            ports.crSafeSave();
          }
          ports.t737Store.writePending(null);
          return;
        }
        var t = ports.makeTimer(p.id, p.total, { noMetro: !!p.noMetro });
        t.total = p.total;
        t.left = 0;
        t.run = false;
        t.completed = true;
        t.bpmAtStop = p.bpm;
        t.elapsed = p.total;
        ports._restoredPending = p.id;
        if (token) {
          t.extraResult = token;
          if (token.pain && ports.state.coach) ports.crExtraPainMode();
        }
      } catch (e) {
      }
    }
    function crExtraSave(btn) {
      var isPair = btn.hasAttribute("data-psave"), parts = btn.getAttribute(isPair ? "data-psave" : "data-esave").split("|"), k = parts[0], p = isPair ? parts[1] : null, n = isPair ? null : Number(parts[1]), tid = isPair ? "sw-" + k + "-" + ports.slugOf(p) : "eng-" + k + "-" + n, tm = ports.timers[tid];
      if (!tm || !tm.completed) return;
      var form = btn.closest(isPair ? ".pairitem-body" : ".eng-body").querySelector("[data-cr-extra]"), d = ports.crReadForm(form), t = {
        id: "extra-" + tid,
        block: "maintenance",
        type: isPair ? "pair" : "engine",
        key: k,
        pair: p,
        engine: n,
        seconds: tm.total,
        bpm: tm.bpmAtStop || ports.metroBpm,
        level: isPair ? ports.pairLevel[k + "|" + p] || ports.state.pairs[k][p].lastLevel || 2 : void 0,
        purpose: "extra",
        title: isPair ? p : ports.ENGINES[n - 1].name
      };
      if (tm.extraResult?.pain) d.hand = "pain";
      var err = ports.crValidateResult(t, d);
      if (err) {
        ports.flashToast("Result incomplete", err);
        return;
      }
      var pain = d.hand === "pain", snap = ports.crCopy(ports.state), token = tm.extraResult;
      if (!token) {
        var ts = ports.now(), root = "extra-" + tid + "-" + ts, uuid = root, i = 0;
        while (ports.state.log.some((e) => e.coachSessionId === uuid)) uuid = root + "-" + ++i;
        token = { id: uuid, ts, pain };
      } else if (pain && !token.pain) token = Object.assign({}, token, { pain: true });
      tm.extraResult = token;
      ports.coachExtraDraft[tid] = d;
      try {
        var raw = ports.t737Store.readPending(), prior = raw === null ? null : JSON.parse(raw);
        if (raw !== null && (!prior || prior.id !== tid || prior.total !== tm.total || (prior.bpm || null) !== (tm.bpmAtStop || null) || !!prior.noMetro !== !!tm.noMetro || prior.extraResult && prior.extraResult.id !== token.id))
          throw Error("Pending assessment changed. Reopen before saving.");
        ports.t737Store.writePending(crExtraPendingPayload(tid, tm));
        var result2 = ports.crCommit(t, d, token.ts, token.id, { extra: true });
        if (pain && !result2?.duplicate) {
          ports.crExtraPainMode();
          ports.crRecord(
            {
              type: "pain",
              head: "Pain stop",
              meta: "Stopped physical practice; recovery mode",
              secs: 0,
              attemptedSecs: 0
            },
            token.ts
          );
        }
        ports.crSafeSave();
      } catch (e) {
        ports.state = snap;
        if (pain) {
          ports.crExtraPainMode();
          try {
            ports.crSetMetroLock();
            ports.wakeReleaseIfIdle();
            ports.crRenderAll();
          } catch {
          }
        }
        ports.flashToast(
          "Result not saved",
          pain ? "Stop physical practice. Keep this tab open and retry the pending assessment. A standard backup only preserves saved history." : "Keep this tab open and retry the pending assessment. A standard backup only preserves saved history."
        );
        return;
      }
      tm.completed = false;
      tm.left = tm.total;
      tm.elapsed = 0;
      if (!pain || isPair) tm.bpmAtStop = null;
      if (isPair) tm.lastTick = null;
      delete tm.extraResult;
      delete ports.coachExtraDraft[tid];
      try {
        ports.t737Store.writePending(null);
      } catch (e) {
        ports.t737Store.requireReload();
        ports.flashToast("Result saved", "Pending cleanup failed. Reopen the app before continuing.");
        return true;
      }
      try {
        if (pain) {
          ports.crSetMetroLock();
          ports.wakeReleaseIfIdle();
        }
        ports.crRenderAll();
        ports.flashToast(
          pain ? "Pain stop saved" : "Extra session saved",
          pain ? "Physical practice is locked for today." : "No additional CRS qualification credit."
        );
      } catch (e) {
        ports.t737Store.requireReload();
        ports.flashToast("Result saved", "Screen refresh failed. Reopen the app before continuing.");
      }
      return true;
    }
    function crExtraPainMode() {
      ports.state.coach.painDay = ports.crISO();
      ports.state.dayMode = { day: ports.todayKey(), mode: "rest" };
    }
    function u73SaveLegacyWarm(id2) {
      let tm = ports.timers[id2], m = /^wu(\d+)$/.exec(id2), hand = ports.document.querySelector(".u73-legacy-hand")?.value, v = ports.document.getElementById("u73LegacyCount")?.value, count = v === "" || v == null ? null : Number(v);
      if (!tm?.completed || !m && id2 !== "sq") return;
      if (!hand || count !== null && (!Number.isInteger(count) || count < 0 || count > 1e4)) {
        ports.document.getElementById("u73LegacyError").textContent = "Select hand condition and a valid count or leave the count blank.";
        return;
      }
      if (hand === "pain") return ports.crPain(true);
      let old = ports.crCopy(ports.state);
      try {
        let t = {
          id: "legacy-" + id2,
          block: "warmup",
          type: "warmup",
          drill: m ? +m[1] : "barre",
          seconds: tm.total,
          bpm: tm.bpmAtStop || void 0,
          title: ports.timerHumanName(id2),
          purpose: "extra",
          ungraded: id2 === "sq",
          v7Extra: true
        }, r = ports.crCommit(
          t,
          {
            count,
            lost: count === null,
            hand,
            cause: count ? "unknown" : "none",
            note: ports.document.getElementById("u73LegacyNote")?.value || ""
          },
          ports.now(),
          "u73-legacy-" + id2 + "-" + ports.now(),
          { extra: true }
        );
        if (!r.entry) throw Error("No record");
        r.entry.legacyRecovered = true;
        r.entry.qualified = false;
        ports.crSafeSave();
        tm.completed = false;
        tm.elapsed = 0;
        tm.left = tm.total;
        ports.coachLegacy.syncPending();
        ports.crRenderAll();
        ports.v61Show();
        ports.flashToast("Recovered result saved", "No additional progression credit.");
      } catch (e) {
        ports.state = old;
        ports.flashToast("Save failed", "Export your backup and retry.");
      }
    }
    return {
      crExtraPendingPayload,
      crExtraPendingToken,
      syncPending,
      restorePending,
      crExtraSave,
      crExtraPainMode,
      u73SaveLegacyWarm
    };
  }

  // src/practice/metronome.mjs
  function createMetronome(ports) {
    function sigConfig(sig) {
      if (sig === "3/4") return { beats: 3, accents: [0], strong: [0] };
      if (sig === "6/8") return { beats: 6, accents: [0, 3], strong: [0] };
      return { beats: 4, accents: [0], strong: [0] };
    }
    function ensureCtx() {
      if (!ports.metroCtx) {
        try {
          ports.metroCtx = new (ports.window.AudioContext || ports.window.webkitAudioContext)();
        } catch (e) {
          ports.metroCtx = null;
        }
      }
      if (ports.metroCtx && ports.metroCtx.state === "suspended") ports.metroCtx.resume();
    }
    function click(accent) {
      if (!ports.metroCtx) return;
      var o = ports.metroCtx.createOscillator(), g = ports.metroCtx.createGain();
      o.frequency.value = accent ? 1320 : 880;
      g.gain.value = 1e-4;
      o.connect(g);
      g.connect(ports.metroCtx.destination);
      var t = ports.metroCtx.currentTime;
      g.gain.exponentialRampToValueAtTime(accent ? 0.5 : 0.3, t + 1e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.06);
      o.start(t);
      o.stop(t + 0.07);
    }
    function renderBeatDots() {
      var c = ports.document.getElementById("beatDots");
      c.innerHTML = "";
      for (var i = 0; i < ports.beatsPerBar; i++) {
        var d = ports.document.createElement("span");
        d.className = "beat-dot";
        if (ports.metroAccents.indexOf(i) >= 0) d.className += " accent";
        c.appendChild(d);
      }
    }
    function setSig(sig) {
      var cfg = ports.sigConfig(sig);
      ports.metroSig = sig;
      ports.beatsPerBar = cfg.beats;
      ports.metroAccents = cfg.accents;
      ports.metroStrong = cfg.strong;
      var el = ports.document.getElementById("metroSig");
      if (el) el.textContent = sig;
      ports.beatIdx = 0;
      ports.renderBeatDots();
    }
    function tick() {
      var dots = ports.document.querySelectorAll(".beat-dot");
      for (var j = 0; j < dots.length; j++) {
        dots[j].classList.remove("lit", "strong");
      }
      var accent = ports.metroAccents.indexOf(ports.beatIdx) >= 0;
      var strong = ports.metroStrong.indexOf(ports.beatIdx) >= 0;
      if (dots[ports.beatIdx]) {
        dots[ports.beatIdx].classList.add("lit");
        if (strong) dots[ports.beatIdx].classList.add("strong");
      }
      ports.click(accent);
      ports.beatIdx = (ports.beatIdx + 1) % ports.beatsPerBar;
    }
    function setPlayOn(on) {
      var b = ports.document.getElementById("metroPlay");
      if (on) {
        b.classList.add("on");
        b.innerHTML = "&#10073;&#10073;";
      } else {
        b.classList.remove("on");
        b.innerHTML = "&#9654;";
      }
    }
    function startMetro() {
      ports.ensureCtx();
      ports.metroOn = true;
      ports.beatIdx = 0;
      ports.setPlayOn(true);
      if (ports.countInOn && ports.crActive?.()?.task?.correctionRecipe?.version !== 2) {
        ports.countingIn = true;
        var ci = 0;
        var fl = ports.document.getElementById("ciFlash");
        ports.countTimer = ports.setInterval(function() {
          ports.click(ci === 0);
          if (fl) fl.textContent = ci + 1;
          ci++;
          if (ci >= ports.beatsPerBar) {
            ports.clearInterval(ports.countTimer);
            ports.countTimer = null;
            ports.countingIn = false;
            if (fl) fl.textContent = "";
            ports.tick();
            ports.metroTimer = ports.setInterval(ports.tick, 6e4 / ports.metroBpm);
          }
        }, 6e4 / ports.metroBpm);
      } else {
        ports.tick();
        ports.metroTimer = ports.setInterval(ports.tick, 6e4 / ports.metroBpm);
      }
    }
    function stopMetro() {
      ports.metroOn = false;
      ports.countingIn = false;
      if (ports.metroTimer) {
        ports.clearInterval(ports.metroTimer);
        ports.metroTimer = null;
      }
      if (ports.countTimer) {
        ports.clearInterval(ports.countTimer);
        ports.countTimer = null;
      }
      ports.setPlayOn(false);
      var fl = ports.document.getElementById("ciFlash");
      if (fl) fl.textContent = "";
      var dots = ports.document.querySelectorAll(".beat-dot");
      for (var j = 0; j < dots.length; j++) {
        dots[j].classList.remove("lit", "strong");
      }
    }
    function setBpm(v, fromInput) {
      ports.metroBpm = Math.max(1, Math.min(250, Math.round(v) || 1));
      var inp = ports.document.getElementById("metroInput");
      if (inp && !fromInput) inp.value = ports.metroBpm;
      if (ports.metroOn && !ports.countingIn) {
        ports.clearInterval(ports.metroTimer);
        ports.metroTimer = ports.setInterval(ports.tick, 6e4 / ports.metroBpm);
      }
      if (typeof ports.refreshBandChips === "function") ports.refreshBandChips();
    }
    function lastBpmFor(matchType, matchHead) {
      for (var i = 0; i < ports.state.log.length; i++) {
        var e = ports.state.log[i];
        if (e.type === matchType && e.head === matchHead && e.bpmVal) return e.bpmVal;
      }
      return null;
    }
    function inputChange(input) {
      if (ports.bpmLocked()) {
        input.value = ports.metroBpm;
        ports.flashToast("Pause first", "Pause the timer to change the BPM.");
        return;
      }
      ports.bpmManual = true;
      ports.setBpm(+input.value, true);
      input.value = ports.metroBpm;
    }
    function inputBlur(input) {
      input.value = ports.metroBpm;
    }
    function togglePlay() {
      ports.metroOn ? ports.stopMetro() : ports.startMetro();
    }
    function toggleCountIn() {
      ports.countInOn = !ports.countInOn;
      var t = ports.document.getElementById("countinToggle"), b = ports.document.getElementById("ciBox");
      if (ports.countInOn) {
        t.classList.add("on");
        b.innerHTML = "&#10003;";
      } else {
        t.classList.remove("on");
        b.innerHTML = "";
      }
    }
    function holdRepeat(btn, delta) {
      var to, iv;
      function fire() {
        if (ports.bpmLocked()) {
          ports.flashToast("Pause first", "Pause the timer to change the BPM.");
          return;
        }
        ports.bpmManual = true;
        ports.setBpm(ports.metroBpm + delta);
      }
      function start(e) {
        e.preventDefault();
        fire();
        to = ports.setTimeout(function() {
          iv = ports.setInterval(fire, 70);
        }, 420);
      }
      function stop() {
        ports.clearTimeout(to);
        ports.clearInterval(iv);
      }
      btn.addEventListener("mousedown", start);
      btn.addEventListener("touchstart", start, { passive: false });
      ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(function(ev) {
        btn.addEventListener(ev, stop);
      });
    }
    function barStart(base) {
      ports.v7Bar = 0;
      ports.v7LastBeat = -1;
      return base();
    }
    function barTick(base) {
      if (ports.beatIdx === 0 && ports.v7LastBeat >= 0) ports.v7Bar++;
      ports.v7LastBeat = ports.beatIdx;
      base();
      let t = ports.crActive()?.task;
      if (t?.type === "rhythm-transition")
        updateRhythmCue(ports.document, t, ports.v7Bar, ports.v7LastBeat);
      if (t && ["pair", "engine", "corrective"].includes(t.type)) {
        let p = t.type === "engine" ? t.v7Progression : t.pair?.split("\u2192");
        if (!p) return;
        let i = t.type === "engine" ? ports.v7Bar % p.length : ports.v7LastBeat % p.length;
        let cur = ports.document.getElementById("v7Current"), next = ports.document.getElementById("v7Next");
        if (cur) cur.textContent = p[i];
        if (next) next.textContent = p[(i + 1) % p.length];
      }
    }
    return {
      sigConfig,
      ensureCtx,
      click,
      renderBeatDots,
      setSig,
      tick,
      setPlayOn,
      startMetro,
      stopMetro,
      setBpm,
      lastBpmFor,
      inputChange,
      inputBlur,
      togglePlay,
      toggleCountIn,
      holdRepeat,
      barStart,
      barTick
    };
  }

  // src/practice/timer-coordination.mjs
  function createTimerCoordination(ports) {
    function makeTimer(id2, total, opt) {
      if (!ports.timers[id2])
        ports.timers[id2] = {
          left: total,
          total,
          run: false,
          iv: null,
          sig: opt && opt.sig || "4/4",
          bpm: opt && opt.bpm || null,
          onDone: opt && opt.onDone || null,
          elapsed: 0,
          completed: false,
          noMetro: !!(opt && opt.noMetro)
        };
      else {
        if (opt && opt.sig) ports.timers[id2].sig = opt.sig;
        if (opt && opt.bpm != null) ports.timers[id2].bpm = opt.bpm;
        if (opt && opt.onDone) ports.timers[id2].onDone = opt.onDone;
        if (opt && opt.noMetro != null) ports.timers[id2].noMetro = opt.noMetro;
      }
      return ports.timers[id2];
    }
    function markReady(id2) {
      var sb = ports.document.querySelector('[data-savefor="' + id2 + '"]');
      if (sb) {
        sb.classList.add("ready");
        sb.disabled = false;
      }
    }
    function markNotReady(id2) {
      var t = ports.timers[id2];
      if (t) t.completed = false;
      var sb = ports.document.querySelector('[data-savefor="' + id2 + '"]');
      if (sb) {
        sb.classList.remove("ready");
        sb.disabled = true;
      }
      if (typeof ports.syncPending === "function") ports.syncPending();
    }
    function runningTimerId() {
      var f = null;
      Object.keys(ports.timers).forEach(function(k) {
        if (ports.timers[k] && ports.timers[k].run && !f) f = k;
      });
      return f;
    }
    function anyTimerRunning() {
      return ports.runningTimerId() !== null;
    }
    function bpmLocked() {
      var id2 = ports.runningTimerId();
      return !!(id2 && ports.timers[id2] && !ports.timers[id2].noMetro);
    }
    function setAdjDim(id2, on) {
      var els = ports.document.querySelectorAll('[data-tadj="' + id2 + '"]');
      for (var i = 0; i < els.length; i++) {
        els[i].classList.toggle("dim", !!on);
      }
    }
    function crSetMetroLock() {
      var a = ports.crActive(), lock = !!a;
      ["metroInput", "bpmDown", "bpmUp", "metroPlay"].forEach(function(id2) {
        var el = ports.document.getElementById(id2);
        if (el) el.disabled = lock;
      });
    }
    function tickTimer(id2) {
      var t = ports.timers[id2];
      if (!t) return;
      var now = ports.now(), gap = t.lastTick ? now - t.lastTick : 1e3;
      if (t.run && gap > ports.GAP_PAUSE_MS) {
        t.lastTick = now;
        ports.pauseTimer(
          id2,
          "The screen locked or the app was in the background, so the timer paused. Tap play to resume."
        );
        return;
      }
      var step = Math.max(1, Math.round(gap / 1e3));
      t.lastTick = now;
      t.left -= step;
      t.elapsed += step;
      var el = ports.document.getElementById("tv-" + id2);
      if (el) el.textContent = ports.fmt(t.left);
      if (t.left <= 0) {
        ports.clearInterval(t.iv);
        t.run = false;
        t.left = 0;
        t.completed = true;
        try {
          if (ports.navigator.vibrate) ports.navigator.vibrate([250, 120, 250]);
        } catch (e0) {
        }
        if (!t.noMetro) t.bpmAtStop = ports.metroBpm;
        ports.activeTimerId = ports.activeTimerId === id2 ? null : ports.activeTimerId;
        if (el) {
          el.classList.remove("running");
          el.classList.add("done");
          el.textContent = "done";
        }
        var btn = ports.document.querySelector('[data-tstart="' + id2 + '"]');
        if (btn) {
          btn.innerHTML = "&#9654;";
          btn.classList.remove("on");
        }
        if (!t.noMetro) ports.stopMetro();
        ports.markReady(id2);
        ports.syncPending();
        ports.setAdjDim(id2, false);
        ports.wakeReleaseIfIdle();
        if (typeof ports.refreshBandChips === "function") ports.refreshBandChips();
        if (typeof t.onDone === "function") t.onDone(t);
        if (ports.metroCtx) {
          ports.click(true);
          ports.setTimeout(function() {
            ports.click(true);
          }, 150);
          ports.setTimeout(function() {
            ports.click(true);
          }, 300);
        }
      }
    }
    function pendingUnloggedTimerId() {
      var found = null;
      Object.keys(ports.timers).forEach(function(k) {
        if (ports.timers[k] && ports.timers[k].completed && !ports.timers[k].run) {
          if (!found) found = k;
        }
      });
      return found;
    }
    function startTimerById(id2) {
      if (ports.gtPainIntent) {
        ports.gtPainNotice();
        return false;
      }
      var t = ports.timers[id2];
      if (!t) return;
      var el = ports.document.getElementById("tv-" + id2);
      var btn = ports.document.querySelector('[data-tstart="' + id2 + '"]');
      if (t.run) {
        ports.pauseTimer(id2);
        return;
      }
      var pending = ports.pendingUnloggedTimerId();
      if (pending) {
        ports.flashMustLogReminder(pending);
        return;
      }
      var lockWhy = ports.lockReasonFor(id2);
      if (lockWhy) {
        ports.flashLockToast(lockWhy);
        return;
      }
      var otherRun = ports.runningTimerId();
      if (otherRun && otherRun !== id2) {
        ports.flashToast(
          "One timer at a time",
          "Pause " + ports.timerHumanName(otherRun) + " first."
        );
        return;
      }
      if (t.left <= 0) {
        t.left = t.total;
      }
      t.completed = false;
      ports.markNotReady(id2);
      t.run = true;
      t.elapsed = t.elapsed || 0;
      if (btn) {
        btn.innerHTML = "&#10073;&#10073;";
        btn.classList.add("on");
      }
      if (el) {
        el.classList.add("running");
        el.classList.remove("done");
        el.textContent = ports.fmt(t.left);
      }
      if (!t.noMetro) {
        ports.activeTimerId = id2;
        if (t.sig) ports.setSig(t.sig);
        if (t.elapsed === 0) {
          var tgt = ports.timerTarget(id2);
          if (tgt) {
            if (ports.bpmManual) {
              ports.flashStartToast(ports.metroBpm, "your own BPM (the target was " + tgt.bpm + ")");
            } else {
              ports.setBpm(tgt.bpm);
              ports.flashStartToast(tgt.bpm, tgt.why);
            }
          }
          ports.bpmManual = false;
        }
        if (!ports.metroOn) ports.startMetro();
      }
      t.lastTick = ports.now();
      ports.setAdjDim(id2, true);
      ports.wakeAcquire();
      ports.updateWakeLine();
      t.iv = ports.setInterval(function() {
        ports.tickTimer(id2);
      }, 1e3);
    }
    function updateWakeLine() {
      var el = ports.document.getElementById("wakeLine");
      if (!el) return;
      if (!ports.anyTimerRunning()) {
        el.className = "wakeline";
        el.textContent = "";
        return;
      }
      if (ports.wakeState === "on") {
        el.className = "wakeline on";
        el.textContent = "Screen stays on while timing";
      } else if (ports.wakeState === "unsupported") {
        el.className = "wakeline warn";
        el.textContent = "This browser can't keep the screen on. Touch the screen now and then, or the timer pauses.";
      } else if (ports.wakeState === "denied" || ports.wakeState === "lost") {
        el.className = "wakeline warn";
        el.textContent = "The screen may turn off (battery saver?). If it does, the timer pauses.";
      } else {
        el.className = "wakeline";
        el.textContent = "Keeping the screen on...";
      }
    }
    function wakeAcquire() {
      if (ports.wakeSentinel) {
        ports.wakeState = "on";
        ports.updateWakeLine();
        return;
      }
      if (!(ports.navigator.wakeLock && ports.navigator.wakeLock.request)) {
        ports.wakeState = "unsupported";
        ports.updateWakeLine();
        return;
      }
      ports.wakeState = "pending";
      ports.updateWakeLine();
      ports.navigator.wakeLock.request("screen").then(function(s) {
        if (!ports.anyTimerRunning()) {
          try {
            s.release();
          } catch (e) {
          }
          ports.wakeState = "off";
          ports.updateWakeLine();
          return;
        }
        ports.wakeSentinel = s;
        ports.wakeState = "on";
        s.addEventListener("release", function() {
          ports.wakeSentinel = null;
          ports.wakeState = ports.anyTimerRunning() ? "lost" : "off";
          ports.updateWakeLine();
        });
        ports.updateWakeLine();
      }).catch(function() {
        ports.wakeState = "denied";
        ports.updateWakeLine();
      });
    }
    function wakeReleaseIfIdle() {
      if (ports.anyTimerRunning()) return;
      if (ports.wakeSentinel) {
        var s = ports.wakeSentinel;
        ports.wakeSentinel = null;
        try {
          s.release();
        } catch (e) {
        }
      }
      ports.wakeState = "off";
      ports.updateWakeLine();
    }
    function pauseTimer(id2, why) {
      var t = ports.timers[id2];
      if (!t || !t.run) return false;
      ports.clearInterval(t.iv);
      t.run = false;
      if (ports.activeTimerId === id2) ports.activeTimerId = null;
      if (!t.noMetro) t.bpmAtStop = ports.metroBpm;
      var btn = ports.document.querySelector('[data-tstart="' + id2 + '"]'), el = ports.document.getElementById("tv-" + id2);
      if (btn) {
        btn.innerHTML = "&#9654;";
        btn.classList.remove("on");
      }
      if (el) el.classList.remove("running");
      if (!t.noMetro) ports.stopMetro();
      if (!t.completed) ports.markNotReady(id2);
      ports.setAdjDim(id2, false);
      ports.wakeReleaseIfIdle();
      if (why) ports.flashToast("Timer paused", why);
      return true;
    }
    function timerTarget(id2) {
      if (id2.indexOf("sw-") === 0) {
        var rest = id2.slice(3), dash = rest.indexOf("-"), kid = rest.slice(0, dash), sl = rest.slice(dash + 1);
        if (!ports.state.pairs[kid]) return null;
        var pn = Object.keys(ports.state.pairs[kid]).find(function(x) {
          return ports.slugOf(x) === sl;
        });
        if (!pn) return null;
        var ovp = ports.planBpmOverride(kid + "|" + pn);
        if (ovp != null) return { bpm: ovp, why: "weekly plan: start here this week" };
        var pd = ports.state.pairs[kid][pn], last = ports.lastEntryFor("pair", "Key of " + kid + " \xB7 " + pn);
        return {
          bpm: ports.targetBpm(pd.curBpm, pd.curStreak, last),
          why: ports.targetWhy(pd.curBpm, pd.curStreak, last)
        };
      }
      if (id2.indexOf("eng-") === 0) {
        var er = id2.slice(4).split("-"), ek = er[0], en = +er[1];
        if (!ports.state.engines[ek] || !ports.state.engines[ek][en]) return null;
        var ove = ports.planBpmOverride(ek + "|" + en);
        if (ove != null) return { bpm: ove, why: "weekly plan: start here this week" };
        var ed = ports.state.engines[ek][en], le = ports.lastEngEntry(ek, en);
        return {
          bpm: ports.targetBpm(ed.curBpm, ed.curStreak, le),
          why: ports.targetWhy(ed.curBpm, ed.curStreak, le)
        };
      }
      if (id2.indexOf("wu") === 0) {
        var wi = parseInt(id2.slice(2), 10);
        if (!ports.WARMUPS[wi]) return null;
        var lb = ports.lastBpmFor("warmup", ports.WARMUPS[wi].name);
        return lb ? { bpm: lb, why: "your last logged BPM for this drill" } : null;
      }
      return null;
    }
    function handleTimerClick(e) {
      var s = e.target.closest("[data-tstart]");
      if (s) {
        ports.startTimerById(s.getAttribute("data-tstart"));
        return;
      }
      var a = e.target.closest("[data-tadj]");
      if (a) {
        var aid = a.getAttribute("data-tadj"), d = +a.getAttribute("data-d"), at = ports.timers[aid];
        if (!at) return;
        if (at.run) {
          ports.flashToast("Pause first", "Pause the timer, then add or remove time.");
          return;
        }
        var _p1 = ports.pendingUnloggedTimerId();
        if (_p1) {
          ports.flashMustLogReminder(_p1);
          return;
        }
        if (at.elapsed > 0 && at.left > 0 && !at.completed) {
          var nl = Math.max(1, at.left + d), applied = nl - at.left;
          at.left = nl;
          at.total = Math.max(30, at.total + applied);
        } else {
          at.total = Math.max(30, at.total + d);
          at.left = at.total;
          at.elapsed = 0;
        }
        at.completed = false;
        ports.markNotReady(aid);
        var ael = ports.document.getElementById("tv-" + aid);
        if (ael) {
          ael.textContent = ports.fmt(at.left);
          ael.classList.remove("done");
        }
        return;
      }
      var r = e.target.closest("[data-treset]");
      if (r) {
        var rid = r.getAttribute("data-treset"), rt = ports.timers[rid];
        var _p2 = ports.pendingUnloggedTimerId();
        if (_p2) {
          ports.flashMustLogReminder(_p2);
          return;
        }
        ports.clearInterval(rt.iv);
        rt.run = false;
        rt.left = rt.total;
        rt.elapsed = 0;
        rt.completed = false;
        if (rid.startsWith("sw-")) {
          rt.bpmAtStop = null;
          rt.lastTick = null;
        }
        var rel = ports.document.getElementById("tv-" + rid);
        if (rel) {
          rel.textContent = ports.fmt(rt.total);
          rel.classList.remove("running", "done");
        }
        var rb = ports.document.querySelector('[data-tstart="' + rid + '"]');
        if (rb) {
          rb.innerHTML = "&#9654;";
          rb.classList.remove("on");
        }
        ports.stopMetro();
        ports.markNotReady(rid);
        ports.setAdjDim(rid, false);
        ports.wakeReleaseIfIdle();
        return;
      }
    }
    function visibilityChange() {
      if (ports.document.hidden) {
        var id2 = ports.runningTimerId();
        if (id2) {
          ports.pauseTimer(id2);
          ports._autoPausedMsg = true;
        }
      } else if (ports._autoPausedMsg) {
        ports._autoPausedMsg = false;
        ports.flashToast(
          "Timer paused",
          "You left the app or the screen locked. Tap play to resume."
        );
      }
    }
    function coachTimerTarget(base, id2) {
      if (ports.crEnabled() && id2.startsWith("sw-")) {
        var p = ports.parseTid(id2);
        if (p && p.pn)
          return {
            bpm: ports.crPair(p.k, p.pn).working,
            why: "CRS working tempo \u2014 optional practice"
          };
      }
      return base(id2);
    }
    function coachStart(base, id2) {
      if (ports.crEnabled()) {
        var why = ports.lockReasonFor(id2);
        if (why && !(ports.timers[id2] && ports.timers[id2].run)) {
          ports.flashLockToast(why);
          return;
        }
        if (ports.crActive()) {
          ports.flashToast("Guided session pending", "Use the Today screen.");
          return;
        }
        var p = ports.parseTid(id2);
        if (p && p.pn && !(ports.timers[id2] && ports.timers[id2].run)) {
          ports.crPair(p.k, p.pn).lastTargetedAt = ports.now();
          ports.save();
        }
      }
      return base(id2);
    }
    function coachPause(base, id2, why) {
      if (id2 === "coach") return ports.crPause(why);
      var res = base(id2, why);
      if (res && ports.crEnabled()) {
        var p = ports.parseTid(id2);
        if (p && p.pn) {
          ports.crPair(p.k, p.pn).lastTargetedAt = ports.now();
          ports.save();
        }
      }
      return res;
    }
    function coachBpmLocked(base) {
      return !!ports.crActive() || !!ports.pendingUnloggedTimerId() || base();
    }
    function techPause(base, why) {
      var a = ports.crActive();
      if (a && a.status === "running" && a.task.techId != null && a.task.type === "warmup") {
        a.task.interrupted = true;
        ports.v61Tech(a.task.techId, a.task.techBpm).lastAt = ports.now();
      }
      return base(why);
    }
    function techRestore(base) {
      var a = ports.crActive();
      if (a && a.status === "running" && a.task.techId != null && a.task.type === "warmup") {
        a.task.interrupted = true;
        ports.v61Tech(a.task.techId, a.task.techBpm).lastAt = ports.now();
      }
      base();
    }
    function techLegacyStart(base, id2) {
      var m = /^wu([0-9]+)$/.exec(id2), k = m ? m[1] : id2 === "sq" ? "barre" : null;
      if (k !== null && ports.crEnabled()) {
        var w = ports.v61Tech(k, 60);
        if (w.days.length >= (k === "8" ? 2 : 3) || w.status === "maintenance") {
          ports.flashLockToast(
            "Retention pending or maintenance scheduled. Use the assigned guided test."
          );
          return;
        }
        if (!ports.lockReasonFor(id2)) {
          w.lastAt = ports.now();
          ports.save();
        }
      }
      return base(id2);
    }
    function techLegacyPause(base, id2, why) {
      var r = base(id2, why), m = /^wu([0-9]+)$/.exec(id2), k = m ? m[1] : id2 === "sq" ? "barre" : null;
      if (r && k !== null && ports.crEnabled()) {
        ports.v61Tech(k, 60).lastAt = ports.now();
        ports.save();
      }
      return r;
    }
    function fullFBegin(base) {
      let a = ports.crActive();
      if (!a || a.status === "paused") {
        ports.v7StageSeen = -1;
        ports.v7SessionSeen = null;
      }
      base();
      a = ports.crActive();
      if (a?.task.v7Kind === "fullF" && a.status === "countin" && a.task.fPriorAt == null)
        a.task.fPriorAt = ports.v7F().lastAt;
      ports.save();
    }
    let correctionPulseKey = null;
    function syncCorrectionPulse(a) {
      if (a?.task?.correctionRecipe?.version !== 2 || a.status !== "running") {
        correctionPulseKey = null;
        return;
      }
      const stage = timedStage(a.task, a.remainingMs);
      const key = a.id + ":" + stage?.i;
      if (correctionPulseKey === key) return;
      correctionPulseKey = key;
      ports.stopMetro();
      const pulse = stage?.s?.pulse;
      if (pulse && Number.isInteger(pulse.bpm) && pulse.bpm >= 20 && pulse.bpm <= 250 && ["4/4", "3/4", "6/8"].includes(pulse.meter)) {
        ports.setSig(pulse.meter);
        ports.setBpm(pulse.bpm);
        ports.startMetro();
      }
    }
    function fullFTick(base) {
      let a = ports.crActive(), before = a?.status;
      base();
      a = ports.crActive();
      syncCorrectionPulse(a);
      if (a?.task.v7Kind === "fullF" && before === "countin" && a.status === "running") {
        ports.v7F().lastAt = ports.now();
        ports.save();
      }
      if (a?.task.correctionRecipe && (before === "countin" && a.status === "running" || before === "running" && a.status === "finished")) {
        noteCorrectionRehearsal(ports.state.coach, a.task, ports.now());
        ports.save();
      }
    }
    function fullFPause(base, why) {
      correctionPulseKey = null;
      ports.v7MediaPause();
      let a = ports.crActive();
      if (a?.status === "running" && a.task.v7Kind) {
        a.task.interrupted = true;
        if (a.task.v7Kind === "fullF") ports.v7F().lastAt = ports.now();
        if (a.task.correctionRecipe) noteCorrectionRehearsal(ports.state.coach, a.task, ports.now());
      }
      return base(why);
    }
    function fullFRestore(base) {
      correctionPulseKey = null;
      let a = ports.crActive();
      if (a?.status === "running" && a.task.v7Kind) {
        a.task.interrupted = true;
        if (a.task.v7Kind === "fullF") ports.v7F().lastAt = ports.now();
        if (a.task.correctionRecipe) noteCorrectionRehearsal(ports.state.coach, a.task, ports.now());
      }
      base();
    }
    function extraBegin(base) {
      let t = ports.crActive()?.task || ports.crCurrent();
      let mark = ports.u73AssistReady === ports.u73Key(t);
      let r = base();
      if (mark && ports.crActive()) {
        ports.crActive().task.u73Assisted = true;
        ports.crPersist();
      }
      return r;
    }
    function extraTick(base) {
      let a = ports.crActive(), before = a?.status;
      base();
      a = ports.crActive();
      if (before === "countin" && a?.status === "running" && a.task.v7Extra) {
        let t = a.task;
        if (t.type === "sprint") ports.crPair(t.key, t.pair).lastTargetedAt = ports.now();
        if (t.techId != null && t.type === "warmup")
          ports.v61Tech(t.techId, t.techBpm).lastAt = ports.now();
        if (t.v7Kind === "fullF") ports.v7F().lastAt = ports.now();
        ports.crPersist();
      }
    }
    function interruptedPause(base, why) {
      let a = ports.crActive();
      if (a?.status === "running" && !a.task.ungraded) a.task.interrupted = true;
      let r = base(why);
      ports.p72Pause();
      ports.stopMetro();
      return r;
    }
    function interruptedRestore(base) {
      let a = ports.crActive();
      if (a?.status === "running" && !a.task.ungraded) a.task.interrupted = true;
      base();
    }
    function phasePause(base, why) {
      let a = ports.crActive();
      if (a && ["running", "countin"].includes(a.status)) {
        a.ui737 = a.ui737 || { preparationMs: 0, assessmentMs: 0, pausedMs: 0, interruptions: 0 };
        a.ui737.interruptions++;
      }
      return base(why);
    }
    return {
      makeTimer,
      markReady,
      markNotReady,
      runningTimerId,
      anyTimerRunning,
      bpmLocked,
      setAdjDim,
      crSetMetroLock,
      tickTimer,
      pendingUnloggedTimerId,
      startTimerById,
      updateWakeLine,
      wakeAcquire,
      wakeReleaseIfIdle,
      pauseTimer,
      timerTarget,
      handleTimerClick,
      visibilityChange,
      coachTimerTarget,
      coachStart,
      coachPause,
      coachBpmLocked,
      techPause,
      techRestore,
      techLegacyStart,
      techLegacyPause,
      fullFBegin,
      fullFTick,
      fullFPause,
      fullFRestore,
      extraBegin,
      extraTick,
      interruptedPause,
      interruptedRestore,
      phasePause
    };
  }

  // src/media/lesson-calibration.mjs
  var SOUND_REVISION = 1;
  var DEFAULT_LESSON_VOLUME = 60;
  var savedVolumes = /* @__PURE__ */ new WeakMap();
  function boundedVolume(value) {
    return Number.isFinite(value) ? Math.min(100, Math.max(20, Math.round(value))) : DEFAULT_LESSON_VOLUME;
  }
  function applyLessonVolume(media, value) {
    if (!media || typeof media.volume !== "number") return false;
    if (!savedVolumes.has(media)) savedVolumes.set(media, media.volume);
    try {
      const gain = boundedVolume(value) / 100;
      media.volume = gain;
      return Math.abs(media.volume - gain) < 1e-3;
    } catch {
      return false;
    }
  }
  function releaseLessonVolume(media) {
    if (!media || !savedVolumes.has(media)) return;
    const prior = savedVolumes.get(media);
    savedVolumes.delete(media);
    try {
      media.volume = prior;
    } catch {
    }
  }
  function generated(t) {
    return !!t?.module735 && t.module735.track !== "song";
  }
  function createLessonCalibration(ports) {
    let volume = DEFAULT_LESSON_VOLUME;
    let preview = null;
    let watchdog = null;
    const currentTask = () => ports.crActive()?.task || ports.crCurrent();
    const host = () => ports.document?.defaultView;
    const view = () => ports.v61View ?? host()?.v61View;
    const running = () => typeof ports.runningTimerId === "function" ? ports.runningTimerId() : host()?.runningTimerId?.();
    const pending = () => typeof ports.pendingUnloggedTimerId === "function" ? ports.pendingUnloggedTimerId() : host()?.pendingUnloggedTimerId?.();
    const interval = (fn, ms2) => typeof ports.setInterval === "function" ? (0, ports.setInterval)(fn, ms2) : host().setInterval(fn, ms2);
    const clear = (id2) => typeof ports.clearInterval === "function" ? (0, ports.clearInterval)(id2) : host().clearInterval(id2);
    function available(t, a) {
      return generated(t) && !ports.document.hidden && (view() === void 0 || view() === "today") && (!!ports.v61Focus || !!a) && (!a || a.status === "paused" && (!a.l72 || a.l72.phase === "ready")) && !running() && !pending();
    }
    function canPreview(t, a) {
      return available(t, a) && (!a || !a.started && !a.l72?.actualMs && !a.l72?.mediaPos && !a.l72?.assessment);
    }
    function stopWatchdog() {
      if (watchdog !== null) clear(watchdog);
      watchdog = null;
      preview = null;
    }
    function stopPreview() {
      if (preview && ports.t737Demo === preview) ports.t737StopDemo();
      else stopWatchdog();
    }
    function markup(t, a) {
      if (!available(t, a)) return "";
      return '<div class="coach-notice"><b>Audio level \xB7 ' + volume + '%</b><p class="coach-small">Start with low device volume. Adjust to a comfortable level. Device volume still applies; this setting may not work on every browser.</p><div class="coach-actions"><button type="button" class="coach-secondary" data-t737-demo="calibration-lower"' + (volume <= 20 ? " disabled" : "") + '>\u2212 Volume</button><button type="button" class="coach-secondary" data-t737-demo="calibration-raise"' + (volume >= 100 ? " disabled" : "") + ">+ Volume</button></div>" + (canPreview(t, a) ? '<p class="coach-small">Optional 6-second note and rhythm preview. No practice time or score.</p><div class="coach-actions"><button type="button" class="coach-secondary" data-t737-demo="calibration-preview">Play audio preview</button><button type="button" class="coach-secondary" data-t737-demo="calibration-stop">Stop preview</button></div>' : "") + "</div>";
    }
    function action(kind, wave) {
      if (kind === "calibration-stop") {
        stopPreview();
        return;
      }
      const a = ports.crActive(), t = currentTask();
      if (!available(t, a)) return;
      if (kind === "calibration-lower" || kind === "calibration-raise") {
        volume = boundedVolume(volume + (kind === "calibration-raise" ? 20 : -20));
        const applied = applyLessonVolume(ports.p72V, volume);
        if (preview) applyLessonVolume(preview, volume);
        ports.crRenderToday();
        if (!applied)
          ports.flashToast(
            "Device volume",
            "Use your device volume controls if the lesson level does not change."
          );
        return;
      }
      if (kind !== "calibration-preview" || !canPreview(t, a)) return;
      ports.t737StopDemo();
      let url, media;
      try {
        url = ports.URL.createObjectURL(wave(t, true));
        media = new ports.Audio(url);
        ports.t737Demo = preview = media;
        applyLessonVolume(media, volume);
        const taskId = t.listening.id;
        const started = ports.Date.now();
        const finish = () => {
          if (preview === media && ports.t737Demo === media) stopPreview();
        };
        media.addEventListener?.("ended", finish, { once: true });
        media.addEventListener?.("error", finish, { once: true });
        watchdog = interval(() => {
          if (!canPreview(currentTask(), ports.crActive()) || currentTask()?.listening?.id !== taskId || ports.Date.now() - started >= 1e4)
            finish();
        }, 100);
        Promise.resolve(media.play()).catch(() => {
          if (preview !== media) return;
          finish();
          ports.flashToast("Preview unavailable", "Check your device audio and try again.");
        });
      } catch {
        if (media && preview === media) stopPreview();
        else if (url) ports.URL.revokeObjectURL(url);
        ports.flashToast("Preview unavailable", "Check your device audio and try again.");
      }
    }
    return { markup, action, stopWatchdog, stopPreview, level: () => volume };
  }

  // src/media/playback.mjs
  function createPlayback(ports) {
    function youtubeId(s) {
      try {
        let u = new ports.URL(s), h = u.hostname.toLowerCase(), v = "";
        if (u.protocol !== "https:") return "";
        if (h === "youtu.be") v = u.pathname.split("/")[1];
        else if ([
          "youtube.com",
          "www.youtube.com",
          "m.youtube.com",
          "music.youtube.com",
          "www.youtube-nocookie.com"
        ].includes(h))
          v = u.searchParams.get("v") || (/^\/(embed|shorts|live)\//.test(u.pathname) ? u.pathname.split("/")[2] : "");
        return /^[\w-]{11}$/.test(v || "") ? v : "";
      } catch (e) {
        return "";
      }
    }
    function pauseLocal() {
      let v = ports.document.getElementById("v7Media");
      if (v && !v.paused) v.pause();
    }
    function selectLocal(input) {
      let f = input.files?.[0], v = ports.document.getElementById("v7Media");
      if (!f) return;
      ports.pauseLocal();
      releaseLessonVolume(v);
      if (ports.localURL) ports.URL.revokeObjectURL(ports.localURL);
      ports.localURL = ports.URL.createObjectURL(f);
      v.src = ports.localURL;
      v.hidden = false;
      v.style.display = "block";
    }
    function pause() {
      try {
        ports.player.yt?.pauseVideo();
      } catch (e) {
      }
      ports.pauseSongMedia();
    }
    function destroy() {
      ports.player.generation++;
      try {
        ports.player.yt?.destroy();
      } catch (e) {
      }
      ports.player.yt = null;
      ports.player.ready = false;
      ports.player.videoId = "";
      ports.element("p72YTBox").replaceChildren();
    }
    function reset(key) {
      if (ports.player.key === key) return;
      releaseLessonVolume(ports.media);
      ports.pause();
      ports.destroy();
      if (ports.localURL) ports.URL.revokeObjectURL(ports.localURL);
      ports.localURL = null;
      ports.media.removeAttribute("src");
      ports.media.load();
      ports.file.value = "";
      ports.player.key = key;
      ports.player.source = "youtube";
      ports.player.hash = "";
      ports.player.error = "";
      ports.player.matched = false;
      ports.element("p72Confirm").checked = false;
      ports.element("p72Url").value = "";
    }
    function setSource(s) {
      if (ports.isRunning()) return;
      if (s !== ports.player.source) {
        releaseLessonVolume(ports.media);
        ports.pause();
        ports.player.source = s;
        ports.player.error = "";
        ports.player.matched = false;
        ports.element("p72Confirm").checked = false;
      }
      ports.render();
    }
    function loadYouTube(id2) {
      if (!id2) {
        ports.player.error = "Enter a valid YouTube video link.";
        ports.status();
        return;
      }
      ports.destroy();
      ports.player.matched = false;
      ports.player.source = "youtube";
      ports.player.videoId = id2;
      ports.player.error = "Loading YouTube\u2026";
      ports.status();
      let g = ports.player.generation;
      function create() {
        if (g !== ports.player.generation) return;
        let box = ports.element("p72YTBox"), host = ports.document.createElement("div");
        box.replaceChildren(host);
        box.hidden = false;
        try {
          ports.player.yt = new ports.YT.Player(host, {
            width: "100%",
            height: "210",
            videoId: id2,
            playerVars: { playsinline: 1, origin: ports.location.origin, autoplay: 0 },
            events: {
              onReady: (e) => {
                if (g !== ports.player.generation) return;
                ports.player.yt = e.target;
                ports.player.ready = true;
                ports.player.error = "";
                ports.rememberSource(id2);
                ports.status();
                ports.render();
              },
              onError: (e) => {
                if (g !== ports.player.generation) return;
                ports.player.ready = false;
                ports.player.error = "YouTube unavailable (" + e.data + "). Try another embeddable link or local file.";
                ports.fail();
              },
              // Deliberately preserve the original unguarded callback.
              onAutoplayBlocked: () => {
                ports.player.error = "Press Play in the YouTube player, then Start stage.";
                ports.fail();
              },
              onStateChange: (e) => {
                if (g !== ports.player.generation) return;
                ports.onStateChange(e);
              }
            }
          });
        } catch (e) {
          ports.player.error = "YouTube player could not initialize.";
          ports.status();
        }
      }
      if (ports.window.YT?.Player) create();
      else {
        let previous = ports.window.onYouTubeIframeAPIReady;
        ports.window.onYouTubeIframeAPIReady = () => {
          try {
            previous?.();
          } finally {
            create();
          }
        };
        let sc = ports.element("p72YTScript");
        if (!sc) {
          sc = ports.document.createElement("script");
          sc.id = "p72YTScript";
          sc.src = "https://www.youtube.com/iframe_api";
          sc.onerror = () => {
            sc.remove();
            ports.player.error = "YouTube network unavailable. Use a local file.";
            ports.status();
          };
          ports.document.head.append(sc);
        }
        ports.setTimeout(() => {
          if (g === ports.player.generation && !ports.player.ready) {
            ports.player.error = "Player not ready. Retry or use a local file.";
            ports.status();
          }
        }, 15e3);
      }
    }
    function status2() {
      ports.element("p72Status").textContent = ports.player.error || (ports.player.source === "youtube" ? ports.player.ready ? "YouTube ready." : "Load the exact recording." : ports.localURL ? "Local recording selected." : "Choose a local recording.");
    }
    function position() {
      try {
        return ports.player.source === "youtube" ? Number(ports.player.yt?.getCurrentTime()) || 0 : ports.media.currentTime || 0;
      } catch (e) {
        return 0;
      }
    }
    function state() {
      if (ports.player.source === "youtube") {
        if (!ports.player.ready) return "waiting";
        try {
          let current = ports.player.yt.getVideoData?.()?.video_id;
          if (current && current !== ports.player.videoId) return "changed";
          let n = ports.player.yt.getPlayerState();
          return n === 1 ? "playing" : n === 0 ? "ended" : n === 2 ? "paused" : "waiting";
        } catch (e) {
          return "waiting";
        }
      }
      return ports.media.ended ? "ended" : ports.media.seeking || ports.media.readyState < 3 ? "waiting" : ports.media.paused ? "paused" : "playing";
    }
    function identity() {
      return ports.player.source === "youtube" ? { kind: "youtube", videoId: ports.player.videoId } : {
        kind: "local",
        sha256: ports.player.hash || "",
        name: ports.file.files?.[0]?.name || "",
        size: ports.file.files?.[0]?.size || 0
      };
    }
    function identityEqual(a, b) {
      return !!a && !!b && a.kind === b.kind && (a.kind === "youtube" ? a.videoId === b.videoId : a.sha256 && b.sha256 ? a.sha256 === b.sha256 : a.name === b.name && a.size === b.size);
    }
    function ready() {
      return ports.player.source === "youtube" ? ports.player.ready : !!ports.localURL && ports.media.readyState >= 1;
    }
    async function play(pos) {
      if (ports.player.source === "youtube") {
        ports.player.yt.seekTo(pos, true);
        ports.player.yt.playVideo();
        return Promise.resolve();
      }
      ports.media.currentTime = Math.min(pos, Math.max(0, ports.media.duration - 0.05));
      return Promise.resolve(ports.media.play());
    }
    async function identifyLocal() {
      let f = ports.file.files?.[0];
      if (!f) return;
      ports.player.source = "local";
      ports.player.hash = "";
      let key = ports.player.key;
      try {
        if (f.size <= 100 * 1024 * 1024 && ports.crypto.subtle) {
          let hash2 = await ports.crypto.subtle.digest("SHA-256", await f.arrayBuffer());
          if (key === ports.player.key && ports.file.files?.[0] === f)
            ports.player.hash = Array.from(
              new Uint8Array(hash2),
              (v) => v.toString(16).padStart(2, "0")
            ).join("");
        }
      } catch (e) {
      }
      ports.status();
    }
    return {
      youtubeId,
      pauseLocal,
      selectLocal,
      pause,
      destroy,
      reset,
      setSource,
      loadYouTube,
      status: status2,
      position,
      state,
      identity,
      identityEqual,
      ready,
      play,
      identifyLocal
    };
  }

  // src/media/song-guidance.mjs
  function createSongGuidance(ports) {
    return {
      stageMode(t, i) {
        if (t.songCorrection) return "correct";
        return t.seconds === 720 ? ports.S71_MODES[t.libraryIndex]?.[i] || "correct" : "rhythm";
      },
      usesMedia(m) {
        return ["record", "ear", "listen"].includes(m);
      },
      pattern(x, k) {
        let p = x.suggested_rhythms || x.practice_patterns || {};
        return p[k] || p[{ A: "gentle", B: "groove", C: "fill" }[k]];
      },
      chordLoop(t, i, issue) {
        let n = t.libraryIndex, m = (0, ports.s71Mode)(t, i);
        if (n === 1 && i === 0) return ["D", "Em", "D", "C"];
        if (n === 2 && m === "correct") return ["D", "Em", "C", "D", "G"];
        if (n === 5 && m === "correct") return ["A", "D", "G", "D", "G", "A"];
        if (n === 3 && m === "correct") return ["E", "A", "D", "A"];
        if (n === 4 && m === "correct") return ["D", "Em", "C", "G"];
        if (n === 0 && m === "correct") return ["C", "G", "D", "Em"];
        return ports.S71_LOOPS[n];
      },
      schedule(t, i) {
        let x = ports.V7_SONGS[t.libraryIndex], n = t.libraryIndex, loop = (0, ports.s71Loop)(t, i), allowed = n === 5 ? ["A", "B"] : ["A", "B", "C"], beats = n === 2 ? 2 : 4, block = ports.Math.max(1, ports.Math.ceil(loop.length * beats / 4)) * 4;
        let due = Object.entries((0, ports.crEnsure)().pairs).filter(([_, c]) => c.retentionDue).map(([k]) => k.split("|")[1].split("\u2192"));
        if (due.some(
          (p) => loop.some(
            (c, j) => p.includes(c) && p.includes(loop[(j + 1) % loop.length]) && c !== loop[(j + 1) % loop.length]
          )
        )) {
          loop = [loop[0]];
          block = 4;
        }
        let a = ["A", "B"];
        if (allowed.includes("C")) a.push("C");
        let last = a[a.length - 1], len = ports.Math.ceil(t.v7Stages[i].seconds * x.tempo_bpm / 60 / block) + 2;
        while (a.length < len) {
          let options = allowed.filter((k) => k !== last);
          last = options[ports.Math.floor(ports.Math.random() * options.length)];
          a.push(last);
        }
        let holds = n === 1 && i === 0 && loop.length === 4 ? [4, 2, 2, 4] : loop.map(() => beats);
        return {
          keys: a,
          beatsPerChord: beats,
          holds,
          blockBeats: holds.reduce((v, b) => v + b, 0) % 4 === 0 ? holds.reduce((v, b) => v + b, 0) : block,
          loop,
          bpm: x.tempo_bpm
        };
      },
      section(x, sec2) {
        let i = x.sections.findIndex((z) => sec2 >= z.start && sec2 < z.end);
        if (i < 0) i = sec2 < x.sections[0].start ? 0 : x.sections.length - 1;
        return { i, s: x.sections[i] };
      },
      cue(t, pos) {
        let x = ports.V7_SONGS[t.libraryIndex], { i, s } = (0, ports.s71Section)(x, pos), n = t.libraryIndex, level = s.intensity || 1, k = "A", rest = false;
        if (n === 1) {
          level = [1, 1, 2, 3, 2, 3, 3, 3, 4, 4, 1, 3, 4, 5][i] || 2;
          if (pos >= 500 && pos < 519) rest = true;
        }
        if (!s.intensity && n !== 1) level = 2;
        k = level <= 1 ? "A" : level >= 4 ? "C" : "B";
        if (s.pattern) {
          k = s.pattern === "A" ? "A" : s.pattern === "B" ? "B" : s.pattern === "C" ? "C" : s.pattern === "A/B" ? "A" : s.pattern.includes("C") ? "B" : k;
        }
        if (n === 5 && k === "C") k = "B";
        if (n === 0 && i === 5) {
          k = "B";
          level = 4;
        }
        if (n === 0 && i === 7) {
          level = pos < 304 ? 2 : pos < 320 ? 3 : 5;
          k = level === 5 ? "C" : "B";
        }
        if (n === 1 && i === 8) {
          level = pos < 230 ? 2 : pos < 260 ? 3 : 4;
          k = level >= 4 ? "C" : "B";
        }
        if (n === 1 && i === 11) {
          level = pos < 382 ? 1 : pos < 404 ? 2 : 4;
          k = level === 1 ? "A" : level >= 4 ? "C" : "B";
        }
        if (n === 4 && i === 7) {
          level = pos < 160 ? 2 : 3;
          k = pos < 160 ? "A" : "B";
        }
        if (n === 3 && /bridge/i.test(s.name)) rest = true;
        if (n === 3 && i === 6 && pos > x.source_duration_seconds - 8) {
          k = "A";
          level = 2;
        }
        let phrase = "";
        if (n === 0) phrase = "C \xB7 G \xB7 D \xB7 Em";
        if (n === 1) phrase = (0, ports.v7SectionPhrase)(x, s);
        if (n === 2)
          phrase = /ending/i.test(s.name) ? "D \xB7 G" : /chorus/i.test(s.name) ? "G \xB7 C \xB7 D \xB7 C / D \xB7 Em \xB7 C \xB7 D \xB7 G" : "G \xB7 C \xB7 D \xB7 C";
        if (n === 3)
          phrase = rest ? "Listen \xB7 count \xB7 rejoin on familiar chords" : i === 6 ? "A \xB7 E \xB7 D \xB7 A / D \xB7 A \xB7 D \xB7 E" : "G \xB7 D \xB7 C \xB7 G / C \xB7 G \xB7 C \xB7 D";
        if (n === 4)
          phrase = "C \xB7 G \xB7 D \xB7 Em" + (/chorus|outro/i.test(s.name) ? " \xB7 rest on unfamiliar shapes; N.C. = stop" : "");
        if (n === 5) phrase = "D \xB7 G \xB7 A \xB7 follow vocal phrases";
        return {
          i,
          s,
          level,
          k,
          rest,
          phrase,
          alt: rest ? null : k === "A" ? level >= 2 ? "B" : null : k === "C" ? "B" : n !== 5 && level >= 4 ? "C" : "A"
        };
      },
      nextCue(t, pos) {
        let x = ports.V7_SONGS[t.libraryIndex], extra = {
          0: [304, 320],
          1: [230, 260, 382, 404, 500, 519],
          3: [x.source_duration_seconds - 8],
          4: [160]
        }[t.libraryIndex] || [], times = [...new Set(x.sections.map((z) => z.start).concat(extra))].filter((v) => v > pos + 0.01 && v < x.source_duration_seconds).sort((a, b) => a - b);
        if (!times.length) return null;
        let at = times[0], c = (0, ports.s71Cue)(t, at + 0.02);
        return { at, c };
      },
      shortTask(t, i) {
        let n = t.libraryIndex, m = (0, ports.s71Mode)(t, i);
        if (m === "rhythm")
          return "Practise on one familiar chord or muted strings. Learn the rhythm first; select the fuller pattern only when comfortable.";
        if (m === "record")
          return "Follow the recording; automatic cues require a matching arrangement. Otherwise use the manual reference or play independently.";
        if (m === "ear") return "Listen and choose your own accompaniment. No rhythm prompts.";
        if (m === "earDrill")
          return "Play the familiar loop independently. Choose your own rhythm and dynamics.";
        if (m === "listen")
          return "Listen through the bridges, count the pulse and anticipate the familiar return. No guitar.";
        if (m === "reflect") return "Rest your hand and recall the musical stops and re-entry.";
        return n === 4 ? "Practise D \u2192 Em and a deliberate silent beat before re-entry. No unfamiliar chords." : "Repeat the indicated phrase slowly and keep the pulse.";
      },
      correction(t, u) {
        let r = u.reviews.slice().reverse().find((z) => z.rating !== "comfortable" && z.issues?.length), issue = r?.issues[0];
        if (issue === "Pattern changes") return "Repeat gentle \u2192 steady without losing the beat.";
        if (issue === "Steady pulse") return "Use simple downstrokes and keep a steady pulse.";
        if (issue === "Chord changes")
          return "Isolate the difficult change; release pressure and play slowly.";
        if (issue === "Dynamics")
          return "Repeat the same rhythm softly, then fuller without speeding up.";
        if (issue === "Entrances / stops")
          return "Practise a deliberate silence and re-entry on the beat.";
        if (issue === "Listening / independence")
          return "Listen for the next phrase and respond without guessing.";
        return (0, ports.s71ShortTask)(t, u.index);
      },
      initialIssue(u) {
        let scores = {};
        for (let r of u.reviews || [])
          if (r.rating !== "comfortable" && r.rating !== "untested")
            for (let i of r.issues || [])
              scores[i] = (scores[i] || 0) + (r.rating === "hard" ? 2 : 1);
        return Object.keys(scores).sort(
          (a, b) => scores[b] - scores[a] || ports.S71_ISSUES.indexOf(a) - ports.S71_ISSUES.indexOf(b)
        )[0];
      },
      issueCorrectionWrapper(p72CorrectionBase, t, u) {
        let issue = (0, ports.l72Issue)(u);
        if (!issue)
          return "Consolidate familiar rhythms: gentle, steady, then fuller where appropriate. Keep the beat.";
        return p72CorrectionBase(
          t,
          Object.assign({}, u, { reviews: [{ rating: "some", issues: [issue] }] })
        );
      },
      preparationScheduleWrapper(u731Schedule, t, i) {
        let q = u731Schedule(t, i);
        if ((0, ports.s71Mode)(t, i) === "rhythm") {
          q.loop = [q.loop[0]];
          q.holds = [4];
          q.blockBeats = 4;
          let n = ports.Math.ceil(t.v7Stages[i].seconds * q.bpm / 240) + 2;
          q.keys = Array.from({ length: n }, (_, j) => j < ports.Math.ceil(n / 3) ? "A" : "B");
        }
        return q;
      },
      guidanceMode(u) {
        return u.guidanceMode === "independent" ? "independent" : u.guidanceMode === "manual" ? "manual" : u.timingMatched && ["local", "youtube"].includes(u.mediaMode) ? "auto" : "manual";
      },
      correctionSchedule(t, q, issue) {
        const selection2 = issue && typeof issue === "object" ? issue : null;
        const selected = selection2?.selected || 0;
        const target2 = selection2?.targets?.[selected];
        if (target2) issue = target2.issue;
        let x = ports.V7_SONGS[t.libraryIndex], orig = q.loop.slice(), chord = orig[0], k = "A", loop = [chord], bpm = ports.Math.min(q.bpm, 50), holds = [4], note = "One chord; keep a steady pulse and use gentle strokes.", rehearsalIds = [], substitution;
        if (target2) loop = ["Muted strings"];
        if (issue === "Sixteenth-note rhythm" && t.libraryIndex !== 5 && (0, ports.s71Pattern)(x, "C")) {
          k = "C";
          bpm = ports.Math.min(q.bpm, 40);
          note = "Muted strings or one familiar chord. Count 1 e & a, keep your hand moving through silent subdivisions. Repeat one beat at a time, then the full bar.";
        } else if (issue === "Pattern changes") {
          note = "One chord or muted strings. Alternate gentle and steady every two bars; no chord changes.";
        } else if (issue === "Chord changes") {
          const eligible = target2?.pair ? eligibleSongPair(
            target2.pair,
            ports.S71_LOOPS[t.libraryIndex],
            ports.state,
            (0, ports.crISO)()
          ) : { reason: "Actual difficult pair not identified" };
          if (eligible.chords) {
            loop = eligible.chords;
            rehearsalIds = eligible.ids;
            holds = [4, 4];
            note = "Gentle downstrokes only. Isolate the reported change, release pressure, land accurately. Keep the pulse.";
          } else {
            loop = ["Muted strings"];
            substitution = eligible.reason;
            note = eligible.reason + ". Do not guess a chord pair. Count and practise the pulse, or identify the actual switch for the coach.";
          }
        } else if (issue === "Skipped strokes / silent beats") {
          loop = ["Muted strings"];
          note = "Count 1 & 2 & 3 & 4 &. Keep the down/up hand moving through each silent stroke and full silent beat. Alternate the displayed patterns every two bars.";
        } else if (issue === "Picking / string selection") {
          loop = ["Muted strings"];
          note = "Select two adjacent strings that you actually missed, then alternate pick slowly with small relaxed movements. No assumed chord change.";
        } else if (issue === "Unknown / mixed difficulty") {
          loop = ["Muted strings"];
          note = "Isolate one easy movement. Separate pulse, stroke direction, picking and chord formation; record the first observable difficulty rather than guessing.";
        } else if (issue === "Dynamics") {
          k = "B";
          note = "One chord. Keep the same rhythm; change volume gently every two bars.";
        } else if (issue === "Entrances / stops") {
          note = "Count the bar, enter on beat 1, then let the chord ring; listen for the musical entrance.";
        } else if (issue === "Listening / independence") {
          note = "One chord; listen to the pulse and count aloud; use gentle strokes.";
        } else if (!issue) {
          note = "Consolidate familiar gentle and steady patterns on one chord. Do not add the fuller pattern unless already comfortable.";
        }
        return {
          ...q,
          loop,
          holds,
          beatsPerChord: 4,
          blockBeats: 8,
          bpm: t.songCorrection && Number.isInteger(t.bpm) && t.bpm >= 30 && t.bpm <= 250 ? t.bpm : bpm,
          keys: [k],
          correction733: {
            issue: issue || "None reported",
            note,
            ...selection2 ? { targets: selection2.targets, selected, target: target2, baseBpm: selection2.baseBpm ?? q.bpm } : {},
            ...rehearsalIds.length ? { rehearsalIds } : {},
            ...substitution ? { substitution } : {}
          }
        };
      },
      priorSixteenth(t) {
        let id2 = ports.V7_SONGS[t.libraryIndex]?.id, e = ports.state.log.find((x) => x.libraryId === id2 && x.songReviewVersion === 1);
        return !!e?.stageReviews?.some(
          (r) => r.rating !== "untested" && (r.issues?.includes("Sixteenth-note rhythm") || /\b(?:issues?|difficulty)\s+with\s+(?:the\s+)?(?:16th|sixteenth)\b/i.test(r.note || ""))
        );
      },
      priorIssueScheduleWrapper(u733Schedule, t, i) {
        let q = u733Schedule(t, i);
        if ((0, ports.s71Mode)(t, i) === "rhythm" && t.libraryIndex !== 5 && (0, ports.u733PriorSixteenth)(t)) {
          q.bpm = ports.Math.min(q.bpm, 40);
          q.keys = q.keys.map(() => "C");
          q.u733Prep = "Prior review reported difficulty with the sixteenth-note rhythm. Learn C one beat at a time on one chord or muted strings. Switch to A or B if needed.";
          return q;
        }
        if ((0, ports.s71Mode)(t, i) !== "correct") return q;
        let a = (0, ports.crActive)(), reviews = a?.task === t ? a.s71?.reviews || [] : [];
        const focus = this.correctionFocus(t, reviews);
        return (0, ports.u733CorrectionSchedule)(t, q, focus || (0, ports.l72Issue)({ reviews }));
      },
      correctionFocus(t, reviews) {
        let targets;
        if (t.songCorrection) {
          const raw = t.songCorrection;
          const target2 = normalizeSongTarget(
            raw,
            ports.V7_SONGS[t.libraryIndex],
            ports.S71_LOOPS[t.libraryIndex]
          );
          if (!target2)
            targets = [{ issue: "Unknown / mixed difficulty", confidence: "coach-assigned" }];
          else
            targets = [
              {
                ...target2,
                ...target2.sectionIndex !== void 0 ? { sectionConfidence: "coach-selected" } : {},
                ...raw.pair && !target2.pair ? { pair: raw.pair } : {},
                ...raw.sectionIndex !== void 0 && target2.sectionIndex === void 0 ? { sectionUnavailable: true } : {},
                confidence: "coach-assigned"
              }
            ];
        } else if (reviews.some((r) => r.songTargetVersion === 1)) {
          targets = recommendations(reviews);
        } else {
          return null;
        }
        return targets.length ? { targets, selected: 0 } : null;
      },
      ensureCorrection(t, u) {
        if ((0, ports.s71Mode)(t, u.index) === "correct" && !u.schedule.correction733 && !u.stageStarted)
          u.schedule = (0, ports.u733CorrectionSchedule)(
            t,
            u.schedule,
            this.correctionFocus(t, u.reviews || []) || (0, ports.l72Issue)(u)
          );
        const c = u.schedule?.correction733;
        if (!u.stageStarted && c?.issue === "Chord changes" && u.schedule.loop.length > 1) {
          const eligible = c.target?.pair ? eligibleSongPair(
            c.target.pair,
            ports.S71_LOOPS[t.libraryIndex],
            ports.state,
            (0, ports.crISO)()
          ) : { reason: "Actual difficult pair not identified" };
          if (!eligible.chords)
            u.schedule = (0, ports.u733CorrectionSchedule)(
              t,
              u.schedule,
              c.targets ? { targets: c.targets, selected: c.selected, baseBpm: c.baseBpm } : c.issue
            );
        }
        return u.schedule;
      },
      targetedCorrectionWrapper(u733Correction, t, u) {
        let q = (0, ports.u733EnsureCorrection)(t, u);
        return q.correction733 ? q.correction733.note : u733Correction(t, u);
      },
      matchRecording(t, ident, dur) {
        let map = ports.V7_SONGS[t.libraryIndex]?.recording_sync;
        if (!map || !ident || !Number.isFinite(dur) || dur <= 0) return false;
        if (ident.kind === "youtube") {
          let y = map.youtube;
          return !!y && ident.videoId === y.id && ports.Math.abs(dur - y.duration_seconds) <= 2;
        }
        return ident.kind === "local" && !!ident.sha256 && ident.sha256 === map.local_sha256 && ports.Math.abs(dur - map.local_duration_seconds) <= 1;
      },
      verifiedModeWrapper(u733ModeBase, u) {
        let m = u733ModeBase(u);
        if (m !== "auto") return m;
        let t = (0, ports.crActive)()?.task, ident = u.recordingIdentity;
        if (!ident) return "manual";
        if (t && (0, ports.s71song)(t)) {
          let map = ports.V7_SONGS[t.libraryIndex]?.recording_sync;
          let dur = ident.kind === "youtube" ? map?.youtube?.duration_seconds : map?.local_duration_seconds;
          if (!(0, ports.u733Match)(t, ident, dur)) return "manual";
        }
        return m;
      },
      alternateClock(t, u) {
        return t.libraryIndex === 1 && u.mediaMode === "youtube" && u.recordingIdentity?.videoId === "_m67dFe3tX4" && u.timingMatched;
      },
      beatAt(t, u) {
        let map = ports.V7_SONGS[t.libraryIndex]?.recording_sync;
        if (!u.timingMatched || map?.beat_accuracy !== "verified") return null;
        let anchors = map.beat_anchors || [], identity = u.recordingIdentity;
        let clock = identity?.kind === "youtube" ? identity.videoId : identity?.sha256;
        if (!clock) return null;
        let arr = anchors.filter(
          (z) => z.clock === clock && Number.isFinite(z.at) && Number.isInteger(z.beat) && z.beat >= 1 && z.beat <= 4
        ).sort((a, b) => a.at - b.at), p = u.mediaPos || 0;
        if (arr.length < 2 || p < arr[0].at || p >= arr.at(-1).at) return null;
        for (let i = arr.length - 2; i >= 0; i--) if (p >= arr[i].at) return arr[i].beat;
        return null;
      },
      handsFreeShortWrapper(t737Short, t, i) {
        let m = (0, ports.s71Mode)(t, i);
        if (m === "earDrill")
          return "No recording needed. Play the displayed familiar chord loop; count four steady beats per chord (or the displayed holds). Start with downstrokes, then vary intensity without stopping.";
        if (m === "reflect")
          return "Hands off. Recall one difficult change or stop and decide how to re-enter on the next beat. No recording needed.";
        return t737Short(t, i);
      },
      recordingPass(a) {
        return songCoverage(
          a,
          (task, identity, duration) => (0, ports.u733Match)(task, identity, duration)
        ).status === "verified";
      }
    };
  }

  // src/media/song-workflow.mjs
  function createSongWorkflow(ports) {
    return {
      initialize(a) {
        if (a.s71) return a.s71;
        let t = a.task, legacyElapsed = ports.Math.max(0, t.seconds * 1e3 - a.remainingMs), q = (0, ports.v7Stage)(t, a.remainingMs), i = q?.i || 0, start = t.v7Stages.slice(0, i).reduce((n, s) => n + s.seconds * 1e3, 0);
        let legacy = legacyElapsed > 0 || a.status === "finished";
        a.s71 = {
          version: 1,
          index: i,
          left: ports.Math.max(0, t.v7Stages[i].seconds * 1e3 - (legacyElapsed - start)),
          reviews: [],
          draft: {},
          schedule: (0, ports.s71Schedule)(t, i),
          mediaMode: null,
          mediaPos: 0,
          phase: a.status === "finished" ? "review" : "ready",
          actualMs: legacyElapsed,
          legacyElapsedMs: legacyElapsed,
          legacyUnreviewed: legacy,
          legacyDraft: legacy ? (0, ports.crCopy)(a.draft || {}) : null,
          stageStarted: legacyElapsed > start,
          beat: 0,
          cues: [],
          endReason: null
        };
        if (legacy && a.status === "finished") {
          a.s71.left = 0;
          a.s71.phase = "review";
          a.status = "paused";
        }
        return a.s71;
      },
      pauseMedia() {
        ports.s71InternalPause = true;
        try {
          (0, ports.v7MediaPause)();
        } finally {
          ports.s71InternalPause = false;
        }
      },
      stop() {
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = null;
        (0, ports.stopMetro)();
        (0, ports.s71PauseMedia)();
        ports.s71Pending = false;
      },
      updateRemaining(a) {
        a.remainingMs = ports.Math.max(0, a.task.seconds * 1e3 - a.s71.actualMs);
        (0, ports.crTimerFlags)(a);
      },
      finishStage(reason) {
        let a = (0, ports.crActive)();
        if (!(0, ports.s71song)(a?.task) || a.s71.phase === "review") return;
        let u = a.s71;
        if (a.status === "running") noteSongRehearsal(u.schedule, ports.state, ports.Date.now());
        (0, ports.s71Stop)();
        u.phase = "review";
        u.endReason = reason;
        u.draft = {};
        a.status = "paused";
        (0, ports.s71UpdateRemaining)(a);
        (0, ports.s71Save)();
        (0, ports.wakeReleaseIfIdle)();
        try {
          ports.navigator.vibrate?.([120, 70, 120]);
        } catch (e) {
        }
        (0, ports.crRenderToday)();
      },
      create() {
        let a = (0, ports.crActive)();
        if (a) return (0, ports.s71song)(a.task) ? a : null;
        (0, ports.crPrepare)();
        let t = (0, ports.crCurrent)();
        if (!(0, ports.s71song)(t) || (0, ports.crMode)() === "rest" || (0, ports.runningTimerId)() && (0, ports.runningTimerId)() !== "coach" || (0, ports.pendingUnloggedTimerId)() && (0, ports.pendingUnloggedTimerId)() !== "coach")
          return null;
        a = ports.state.coach.active = {
          id: "s71-" + ports.Date.now() + "-" + ports.Math.random().toString(36).slice(2, 9),
          task: t,
          day: (0, ports.crISO)(),
          remainingMs: t.seconds * 1e3,
          status: "paused",
          createdAt: ports.Date.now(),
          started: false,
          draft: null
        };
        (0, ports.s71Init)(a);
        return a;
      },
      start(mode) {
        let a = (0, ports.s71Create)();
        if (!a || a.day !== (0, ports.crISO)() || (0, ports.crMode)() === "rest") return;
        let u = (0, ports.s71Init)(a), t = a.task, m = (0, ports.s71Mode)(t, u.index);
        if (u.phase === "review" || a.status === "running" || a.status === "countin") return;
        let media = (0, ports.s71UsesMedia)(m), v = (0, ports.s71media)();
        if (media && mode !== "external" && (!ports.v7MediaURL || ports.v7MediaSong !== t.libraryIndex)) {
          (0, ports.flashToast)(
            "Choose recording",
            "Select the matching local file or start external playback."
          );
          return;
        }
        if (!u.stageStarted && media) {
          u.mediaPos = m === "listen" ? 90 : 0;
        }
        u.stageStarted = true;
        u.phase = "playing";
        u.mediaMode = media ? mode === "external" ? "external" : "local" : null;
        a.started = true;
        a.status = "running";
        ports.coachTickAt = ports.performance.now();
        ports.s71Pending = false;
        (0, ports.stopMetro)();
        (0, ports.ensureCtx)();
        if (media && u.mediaMode === "local") {
          ports.s71Pending = true;
          let target2 = u.mediaPos;
          u.u733LastLocalPos = target2;
          try {
            v.currentTime = target2;
          } catch (e) {
          }
          let started = v.play();
          Promise.resolve(started).then(() => {
            if ((0, ports.crActive)() !== a || a.status !== "running") {
              (0, ports.s71PauseMedia)();
              return;
            }
            ports.s71Pending = false;
            ports.coachTickAt = ports.performance.now();
          }).catch(() => {
            if ((0, ports.crActive)() === a && a.status === "running") {
              ports.s71Pending = false;
              (0, ports.s71Pause)(
                "Recording could not play. Choose a supported file or use external playback."
              );
            }
          });
        } else if (!media && !["reflect", "earDrill"].includes(m)) {
          (0, ports.setSig)("4/4");
          (0, ports.setBpm)(u.schedule.bpm);
          ports.s71Beat = ports.Math.floor((u.beat || 0) / 4) * 4 - 1;
          let ci = ports.countInOn;
          ports.countInOn = false;
          (0, ports.startMetro)();
          ports.countInOn = ci;
        }
        (0, ports.s71UpdateRemaining)(a);
        (0, ports.crSetMetroLock)();
        (0, ports.s71Save)();
        (0, ports.wakeAcquire)();
        (0, ports.crRenderToday)();
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = (0, ports.setInterval)(ports.crTick, 100);
      },
      pause(why) {
        let a = (0, ports.crActive)();
        if (!(0, ports.s71song)(a?.task)) return false;
        let u = (0, ports.s71Init)(a);
        if (u.phase === "review") return false;
        if (a.status === "running") {
          a.task.interrupted = true;
          noteSongRehearsal(u.schedule, ports.state, ports.Date.now());
        }
        (0, ports.s71Stop)();
        a.status = "paused";
        u.phase = "ready";
        (0, ports.s71UpdateRemaining)(a);
        (0, ports.s71Save)();
        (0, ports.wakeReleaseIfIdle)();
        (0, ports.crRenderToday)();
        if (why) (0, ports.flashToast)("Stage paused", why);
        return true;
      },
      pauseWrapper(s71PauseBase, why) {
        if ((0, ports.s71song)((0, ports.crActive)()?.task)) return (0, ports.s71Pause)(why);
        return s71PauseBase(why);
      },
      beginWrapper(s71BeginBase) {
        let a = (0, ports.crActive)(), t = a?.task || (0, ports.crCurrent)();
        if ((0, ports.s71song)(t)) {
          if (a?.status === "running") return (0, ports.s71Pause)();
          return (0, ports.s71Start)(a?.s71?.mediaMode === "external" ? "external" : "local");
        }
        return s71BeginBase();
      },
      localTickWrapper(s71TickBase) {
        let a = (0, ports.crActive)();
        if (!(0, ports.s71song)(a?.task)) return s71TickBase();
        let u = (0, ports.s71Init)(a);
        if (a.status !== "running" || u.phase === "review") {
          (0, ports.clearInterval)(ports.coachRunInterval);
          ports.coachRunInterval = null;
          return;
        }
        if (a.day !== (0, ports.crISO)())
          return (0, ports.s71Pause)("New day. Finish or discard the previous attempt.");
        let now = ports.performance.now(), gap = now - ports.coachTickAt;
        ports.coachTickAt = now;
        if (gap > 3500) return (0, ports.s71Pause)("App was inactive.");
        let m = (0, ports.s71Mode)(a.task, u.index), v = (0, ports.s71media)(), media = (0, ports.s71UsesMedia)(m);
        if (media && u.mediaMode === "local") {
          if (ports.s71Pending || v.seeking || v.readyState < 3) {
            (0, ports.s71Clock)(a);
            return;
          }
          if (v.ended) return (0, ports.s71FinishStage)("recording-ended");
          if (v.paused) return (0, ports.s71Pause)("Recording paused.");
          let pos = v.currentTime, delta = pos - (u.u733LastLocalPos ?? pos);
          u.u733LastLocalPos = pos;
          u.mediaPos = pos;
          gap = delta > 0 && delta <= ports.Math.max(0.5, gap / 1e3 * 2.5) ? ports.Math.min(gap, delta * 1e3) : 0;
        } else if (media) u.mediaPos += gap / 1e3;
        let dt = ports.Math.min(u.left, ports.Math.max(0, gap));
        u.left -= dt;
        u.actualMs += dt;
        if (dt > 0 && u.schedule?.correction733?.rehearsalIds?.length)
          noteSongRehearsal(u.schedule, ports.state, ports.Date.now());
        (0, ports.s71UpdateRemaining)(a);
        (0, ports.s71Clock)(a);
        if (u.left <= 0) return (0, ports.s71FinishStage)("stage-time");
        if (media && m === "listen" && u.mediaPos >= 205) {
          if (u.mediaMode === "local") {
            v.currentTime = 90;
            u.mediaPos = 90;
          } else return (0, ports.s71FinishStage)("listening-window");
        }
        if (media && m !== "listen" && u.mediaMode === "external" && u.mediaPos >= ports.V7_SONGS[a.task.libraryIndex].source_duration_seconds)
          return (0, ports.s71FinishStage)("estimated-recording-end");
        if (ports.Date.now() - ports.coachPersistAt >= 3e3) (0, ports.crPersist)();
      },
      metroTickWrapper(s71MetroTickBase) {
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task) && a.status === "running" && a.s71) {
          a.s71.beat = ++ports.s71Beat;
          (0, ports.s71Clock)(a);
        }
        return s71MetroTickBase();
      },
      mediaTimeupdate() {
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task) && a.s71?.mediaMode === "local" && a.s71.phase !== "review") {
          a.s71.mediaPos = ports.s71v.currentTime;
          (0, ports.s71Clock)(a);
        }
      },
      mediaSeeked() {
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task) && a.s71?.phase !== "review" && (0, ports.s71UsesMedia)((0, ports.s71Mode)(a.task, a.s71.index))) {
          a.s71.mediaPos = ports.s71v.currentTime;
          a.s71.u733LastLocalPos = ports.s71v.currentTime;
          (0, ports.s71Clock)(a);
          (0, ports.s71Save)();
        }
      },
      mediaPause() {
        let a = (0, ports.crActive)();
        if (!ports.s71InternalPause && (0, ports.s71song)(a?.task) && a.status === "running" && a.s71?.mediaMode === "local" && ports.s71v.paused && !ports.s71v.ended)
          (0, ports.s71Pause)("Recording paused.");
      },
      mediaEnded() {
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task) && a.status === "running" && a.s71?.mediaMode === "local")
          (0, ports.s71FinishStage)("recording-ended");
      },
      mediaError() {
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task) && a.status === "running" && a.s71?.mediaMode === "local")
          (0, ports.s71Pause)("Recording format could not be decoded.");
      },
      fileChange() {
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task) && a.s71 && a.status === "paused") {
          let pos = a.s71.mediaPos;
          ports.s71v.addEventListener(
            "loadedmetadata",
            () => {
              if ((0, ports.crActive)() === a && a.status === "paused") {
                try {
                  ports.s71v.currentTime = ports.Math.min(pos, ports.s71v.duration || pos);
                } catch (e) {
                }
                (0, ports.crRenderToday)();
              }
            },
            { once: true }
          );
        }
        (0, ports.crRenderToday)();
      },
      discardWrapper(s71DiscardBase) {
        let a = (0, ports.crActive)();
        if (!(0, ports.s71song)(a?.task)) return s71DiscardBase();
        if (!ports.window.confirm(
          "Discard unfinished song practice? Saved stage reviews are kept for coaching, but the slot will not count as complete."
        ))
          return;
        (0, ports.s71Archive)(a, "discarded");
        (0, ports.s71Stop)();
        ports.state.coach.active = null;
        delete ports.timers.coach;
        ports.coachDraft = null;
        (0, ports.crPersist)();
        (0, ports.crSetMetroLock)();
        (0, ports.crRenderAll)();
      },
      restoreWrapper(s71RestoreBase) {
        s71RestoreBase();
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task)) {
          let u = (0, ports.s71Init)(a);
          if (u.phase !== "review") u.phase = "ready";
          a.status = "paused";
          (0, ports.s71UpdateRemaining)(a);
          (0, ports.save)();
        }
      },
      actionEvent(e) {
        let b = e.target.closest("[data-s71-action]");
        if (!b) return;
        e.preventDefault();
        let k = b.dataset.s71Action;
        if (k === "start") (0, ports.s71Start)("local");
        else if (k === "external") (0, ports.s71Start)("external");
        else if (k === "pause") (0, ports.s71Pause)();
        else if (k === "review") (0, ports.s71Review)();
      },
      playerStopWrapper(p72StopBase) {
        (0, ports.p72Pause)();
        p72StopBase();
      },
      youtubeStartWrapper(p72SongStart, mode) {
        let t = (0, ports.crActive)()?.task || (0, ports.crCurrent)();
        if (!(0, ports.s71song)(t) || !(0, ports.s71UsesMedia)((0, ports.s71Mode)(t, (0, ports.crActive)()?.s71?.index || 0)) || mode === "external" || ports.p72.source === "local")
          return p72SongStart(mode);
        if (!(0, ports.p72Ready)())
          return (0, ports.flashToast)(
            "Recording not ready",
            "Load the YouTube video first or choose local file."
          );
        let a = (0, ports.s71Create)();
        if (!a || a.day !== (0, ports.crISO)() || (0, ports.crMode)() === "rest") return;
        let u = (0, ports.s71Init)(a);
        if (u.phase === "review" || a.status === "running") return;
        let ident = (0, ports.p72Identity)();
        if (u.stageStarted && u.recordingIdentity && !(0, ports.p72IdentityEqual)(u.recordingIdentity, ident))
          return (0, ports.flashToast)(
            "Recording changed",
            "Reselect the same recording or discard this unfinished practice."
          );
        if (!u.stageStarted && (0, ports.s71Mode)(t, u.index) === "listen") u.mediaPos = 90;
        u.recordingIdentity = ident;
        u.mediaMode = "youtube";
        u.timingMatched = ports.p72.matched;
        u.stageStarted = true;
        u.phase = "playing";
        a.started = true;
        a.status = "running";
        (0, ports.stopMetro)();
        ports.coachTickAt = ports.performance.now();
        u.waitSince = ports.Date.now();
        (0, ports.p72Play)(u.mediaPos || 0).catch(() => (0, ports.s71Pause)("Playback failed."));
        (0, ports.s71UpdateRemaining)(a);
        (0, ports.crSetMetroLock)();
        (0, ports.s71Save)();
        (0, ports.wakeAcquire)();
        (0, ports.crRenderToday)();
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = (0, ports.setInterval)(ports.crTick, 100);
      },
      matchStartWrapper(u731Start, mode) {
        let a = (0, ports.crActive)(), t = a?.task || (0, ports.crCurrent)(), m = t && (0, ports.s71song)(t) ? (0, ports.s71Mode)(t, a?.s71?.index || 0) : null;
        if (m && (0, ports.s71UsesMedia)(m) && mode !== "external" && ports.p72.source === "local" && (0, ports.p72Ready)()) {
          a = (0, ports.s71Create)();
          if (!a) return;
          let u = (0, ports.s71Init)(a), ident = (0, ports.p72Identity)();
          if (u.stageStarted && u.recordingIdentity && !(0, ports.p72IdentityEqual)(u.recordingIdentity, ident))
            return (0, ports.flashToast)("Recording changed", "Reselect the same recording.");
          let dur = ports.p72V.duration;
          u.recordingIdentity = ident;
          u.timingMatched = (0, ports.u733Match)(t, ident, dur);
        }
        if (m && (0, ports.s71UsesMedia)(m) && mode !== "external" && ports.p72.source === "youtube") {
          let dur;
          try {
            dur = ports.p72.yt?.getDuration();
          } catch (e) {
          }
          ports.p72.matched = (0, ports.u733Match)(t, (0, ports.p72Identity)(), dur);
          (0, ports.p72El)("p72Confirm").checked = ports.p72.matched;
        }
        return u731Start(mode);
      },
      guidanceEvent(e) {
        let a = (0, ports.crActive)(), u = a?.s71;
        if (e.target.matches("[data-gt-song-correction]")) {
          if (!u || u.stageStarted || u.phase === "review" || a.status === "running") return;
          const c = u.schedule?.correction733;
          const selected = Number(e.target.value);
          if (!c?.targets || !Number.isInteger(selected) || !c.targets[selected]) return;
          u.schedule = (0, ports.u733CorrectionSchedule)(
            a.task,
            { ...u.schedule, bpm: c.baseBpm ?? u.schedule.bpm },
            { targets: c.targets, selected, baseBpm: c.baseBpm }
          );
          (0, ports.s71Save)();
          (0, ports.crRenderToday)();
          return;
        }
        if (!u || !e.target.matches("[data-u731-mode]")) return;
        let m = e.target.value;
        if (m === "auto" && !u.timingMatched) return;
        u.guidanceMode = m;
        (0, ports.s71Clock)(a);
        (0, ports.s71Save)();
      },
      guidanceAction(e) {
        let a = (0, ports.crActive)();
        const targetAction = e.target.closest(
          "[data-gt-song-target-add],[data-gt-song-target-remove]"
        );
        if (targetAction && a?.s71?.phase === "review") {
          const form = targetAction.closest("#s71Review");
          const rows = form?.querySelector("[data-gt-song-rows]");
          if (!rows) return;
          if (targetAction.hasAttribute("data-gt-song-target-add")) {
            if (rows.children.length >= 100)
              return (0, ports.flashToast)(
                "Observation limit",
                "Use the coach note for further observations."
              );
            rows.insertAdjacentHTML(
              "beforeend",
              targetRowsMarkup(
                ports.V7_SONGS[a.task.libraryIndex],
                ports.S71_LOOPS[a.task.libraryIndex],
                a.s71.difficultyMarks || [],
                [],
                ports.crEsc
              ).row()
            );
            rows.lastElementChild?.querySelector("select")?.focus();
          } else targetAction.closest("[data-gt-song-target]")?.remove();
          a.s71.draft = (0, ports.s71Read)();
          (0, ports.s71Save)();
          return;
        }
        let b = e.target.closest("[data-u731-pattern],[data-u731-mark],[data-u731-prep]");
        if (!b) return;
        if (!a && b.dataset.u731Prep) {
          a = (0, ports.s71Create)();
          if (a) (0, ports.crRenderToday)();
        }
        let u = a?.s71;
        if (!u || u.phase === "review") return;
        if (b.dataset.u731Prep) {
          let k = b.dataset.u731Prep;
          if (k === "C" && a.task.libraryIndex === 5) return;
          if (a.status === "running" && k === "C" && u.schedule.bpm > 40)
            return (0, ports.flashToast)(
              "Slow pattern practice",
              "Pause first, then restart this preparation to learn C at 40 BPM."
            );
          if (k === "C" && u.stageStarted && u.schedule.bpm > 40)
            return (0, ports.flashToast)(
              "Restart preparation",
              "Choose C before starting a fresh stage."
            );
          if (k === "C") u.schedule.bpm = ports.Math.min(40, u.schedule.bpm);
          u.prepPattern = k;
          (0, ports.s71Clock)(a);
          (0, ports.s71Save)();
          return;
        }
        if (b.dataset.u731Pattern) {
          u.manualPattern = b.dataset.u731Pattern;
          u.guidanceMode = "manual";
          (0, ports.s71Clock)(a);
          (0, ports.s71Save)();
        } else if (a.status === "running" || a.started) {
          let marks = u.difficultyMarks || (u.difficultyMarks = []);
          if (marks.length >= 100)
            return (0, ports.flashToast)(
              "Mark limit",
              "Describe further observations during review."
            );
          let mode = (0, ports.u731Mode)(u), pos = ["youtube", "local"].includes(u.mediaMode) ? (0, ports.p72Position)() : u.mediaPos || 0;
          let cue = mode === "auto" ? (0, ports.s71Cue)(a.task, pos) : null;
          marks.push({
            mediaTime: ports.Math.round(pos * 10) / 10,
            mode,
            pattern: cue ? cue.rest ? "rest" : cue.k : mode === "manual" ? u.manualPattern || "B" : null,
            section: cue?.s?.name,
            source: (0, ports.crCopy)(
              u.recordingIdentity || (u.mediaMode === "external" ? { kind: "external" } : (0, ports.p72Identity)())
            ),
            at: new ports.Date().toISOString()
          });
          (0, ports.s71Save)();
          let el = ports.document.getElementById("u731Marks");
          if (el)
            el.textContent = marks.length + " marked \xB7 last " + (0, ports.fmt)(ports.Math.floor(pos));
        }
      },
      correctionStartWrapper(u733Start, mode) {
        let a = (0, ports.crActive)(), t = a?.task || (0, ports.crCurrent)();
        if ((0, ports.s71song)(t) && !(0, ports.s71UsesMedia)((0, ports.s71Mode)(t, a?.s71?.index || 0))) {
          a = (0, ports.s71Create)();
          if (a) {
            let u = (0, ports.s71Init)(a);
            (0, ports.u733EnsureCorrection)(t, u);
            const c = u.schedule?.correction733;
            if (c?.issue === "Chord changes" && u.schedule.loop.length > 1 && a.status !== "running" && u.phase !== "review") {
              const eligible = eligibleSongPair(
                c.target?.pair,
                ports.S71_LOOPS[t.libraryIndex],
                ports.state,
                (0, ports.crISO)()
              );
              if (!eligible.chords) {
                const prior = u.stageStarted ? { priorRehearsal: true, priorRehearsalIds: c.rehearsalIds || [] } : {};
                u.schedule = {
                  ...u.schedule,
                  loop: ["Muted strings"],
                  holds: [4],
                  correction733: {
                    ...c,
                    ...prior,
                    rehearsalIds: [],
                    substitution: eligible.reason,
                    note: eligible.reason + ". Continue on muted strings only."
                  }
                };
              } else {
                c.rehearsalIds = eligible.ids;
                u.schedule.loop = eligible.chords;
                u.schedule.holds = [4, 4];
              }
            }
          }
        }
        const result2 = u733Start(mode);
        const active = (0, ports.crActive)();
        if (active?.status === "running" && active.s71?.schedule?.correction733?.rehearsalIds?.length) {
          noteSongRehearsal(active.s71.schedule, ports.state, ports.Date.now());
          (0, ports.s71Save)();
        }
        return result2;
      },
      coverageStartWrapper(t737SongStart, mode) {
        (0, ports.t737StopDemo)();
        let r = t737SongStart(mode), a = (0, ports.crActive)(), u = a?.s71;
        if (a?.status === "running" && u && (0, ports.s71UsesMedia)((0, ports.s71Mode)(a.task, u.index)) && (!u.coverage737 || u.coverage737.index !== u.index)) {
          let duration = u.mediaMode === "youtube" ? Number(ports.p72.yt?.getDuration?.()) : ports.p72V.duration;
          u.coverage737 = {
            index: u.index,
            valid: ["local", "youtube"].includes(u.mediaMode) && (0, ports.u733Match)(a.task, u.recordingIdentity, duration),
            started: u.mediaPos || 0,
            last: u.mediaPos || 0,
            duration
          };
        }
        return r;
      },
      coverageTickWrapper(t737Tick) {
        let a = (0, ports.crActive)(), u = a?.s71, c = u?.coverage737;
        if (a?.status === "running" && c && c.index === u.index) {
          let pos = (0, ports.p72Position)(), gap = ports.Math.max(0, ports.performance.now() - ports.coachTickAt) / 1e3;
          if (ports.Math.abs(pos - c.last) > ports.Math.max(0.5, gap * 1.6) || pos < c.last - 0.15 || ports.p72.source === "local" && ports.p72V.playbackRate !== 1)
            c.valid = false;
          c.last = pos;
        }
        return t737Tick();
      }
    };
  }

  // src/media/song-review.mjs
  function createSongReview(ports) {
    return {
      actualStage(a) {
        let u = a.s71;
        return ports.Math.max(0, a.task.v7Stages[u.index].seconds * 1e3 - u.left);
      },
      save() {
        try {
          (0, ports.crSafeSave)();
          return true;
        } catch (e) {
          (0, ports.flashToast)("Storage error", "Export your backup before continuing.");
          return false;
        }
      },
      readReview() {
        let f = ports.document.getElementById("s71Review");
        if (!f) return null;
        const a = (0, ports.crActive)();
        const targets = a?.s71 ? readSongTargets(
          f,
          ports.V7_SONGS[a.task.libraryIndex],
          ports.S71_LOOPS[a.task.libraryIndex],
          a.s71.difficultyMarks || [],
          a.s71.recordingIdentity
        ) : [];
        const issues = [...f.querySelectorAll("[name=s71issue]:checked")].map((e) => songIssues[+e.value]).filter(Boolean);
        return {
          songTargets: targets,
          selectedIssues: issues,
          rating: f.querySelector("[name=s71rating]:checked")?.value || "",
          issues: [.../* @__PURE__ */ new Set([...issues, ...targets.map((t) => t.issue)])],
          hand: f.elements.s71hand.value,
          run: !!f.elements.s71run?.checked,
          note: f.elements.s71note.value.slice(0, 500)
        };
      },
      review() {
        let a = (0, ports.crActive)(), u = a?.s71;
        if (!(0, ports.s71song)(a?.task) || u?.phase !== "review") return;
        let d = (0, ports.s71Read)(), err = ports.document.getElementById("s71Error");
        if (!d?.rating || !d.hand) {
          err.textContent = "Select a result and hand condition.";
          return;
        }
        if (d.hand === "pain") {
          u.draft = d;
          (0, ports.crPain)(true);
          return;
        }
        if (d.rating === "untested") d.run = false;
        u.draft = d;
        let snapshot = (0, ports.crCopy)(ports.state), t = a.task, stage = t.v7Stages[u.index], coverage = songCoverage(
          a,
          (task, identity, duration) => (0, ports.u733Match)(task, identity, duration)
        ), mode = (0, ports.s71Mode)(t, u.index), rec = {
          songTargetVersion: 1,
          songTargets: d.songTargets || [],
          playbackCoverage: coverage,
          performanceEvidence: {
            status: d.rating === "untested" ? "not-assessed" : "self-report",
            scope: ["listen", "reflect"].includes(mode) ? "listening/reflection" : "playing",
            rating: d.rating,
            independentlyVerified: false
          },
          index: u.index,
          name: stage.name,
          mode: (0, ports.s71Mode)(t, u.index),
          plannedSecs: stage.seconds,
          actualSecs: ports.Math.round((0, ports.s71ActualStage)(a) / 1e3),
          endReason: u.endReason,
          rating: d.rating,
          issues: d.issues,
          hand: d.hand,
          note: d.note,
          recordingPass: !!d.run && coverage.status === "verified",
          mediaMode: u.mediaMode,
          recordingIdentity: u.recordingIdentity || void 0,
          timingMatched: u.timingMatched || void 0,
          mediaPosition: ports.Math.round(u.mediaPos || 0),
          schedule: u.schedule,
          cues: u.cues,
          difficultyMarks: (0, ports.crCopy)(
            (u.difficultyMarks || []).map((z, i) => ({
              ...z,
              reason: d.markReasons?.[i] || void 0
            }))
          ),
          guidanceMode: (0, ports.s71Mode)(t, u.index) === "record" ? (0, ports.u731Mode)(u) : void 0,
          guidanceModesUsed: [
            ...new Set(
              (u.cues || []).map(
                (z) => z.key.startsWith("u731-auto:") ? "auto" : z.key.startsWith("u731-manual:") ? "manual" : z.key === "u731-independent" ? "independent" : null
              ).filter(Boolean)
            )
          ],
          reviewedAt: new ports.Date().toISOString()
        };
        u.reviews.push(rec);
        if (u.index < t.v7Stages.length - 1) {
          u.index++;
          u.left = t.v7Stages[u.index].seconds * 1e3;
          u.phase = "ready";
          u.draft = {};
          u.schedule = (0, ports.s71Schedule)(t, u.index);
          u.mediaMode = null;
          u.recordingIdentity = null;
          u.timingMatched = false;
          u.mediaPos = (0, ports.s71Mode)(t, u.index) === "listen" ? 90 : 0;
          u.stageStarted = false;
          u.beat = 0;
          u.cues = [];
          u.difficultyMarks = [];
          u.prepPattern = null;
          u.guidanceMode = "auto";
          u.manualPattern = "B";
          u.endReason = null;
          a.status = "paused";
          try {
            (0, ports.crSafeSave)();
          } catch (e) {
            ports.state = snapshot;
            (0, ports.crRenderToday)();
            (0, ports.flashToast)("Review not saved", "Export backup and retry.");
            return;
          }
          (0, ports.crRenderToday)();
          ports.window.scrollTo(0, 0);
          return;
        }
        let ratings = ports.V7_CRITERIA.map(
          (_, i) => u.reviews.some(
            (r) => r.rating !== "untested" && (r.issues.includes(ports.S71_ISSUES[[1, 2, 0, 3, 4, 5][i]]) || i === 2 && (r.issues.includes("Sixteenth-note rhythm") || r.issues.includes("Skipped strokes / silent beats")))
          ) ? "weak" : "untested"
        ), hand = u.reviews.some((r) => r.hand === "tense") ? "tense" : u.reviews.some((r) => r.hand === "moderate") ? "moderate" : "relaxed", runs = u.reviews.filter((r) => r.recordingPass && t.v7Stages[r.index]?.run).map((r) => r.index);
        try {
          let r = (0, ports.crCommit)(
            Object.assign({}, t, { seconds: ports.Math.round(u.actualMs / 1e3) }),
            {
              ratings,
              hand,
              runs,
              note: u.reviews.map((z) => z.note).filter(Boolean).join(" | ").slice(0, 280)
            },
            ports.Date.now(),
            a.id
          );
          if (r.duplicate) {
            ports.state.coach.active = null;
            delete ports.timers.coach;
            ports.coachDraft = null;
            (0, ports.crSafeSave)();
            (0, ports.crSetMetroLock)();
            (0, ports.crRenderAll)();
            (0, ports.flashToast)(
              "Already resolved",
              "Prior result preserved. No additional credit."
            );
            return;
          }
          if (!r.entry) throw Error("No result");
          Object.assign(r.entry, {
            songReviewVersion: 1,
            plannedSecs: t.seconds,
            stageReviews: (0, ports.crCopy)(u.reviews),
            songEvidenceVersion: 1,
            songCorrectionRecommendations: recommendations(u.reviews),
            verifiedPlaybackStages: u.reviews.filter((r2) => r2.playbackCoverage?.status === "verified").length,
            legacyUnreviewedMs: u.legacyElapsedMs || 0,
            arrangementScope: [3, 4].includes(t.libraryIndex) ? "playable" : "full",
            deferredSections: [3, 4].includes(t.libraryIndex),
            fullRun: r.entry.recordingPasses > 0 && !t.interrupted && ![3, 4].includes(t.libraryIndex),
            legacyReviewDraft: u.legacyDraft || void 0
          });
          r.entry.meta = u.reviews.length + " stage reviews \xB7 " + r.entry.recordingPasses + " reported recording passes (not playing mastery) \xB7 " + (0, ports.fmt)(r.entry.secs) + " actual / " + (0, ports.fmt)(t.seconds) + " planned";
          ports.state.coach.active = null;
          delete ports.timers.coach;
          ports.coachDraft = null;
          (0, ports.crSafeSave)();
          (0, ports.crSetMetroLock)();
          (0, ports.crRenderAll)();
          (0, ports.flashToast)("Song saved", "Every stage review is included in your backup.");
        } catch (e) {
          ports.state = snapshot;
          (0, ports.crTimerFlags)((0, ports.crActive)());
          (0, ports.crRenderToday)();
          (0, ports.flashToast)(
            "Save failed",
            "Export backup and retry. " + (0, ports.crEsc)(e.message)
          );
        }
      },
      doneWrapper(s71DoneBase, t) {
        const day2 = (0, ports.todayKey)(), key = (0, ports.crSignature)(t), planId = planForDay(ports.state.coach, day2)?.id || "fallback";
        return s71DoneBase(t) || ports.state.log.some(
          (e) => e.songReviewVersion === 1 && matchesSlot(e, t, day2, planId, key)
        );
      },
      archive(a, why, deferSave = false) {
        let u = a?.s71;
        if (!u || !u.reviews.length && !u.draft?.rating && !u.draft?.hand && !u.draft?.songTargets?.length && !u.actualMs && !u.difficultyMarks?.length)
          return;
        const last = u.schedule?.correction733?.lastRehearsalAt;
        if (Number.isFinite(last)) noteSongRehearsal(u.schedule, ports.state, last);
        let c = (0, ports.crEnsure)();
        if (!Array.isArray(c.songReviewArchive)) c.songReviewArchive = [];
        if (!c.songReviewArchive.some((z) => z.sessionId === a.id))
          c.songReviewArchive.push({
            sessionId: a.id,
            songId: a.task.songId,
            libraryId: ports.V7_SONGS[a.task.libraryIndex].id,
            reason: why,
            stageReviews: (0, ports.crCopy)(u.reviews),
            unfinishedDraft: (0, ports.crCopy)(u.draft),
            difficultyMarks: (0, ports.crCopy)(u.difficultyMarks || []),
            actualMs: u.actualMs,
            day: a.day
          });
        if (!deferSave) (0, ports.s71Save)();
      },
      draftEvent(e) {
        if (!e.target.closest("#s71Review")) return;
        let a = (0, ports.crActive)();
        if (a?.s71?.phase === "review") {
          a.s71.draft = (0, ports.s71Read)();
          let err = ports.document.getElementById("s71Error");
          if (err) err.textContent = "";
          if (a.s71.draft.hand === "pain") {
            (0, ports.crPain)(true);
            return;
          }
          (0, ports.s71Save)();
        }
      },
      markedReadWrapper(u731ReadSong) {
        let d = u731ReadSong();
        if (d)
          d.markReasons = [...ports.document.querySelectorAll("[data-u731-reason]")].map(
            (e) => e.value
          );
        return d;
      },
      finalIssue(u) {
        if ((u.reviews || []).some((r) => r.songTargetVersion === 1))
          return recommendations(u.reviews)[0]?.issue;
        let scores = {};
        for (const r of u.reviews || []) {
          if (r.rating === "untested") continue;
          for (const issue of r.issues || [])
            scores[issue] = (scores[issue] || 0) + (r.rating === "hard" ? 3 : r.rating === "some" ? 2 : 1);
          for (const z of r.difficultyMarks || []) {
            if (z.reason === "Pattern too difficult")
              scores["Pattern changes"] = (scores["Pattern changes"] || 0) + 1;
            else if (z.reason === "Chord guidance")
              scores["Chord changes"] = (scores["Chord changes"] || 0) + 1;
          }
        }
        return Object.keys(scores).sort(
          (a, b) => scores[b] - scores[a] || ports.S71_ISSUES.indexOf(a) - ports.S71_ISSUES.indexOf(b)
        )[0];
      },
      coverageReadWrapper(t737SongRead) {
        let d = t737SongRead();
        if (d && (0, ports.crActive)()?.s71 && !(0, ports.t737Pass)((0, ports.crActive)()))
          d.run = false;
        return d;
      }
    };
  }

  // src/media/musical-terms.mjs
  var sections = {
    pulse: [
      [
        "Pulse / tempo",
        "Pulse is the steady beat; tempo is its speed (BPM). Tap the pulse even when no guitar stroke sounds."
      ],
      [
        "Bar / downbeat",
        "A bar groups beats; the downbeat is its first beat. Count to the next 1 without restarting after a mistake."
      ],
      [
        "Subdivision / strum",
        "Subdivision divides each beat into equal parts. A strum is an actual stroke; silent subdivisions still take time."
      ],
      [
        "6/8",
        "Usually feel two main pulses, each divided into three: ONE-two-three FOUR-five-six. Do not confuse six subdivisions with six main pulses."
      ]
    ],
    groove: [
      [
        "Accent / dynamics",
        "An accent emphasizes a note or stroke; dynamics describe loudness and softness. Choose a light texture and emphasize only the intended accents."
      ],
      [
        "Groove / syncopation",
        "Groove is the recurring feel of the rhythm. Syncopation emphasizes an unexpected part of the beat; continue counting the underlying pulse."
      ],
      [
        "Pattern / chord changes",
        "A pattern is the stroke sequence; a chord change changes harmony. Isolate each, then combine without stopping the hand or losing the beat."
      ],
      [
        "Entrances / stops",
        "An entrance starts a phrase; a stop leaves intentional silence. Count through the silence and re-enter at the intended beat."
      ]
    ],
    listening: [
      [
        "Listening / independence",
        "Locate the pulse and phrase boundaries by ear; try a short section without watching cues. Recheck against the authorized recording rather than guessing timing."
      ]
    ]
  };
  function musicalTermsMarkup(mode) {
    const order = ["listen", "ear", "earDrill", "reflect"].includes(mode) ? ["listening", "pulse", "groove"] : ["groove", "pulse", "listening"];
    return '<details class="coach-details" data-gt-musical-terms><summary>Musical terms for this stage</summary>' + order.map(
      (key) => sections[key].map(
        ([term, action]) => '<p class="coach-small"><strong>' + term + ":</strong> " + action + "</p>"
      ).join("")
    ).join("") + "</details>";
  }

  // src/media/song-view.mjs
  function createSongView(ports) {
    return {
      grid(x, k) {
        let p = (0, ports.s71Pattern)(x, k);
        if (!p) return "";
        let n = p.strokes.length, labels3 = n === 16 ? ["1", "e", "&", "a", "2", "e", "&", "a", "3", "e", "&", "a", "4", "e", "&", "a"] : ["1", "&", "2", "&", "3", "&", "4", "&"];
        return '<div class="s71-strokes">' + p.strokes.map(
          (v, i) => '<span data-s71-beat="' + ports.Math.floor(i / (n / 4)) + '"><small>' + labels3[i] + '</small><b class="' + (v === "-" ? "silent" : "") + '">' + (v === "D" ? "\u2193" : v === "U" ? "\u2191" : "\u2013") + "</b></span>"
        ).join("") + "</div>";
      },
      cueMarkup(t, u) {
        let x = ports.V7_SONGS[t.libraryIndex], m = (0, ports.s71Mode)(t, u.index), pos = u.mediaPos || 0;
        if (m === "ear" || m === "earDrill")
          return {
            key: "ear",
            html: "<h3>Listen and respond</h3><p>Choose your own rhythm and dynamics.</p>" + (m === "earDrill" ? '<p class="s71-phrase">' + (0, ports.crEsc)(u.schedule.loop.join(" \xB7 ")) + "</p>" : "")
          };
        if (m === "reflect")
          return {
            key: "reflect",
            html: "<h3>Rest and reflect</h3><p>Recall the weakest phrase before your review.</p>"
          };
        if (m === "listen") {
          return {
            key: "listen",
            html: "<h3>Listen only</h3><p>Count through the bridge. Notice the familiar return. No new chords.</p>"
          };
        }
        if (m === "record") {
          let c = (0, ports.s71Cue)(t, pos), next2 = (0, ports.s71NextCue)(t, pos);
          return {
            key: "r" + c.i + ":" + c.k + ":" + c.rest + ":" + c.level,
            pattern: c.rest ? "rest" : c.k,
            html: '<div class="s71-section">' + (0, ports.crEsc)(c.s.name) + "</div><h3>" + (c.rest ? "Listen \xB7 do not strum" : ports.S71_NAMES[c.k]) + "</h3>" + (c.rest ? "" : '<div class="s71-intensity">Intensity ' + c.level + "/5</div>" + (0, ports.s71Grid)(x, c.k)) + '<p class="s71-phrase">' + (0, ports.crEsc)(c.phrase) + "</p>" + (c.alt && !c.rest ? '<p class="s71-alt">Optional: ' + (c.alt === "C" ? "beat-4 fill \u2193 \u2191 \u2193 \u2191 (only on a familiar chord)" : ports.S71_NAMES[c.alt]) + "</p>" : "") + (next2 ? '<p class="s71-next">Next cue: ' + (0, ports.fmt)(ports.Math.round(next2.at)) + " \xB7 " + (next2.c.rest ? "Listen" : ports.S71_NAMES[next2.c.k]) + "</p>" : "")
          };
        }
        let sch = u.schedule, bi = ports.Math.max(0, u.beat || 0), block = ports.Math.floor(bi / sch.blockBeats), k = sch.keys[ports.Math.min(block, sch.keys.length - 1)];
        if (m === "correct") {
          let issue = u.reviews.slice().reverse().find((z) => z.rating !== "comfortable" && z.issues?.length)?.issues[0];
          k = issue === "Pattern changes" ? ports.Math.floor(bi / 8) % 2 ? "B" : "A" : issue === "Dynamics" ? "B" : "A";
        }
        let dynamic = m === "correct" && u.reviews.slice().reverse().find((z) => z.rating !== "comfortable" && z.issues?.length)?.issues[0] === "Dynamics", intensity = dynamic ? ports.Math.floor(bi / 8) % 2 ? 4 : 2 : k === "A" ? 1 : k === "B" ? 2 : 4;
        let holds = sch.holds || sch.loop.map(() => sch.beatsPerChord), within = bi % holds.reduce((v, b) => v + b, 0), chord = 0;
        while (chord < holds.length - 1 && within >= holds[chord]) {
          within -= holds[chord];
          chord++;
        }
        let next = sch.loop[(chord + 1) % sch.loop.length];
        return {
          key: m + ":" + block + ":" + k + ":" + chord + ":" + intensity,
          pattern: k,
          html: "<h3>" + ports.S71_NAMES[k] + '</h3><div class="s71-intensity">Intensity ' + intensity + "/5 \xB7 " + sch.bpm + " BPM</div>" + (0, ports.s71Grid)(x, k) + '<div class="s71-chords"><span><small>Now</small><b>' + (0, ports.crEsc)(sch.loop[chord]) + "</b></span><span><small>Next</small><b>" + (0, ports.crEsc)(next) + '</b></span></div><p class="s71-phrase">' + (0, ports.crEsc)(sch.loop.join(" \xB7 ")) + (t.libraryIndex === 1 && u.index === 0 && sch.loop.length === 4 ? " \xB7 4 / 2 / 2 / 4 beats (practice estimate)" : "") + (sch.loop.length === 1 ? " \xB7 single-chord rhythm (retention rest)" : "") + "</p>" + (m === "rhythm" ? '<p class="s71-next">Next rhythm: ' + ports.S71_NAMES[sch.keys[ports.Math.min(block + 1, sch.keys.length - 1)]] + "</p>" : m === "correct" ? '<p class="s71-next">' + (0, ports.crEsc)((0, ports.s71Correction)(t, u)) + "</p>" : "")
        };
      },
      clock(a) {
        let u = a.s71, m = (0, ports.s71Mode)(a.task, u.index), el = ports.document.getElementById("s71Clock"), sub = ports.document.getElementById("s71Time");
        if (el) el.textContent = (0, ports.fmt)(ports.Math.ceil(u.left / 1e3));
        if (sub)
          sub.textContent = (0, ports.s71UsesMedia)(m) ? "Recording " + (0, ports.fmt)(ports.Math.floor(u.mediaPos || 0)) + " \xB7 " + (["local", "youtube"].includes(u.mediaMode) ? "playback-linked cue" : "external timer estimate") : "Stage time remaining";
        let cue = (0, ports.s71CueHTML)(a.task, u), box = ports.document.getElementById("s71Cue");
        if (box && box.dataset.cue !== cue.key) {
          box.dataset.cue = cue.key;
          box.innerHTML = cue.html;
          if (a.status === "running" && !u.cues.some(
            (z) => z.key === cue.key && ports.Math.abs(z.at - (0, ports.s71ActualStage)(a) / 1e3) < 0.5
          )) {
            if (u.cues.length < 400)
              u.cues.push({
                key: cue.key,
                at: ports.Math.round((0, ports.s71ActualStage)(a) / 1e3 * 10) / 10,
                mediaTime: (0, ports.s71UsesMedia)(m) ? ports.Math.round(u.mediaPos * 10) / 10 : void 0,
                pattern: cue.pattern
              });
          }
        }
        if (box && !(0, ports.s71UsesMedia)(m) && !["earDrill", "reflect"].includes(m))
          box.querySelectorAll("[data-s71-beat]").forEach(
            (e) => e.classList.toggle("lit", Number(e.dataset.s71Beat) === (u.beat || 0) % 4)
          );
      },
      reviewMarkup(a) {
        let u = a.s71, t = a.task, m = (0, ports.s71Mode)(t, u.index), d = u.draft || {}, run = t.v7Stages[u.index].run;
        void m;
        return '<h3 class="coach-title">Stage ' + (u.index + 1) + ' review</h3><p class="coach-small">Timer stopped \xB7 ' + (0, ports.fmt)(ports.Math.round((0, ports.s71ActualStage)(a) / 1e3)) + " completed. " + (u.endReason === "recording-ended" ? "Recording ended." : "") + '</p><form id="s71Review"><label class="coach-label">How did it go?</label><div class="s71-options">' + [
          ["comfortable", "Comfortable"],
          ["some", "Some difficulty"],
          ["hard", "Very difficult"],
          ["untested", "Not assessed"]
        ].map(
          ([k, l]) => '<label><input type="radio" name="s71rating" value="' + k + '" ' + (d.rating === k ? "checked" : "") + ">" + l + "</label>"
        ).join("") + '</div><label class="coach-label">What needs work? (select any)</label><div class="s71-options">' + songIssues.map(
          (n, i) => '<label><input type="checkbox" name="s71issue" value="' + i + '" ' + ((d.selectedIssues || d.issues)?.includes(n) ? "checked" : "") + ">" + (0, ports.crEsc)(n) + "</label>"
        ).join("") + "</div>" + targetRowsMarkup(
          ports.V7_SONGS[t.libraryIndex],
          ports.S71_LOOPS[t.libraryIndex],
          u.difficultyMarks || [],
          d.songTargets || [],
          ports.crEsc
        ).html + '<label class="coach-label">Hand condition<select name="s71hand"><option value="">Select</option>' + [
          ["relaxed", "Relaxed"],
          ["moderate", "Moderate effort"],
          ["tense", "Excessive tension"],
          ["pain", "Pain"]
        ].map(
          ([k, l]) => '<option value="' + k + '" ' + (d.hand === k ? "selected" : "") + ">" + l + "</option>"
        ).join("") + "</select></label>" + (run ? '<label class="coach-check"><input type="checkbox" name="s71run" ' + (d.run ? "checked" : "") + "> I completed the intended recording pass" + ([3, 4].includes(t.libraryIndex) ? " (planned silence allowed)" : "") + "</label>" : "") + '<label class="coach-label">Coach observation<textarea name="s71note" maxlength="500" placeholder="What happened? Which section or pattern?">' + (0, ports.crEsc)(d.note || "") + '</textarea></label><button type="button" class="coach-primary coach-full" data-s71-action="review">' + (u.index === t.v7Stages.length - 1 ? "Save song practice" : "Save review & prepare next stage") + '</button><p class="coach-error" id="s71Error"></p></form>';
      },
      card(t, a) {
        let x = ports.V7_SONGS[t.libraryIndex], u = a ? (0, ports.s71Init)(a) : {
          index: 0,
          left: t.v7Stages[0].seconds * 1e3,
          phase: "ready",
          schedule: (0, ports.s71Schedule)(t, 0),
          reviews: [],
          beat: 0,
          mediaPos: 0
        }, m = (0, ports.s71Mode)(t, u.index), running = a?.status === "running" || a?.status === "countin", review = u.phase === "review", local = !!ports.v7MediaURL && ports.v7MediaSong === t.libraryIndex, needs = (0, ports.s71UsesMedia)(m), phase = review ? "Review" : running ? "Playing" : u.stageStarted ? "Paused" : "Ready", capo = typeof x.capo === "number" && x.capo > 0 ? " \xB7 Capo " + x.capo : "";
        let h = '<div class="s71-top"><div><div class="coach-overline">Song practice \xB7 ' + phase + '</div><h2 class="coach-title">' + (0, ports.crEsc)(x.title) + '</h2><p class="coach-sub">Stage ' + (u.index + 1) + "/" + t.v7Stages.length + " \xB7 " + (0, ports.crEsc)(t.v7Stages[u.index].name) + capo + '</p></div><button class="coach-danger" data-coach-pain="1">Stop for pain</button></div>';
        if (review) return h + (0, ports.s71ReviewHTML)(a) + musicalTermsMarkup(m);
        h += '<div class="s71-clock" id="s71Clock">' + (0, ports.fmt)(ports.Math.ceil(u.left / 1e3)) + '</div><div class="coach-small s71-center" id="s71Time">' + (needs ? "Recording " + (0, ports.fmt)(ports.Math.floor(u.mediaPos || 0)) : "Stage time remaining") + '</div><div class="s71-progress">' + t.v7Stages.map(
          (_, i) => '<span class="' + (i < u.index ? "done" : i === u.index ? "current" : "") + '"></span>'
        ).join("") + '</div><div class="s71-cue" id="s71Cue" data-cue="">' + (0, ports.s71CueHTML)(t, u).html + "</div>";
        if (!running)
          h += '<p class="s71-instruction">' + (0, ports.crEsc)(
            m === "correct" ? (0, ports.s71Correction)(t, u) : (0, ports.s71ShortTask)(t, u.index)
          ) + "</p>";
        if (!running && m === "correct" && !u.stageStarted && u.schedule?.correction733?.targets?.length) {
          const c = u.schedule.correction733;
          h += '<details class="coach-details"><summary>Correction targets (' + c.targets.length + ')</summary><p class="coach-small">One focus for this assigned stage. Other observations remain available for the coach; no extra practice time is added.</p><label class="coach-label">Focus<select data-gt-song-correction>' + c.targets.map(
            (target2, i) => '<option value="' + i + '"' + (i === c.selected ? " selected" : "") + ">" + ports.crEsc(targetLabel(target2)) + "</option>"
          ).join("") + "</select></label></details>";
        }
        if (!running) h += musicalTermsMarkup(m);
        if (needs && !running) {
          h += '<p class="coach-small">' + (local ? "Local recording selected. Start plays it from the saved position." : "Choose your recording above for automatic cues. External playback: start the same recording at " + (0, ports.fmt)(
            ports.Math.floor(u.stageStarted ? u.mediaPos : m === "listen" ? 90 : 0)
          ) + " and tap Start together.") + "</p>";
          if (!local && u.mediaMode === "local" && u.stageStarted)
            h += '<p class="coach-small">Reselect the same recording after reload to resume at ' + (0, ports.fmt)(ports.Math.floor(u.mediaPos)) + ".</p>";
        }
        h += '<div class="s71-actions">' + (running ? '<button class="coach-primary coach-full" data-s71-action="pause">Pause</button>' : needs && !local ? '<button class="coach-primary coach-full" data-s71-action="external">' + (u.stageStarted ? "Resume with external recording" : "Start with external recording") + "</button>" : '<button class="coach-primary coach-full" data-s71-action="start">' + (u.stageStarted ? "Resume stage" : "Start stage") + "</button>") + "</div>";
        if (!running)
          h += '<details class="s71-reference"><summary>Reference / practice options</summary>' + (0, ports.v7Arrangement)(x) + '<p class="coach-small">Suggested patterns, not a transcription. Recording timestamps are approximate.</p>' + (needs && local ? '<button class="coach-secondary coach-full" data-s71-action="external">Use external recording instead</button>' : "") + (a ? '<button class="coach-secondary coach-full" data-coach-discard="1">Discard unfinished practice</button>' : '<button class="coach-secondary coach-full" data-v61-home>Back to Today</button>') + "</details>";
        return h;
      },
      legacyMediaUI(t, a) {
        let p = ports.document.getElementById("v7MediaPanel"), v = (0, ports.s71media)(), u = a?.s71, m = t ? (0, ports.s71Mode)(t, u?.index || 0) : "", show = (0, ports.s71song)(t) && ports.v61View === "today" && (ports.v61Focus || a) && (!a || a.day === (0, ports.crISO)()) && (0, ports.s71UsesMedia)(m) && u?.phase !== "review", running = a?.status === "running" || a?.status === "countin";
        if (!show) {
          p.hidden = true;
          p.style.display = "none";
          (0, ports.s71PauseMedia)();
          return;
        }
        if (ports.v7MediaSong !== t.libraryIndex) {
          (0, ports.s71PauseMedia)();
          if (ports.v7MediaURL) ports.URL.revokeObjectURL(ports.v7MediaURL);
          ports.v7MediaURL = null;
          v.removeAttribute("src");
          ports.document.getElementById("v7MediaFile").value = "";
          ports.v7MediaSong = t.libraryIndex;
        }
        p.hidden = running;
        p.style.display = running ? "none" : "";
        p.querySelector(".coach-overline").textContent = "Recording setup";
        p.querySelector("label").hidden = running;
        v.controls = false;
        v.hidden = !ports.v7MediaURL;
        v.style.display = ports.v7MediaURL ? "block" : "none";
        v.style.maxHeight = "100px";
        let expected = ports.V7_SONGS[t.libraryIndex].source_duration_seconds, diff = v.duration && ports.Math.abs(v.duration - expected) > 8;
        ports.document.getElementById("v7MediaNote").textContent = ports.v7MediaURL ? diff ? "Duration differs from the analysed recording; timestamp cues may not match. Select the original version." : "Recording selected \xB7 private local playback." : "Select the matching recording once. Private, local playback; no upload.";
      },
      guideWrapper(s71GuideBase, t, full) {
        if ((0, ports.s71song)(t))
          return '<p class="coach-small">' + t.v7Stages.length + " guided stages \xB7 " + (0, ports.fmt)(t.seconds) + " \xB7 review pauses</p>";
        return s71GuideBase(t, full);
      },
      syncMedia() {
        let a = (0, ports.crActive)(), t = a?.task || (ports.v61Focus ? (0, ports.crCurrent)() : null);
        (0, ports.s71MediaUI)(t, a);
      },
      todayWrapper(s71TodayBase) {
        s71TodayBase();
        let a = (0, ports.crActive)(), t = a?.task || (ports.v61Focus ? (0, ports.crCurrent)() : null), active = (0, ports.s71song)(t) && ports.v61View === "today" && (ports.v61Focus || a) && (!a || a.day === (0, ports.crISO)());
        ports.document.body.classList.toggle("s71-song", !!active);
        if (!active) return;
        let p = ports.document.getElementById("coachPractice");
        if (!p) return;
        p.innerHTML = (0, ports.s71Card)(t, a);
        (0, ports.s71MediaUI)(t, a);
        if (a) (0, ports.s71Clock)(a);
      },
      displayWrapper(s71DisplayBase) {
        let a = (0, ports.crActive)();
        if ((0, ports.s71song)(a?.task)) {
          if (a.s71) (0, ports.s71Clock)(a);
          return;
        }
        s71DisplayBase();
      },
      unmatchedCueWrapper(p72CueBase, t, u) {
        if (u.mediaMode === "youtube" && !u.timingMatched && (0, ports.s71Mode)(t, u.index) === "record")
          return {
            key: "unverified",
            html: "<h3>Listen and respond</h3><p>Online recording timing has not been matched to the analysed arrangement. Follow the music independently.</p>"
          };
        return p72CueBase(t, u);
      },
      youtubeCardWrapper(p72CardBase, t, a) {
        let h = p72CardBase(t, a), u = a?.s71;
        if (ports.p72.source === "youtube" && (0, ports.s71UsesMedia)((0, ports.s71Mode)(t, u?.index || 0)) && a?.status !== "running" && u?.phase !== "review") {
          h = h.replace(
            /<button class="coach-primary coach-full" data-s71-action="external">[^<]*<\/button>/,
            '<button class="coach-primary coach-full" data-s71-action="start">Start / resume stage</button>'
          );
          h = h.replace(
            /<p class="coach-small">(?:Choose your recording above for automatic cues\.|Local recording selected\.)[^<]*<\/p>/,
            '<p class="coach-small">Load the matching recording above. Start plays from the saved position.</p>'
          );
        }
        return h;
      },
      mixedCorrectionCueWrapper(p72CorrectCue, t, u) {
        if ((0, ports.s71Mode)(t, u.index) !== "correct") return p72CorrectCue(t, u);
        let issue = (0, ports.l72Issue)(u);
        if (issue)
          return p72CorrectCue(
            t,
            Object.assign({}, u, { reviews: [{ rating: "some", issues: [issue] }] })
          );
        void Object.assign({}, t);
        let x = ports.V7_SONGS[t.libraryIndex], sch = u.schedule, bi = ports.Math.max(0, u.beat || 0), k = sch.keys[ports.Math.min(ports.Math.floor(bi / sch.blockBeats), sch.keys.length - 1)], holds = sch.holds || sch.loop.map(() => sch.beatsPerChord), w = bi % holds.reduce((a, b) => a + b, 0), j = 0;
        while (j < holds.length - 1 && w >= holds[j]) w -= holds[j++];
        return {
          key: "mixed:" + k + ":" + j,
          pattern: k,
          html: "<h3>" + ports.S71_NAMES[k] + "</h3>" + (0, ports.s71Grid)(x, k) + '<p class="s71-phrase">' + (0, ports.crEsc)(sch.loop[j]) + " \u2192 " + (0, ports.crEsc)(sch.loop[(j + 1) % sch.loop.length]) + "</p><p>Mixed rhythm consolidation</p>"
        };
      },
      guidanceTools(t, u, mode) {
        let keys2 = t.libraryIndex === 5 ? ["A", "B"] : ["A", "B", "C"];
        return '<div class="u731-tools"><label class="coach-label">Rhythm guidance<select data-u731-mode><option value="auto" ' + (mode === "auto" ? "selected" : "") + (!u.timingMatched ? " disabled" : "") + '>Automatic \xB7 approximate section map</option><option value="manual" ' + (mode === "manual" ? "selected" : "") + '>Manual rhythm reference</option><option value="independent" ' + (mode === "independent" ? "selected" : "") + ">Independent listening</option></select></label>" + (mode === "manual" ? '<div class="coach-actions">' + keys2.map(
          (k) => '<button type="button" class="coach-secondary" data-u731-pattern="' + k + '" aria-pressed="' + ((u.manualPattern || "B") === k) + '">Pattern ' + k + "</button>"
        ).join("") + "</div>" : "") + '<button type="button" class="coach-secondary coach-full" data-u731-mark>Mark difficulty at video position</button><p class="coach-small" id="u731Marks">' + (u.difficultyMarks?.length || 0) + " marked \xB7 describe during review</p></div>";
      },
      manualCueWrapper(u731Cue, t, u) {
        let m = (0, ports.s71Mode)(t, u.index);
        if (m === "rhythm") {
          let q2 = u731Cue(t, u), x2 = ports.V7_SONGS[t.libraryIndex], k2 = u.prepPattern;
          if (k2 && (t.libraryIndex !== 5 || k2 !== "C")) {
            let c = u.schedule.loop[0];
            q2 = {
              key: "prep:" + k2,
              pattern: k2,
              html: "<h3>" + ports.S71_NAMES[k2] + "</h3>" + (0, ports.s71Grid)(x2, k2) + '<p class="s71-phrase">' + (0, ports.crEsc)(c) + " \xB7 one chord or muted strings</p>"
            };
          }
          return {
            ...q2,
            html: q2.html + '<p class="coach-small">Keep a steady pulse. Learn each pattern alone; use fuller only when comfortable.</p><div class="coach-actions">' + (t.libraryIndex === 5 ? ["A", "B"] : ["A", "B", "C"]).map(
              (k3) => '<button type="button" class="coach-secondary" data-u731-prep="' + k3 + '">' + ports.S71_NAMES[k3] + "</button>"
            ).join("") + "</div>"
          };
        }
        if (m !== "record") return u731Cue(t, u);
        let mode = (0, ports.u731Mode)(u), x = ports.V7_SONGS[t.libraryIndex], k = u.manualPattern || "B";
        if (t.libraryIndex === 5 && k === "C") k = "B";
        let tools = (0, ports.u731Tools)(t, u, mode);
        if (mode === "independent")
          return {
            key: "u731-independent",
            html: "<h3>Independent accompaniment</h3><p>Follow the musicians by ear.</p>" + tools
          };
        if (mode === "manual")
          return {
            key: "u731-manual:" + k,
            pattern: k,
            html: "<h3>" + ports.S71_NAMES[k] + '</h3><p class="coach-small">Manual reference \xB7 not synchronized to the recording. Listen for stops and unfamiliar chords.</p>' + (0, ports.s71Grid)(x, k) + tools
          };
        let q = u731Cue(t, u);
        return {
          ...q,
          key: "u731-auto:" + q.key,
          html: '<p class="coach-small">Approximate section timing \xB7 not beat-verified.</p>' + q.html + tools
        };
      },
      videoStatusWrapper(u731Status, t, a) {
        u731Status(t, a);
        if ((0, ports.s71song)(t) && a?.status === "running" && ports.p72.source === "local" && ports.p72File.files?.[0]?.type?.startsWith("video/")) {
          ports.p72Panel.hidden = false;
          ports.p72Panel.style.display = "";
          ports.p72V.hidden = false;
          ports.p72V.style.display = "block";
        }
        if ((0, ports.s71song)(t) && (0, ports.s71Mode)(t, a?.s71?.index || 0) === "record" && a?.status !== "running" && !["review", "result"].includes(a?.s71?.phase)) {
          (0, ports.p72El)("p72Match").hidden = false;
          let lab = (0, ports.p72El)("p72Match");
          lab.title = "Confirm this exact analysed arrangement and alignment; approximate timing only.";
        }
      },
      markedReviewWrapper(u731ReviewHTML, a) {
        let h = u731ReviewHTML(a), marks = a.s71.difficultyMarks || [];
        if (marks.length)
          h = h.replace(
            '<form id="s71Review">',
            '<form id="s71Review"><details class="coach-details" open><summary>Marked recording positions</summary>' + marks.map(
              (z, i) => '<label class="coach-label">' + (0, ports.fmt)(ports.Math.floor(z.mediaTime)) + " (" + (0, ports.crEsc)(z.pattern || z.mode) + ')<select data-u731-reason="' + i + '"><option value="">Not specified</option>' + [
                "Cue too early",
                "Cue too late",
                "Pattern too difficult",
                "Pattern unsuitable",
                "Chord guidance",
                "Other"
              ].map(
                (k) => "<option " + (a.s71.draft?.markReasons?.[i] === k ? "selected" : "") + ">" + k + "</option>"
              ).join("") + "</select></label>"
            ).join("") + '<p class="coach-small">Add details in the observation below. A mark is evidence for review, not an automatic timeline correction.</p></details>'
          );
        return h;
      },
      matchStatusWrapper(u733Status, t, a) {
        u733Status(t, a);
        if (!(0, ports.s71song)(t) || !(0, ports.s71UsesMedia)((0, ports.s71Mode)(t, a?.s71?.index || 0)) || ports.p72Panel.hidden)
          return;
        let duration;
        try {
          duration = ports.p72.source === "youtube" ? Number(ports.p72.yt?.getDuration?.()) : ports.p72V.duration;
        } catch (e) {
          duration = NaN;
        }
        let matched = (0, ports.u733Match)(t, (0, ports.p72Identity)(), duration);
        ports.p72.matched = matched;
        (0, ports.p72El)("p72Confirm").checked = matched;
        (0, ports.p72El)("p72Match").hidden = true;
        let msg = (0, ports.p72El)("v7MediaNote");
        if (msg)
          msg.textContent = matched ? "Recording identified \xB7 approximate section cues only. Beat alignment not verified." : "Recording timing not matched. Manual rhythm reference available. Beat guidance disabled.";
      },
      recordCue(t, u) {
        let x = ports.V7_SONGS[t.libraryIndex], pos = ports.Math.max(0, u.mediaPos || 0), bv = (0, ports.u733OnlineBV)(t, u);
        let c = (0, ports.s71Cue)(t, pos), next = (0, ports.s71NextCue)(t, pos);
        if (bv) {
          if (pos >= 477) {
            c = (0, ports.s71Cue)(t, 477.02);
            c = { ...c, rest: false };
            next = null;
          } else if (next?.at >= 500) next = null;
        } else if (t.libraryIndex === 1 && u.mediaMode === "local" && pos >= 500 && pos < 519) {
          return {
            key: "u731-auto:capture-pause",
            pattern: "rest",
            html: "<h3>Screen-recording interruption</h3><p>Recorded player pause, not a musical stop. Wait or seek past the interruption.</p>" + (0, ports.u731Tools)(t, u, "auto")
          };
        }
        let label = bv ? "Approximate YouTube section map \xB7 screen-recording pause removed" : "Approximate section timing";
        return {
          key: "u731-auto:r" + c.i + ":" + c.k + ":" + c.rest + ":" + c.level,
          pattern: c.rest ? "rest" : c.k,
          html: '<p class="coach-small">' + label + ' \xB7 beats not verified.</p><div class="s71-section">' + (0, ports.crEsc)(c.s.name) + "</div><h3>" + (c.rest ? "Listen \xB7 do not strum" : ports.S71_NAMES[c.k]) + "</h3>" + (c.rest ? "" : '<div class="s71-intensity">Suggested intensity ' + c.level + "/5</div>" + (0, ports.s71Grid)(x, c.k)) + '<p class="s71-phrase">' + (0, ports.crEsc)(c.phrase) + "</p>" + (next ? '<p class="s71-next">Approx. next cue: ' + (0, ports.fmt)(ports.Math.round(next.at)) + " \xB7 " + (next.c.rest ? "Listen" : ports.S71_NAMES[next.c.k]) + "</p>" : "") + (0, ports.u731Tools)(t, u, "auto")
        };
      },
      verifiedCueWrapper(u733Cue, t, u) {
        let m = (0, ports.s71Mode)(t, u.index);
        if (m === "rhythm") {
          let q2 = u733Cue(t, u);
          return {
            ...q2,
            key: q2.key + ":" + u.schedule.bpm,
            html: '<p class="coach-small">Preparation tempo: ' + u.schedule.bpm + " BPM</p>" + (u.schedule.u733Prep ? '<p class="coach-notice">' + (0, ports.crEsc)(u.schedule.u733Prep) + "</p>" : "") + q2.html
          };
        }
        if (m === "record" && (0, ports.u731Mode)(u) === "auto")
          return (0, ports.u733RecordCue)(t, u);
        if (m !== "correct") return u733Cue(t, u);
        let q = (0, ports.u733EnsureCorrection)(t, u), c = q.correction733;
        if (!c) return u733Cue(t, u);
        let b = ports.Math.max(0, u.beat || 0), block = ports.Math.floor(b / 8), k = c.issue === "Pattern changes" || c.issue === "None reported" ? block % 2 ? "B" : "A" : q.keys[0], intensity = c.issue === "Dynamics" ? block % 2 ? 4 : 2 : k === "A" ? 1 : k === "B" ? 2 : 3, idx = q.loop.length === 2 ? ports.Math.floor(b / 4) % 2 : 0;
        const skipped = c.issue === "Skipped strokes / silent beats";
        const rhythm = skipped ? block % 2 ? "skip-beats" : "skip-strokes" : null;
        const grid = skipped ? '<div class="s71-strokes">' + rhythmPatterns[rhythm].flatMap(
          (cell, i) => [...cell].map(
            (stroke, j) => '<span data-s71-beat="' + i + '"><small>' + (j ? "&amp;" : i + 1) + "</small><b>" + stroke + "</b></span>"
          )
        ).join("") + "</div>" : (0, ports.s71Grid)(ports.V7_SONGS[t.libraryIndex], k);
        return {
          key: "correct733:" + k + ":" + idx + ":" + intensity + (rhythm ? ":" + rhythm : ""),
          pattern: k,
          html: '<p class="coach-small">Target: ' + (0, ports.crEsc)(c.issue) + " \xB7 " + q.bpm + " BPM</p><h3>" + (skipped ? "Silent movement \xB7 keep the pulse" : c.issue === "Picking / string selection" ? "Picking isolation" : ports.S71_NAMES[k]) + '</h3><p class="s71-intensity">Intensity ' + intensity + "/5</p>" + (c.issue === "Picking / string selection" ? '<p class="coach-small">Alternate pick \xB7 two adjacent intended strings</p>' : grid) + (c.target ? '<p class="coach-small">' + ports.crEsc(targetLabel(c.target)) + "</p>" : "") + '<p class="s71-phrase">' + (0, ports.crEsc)(q.loop[idx]) + (q.loop.length > 1 ? " \u2192 " + (0, ports.crEsc)(q.loop[(idx + 1) % 2]) : " \xB7 one chord or muted strings") + "</p><p>" + (0, ports.crEsc)(c.note) + "</p>"
        };
      },
      verifiedClockWrapper(u733Clock, a) {
        u733Clock(a);
        let u = a.s71;
        if ((0, ports.s71Mode)(a.task, u.index) !== "record") return;
        let box = ports.document.getElementById("s71Cue"), beat = (0, ports.u731Mode)(u) === "auto" ? (0, ports.u733BeatAt)(a.task, u) : null;
        box?.querySelectorAll("[data-s71-beat]").forEach(
          (e) => e.classList.toggle("lit", beat !== null && Number(e.dataset.s71Beat) === beat - 1)
        );
      },
      handsFreeCueWrapper(t737Cue, t, u) {
        let m = (0, ports.s71Mode)(t, u.index);
        if (m === "earDrill")
          return {
            key: "independent-loop737",
            html: '<h3>Independent chord-loop practice</h3><p class="s71-phrase">' + (0, ports.crEsc)(
              u.schedule.loop.map(
                (c, i) => c + " (" + (u.schedule.holds?.[i] || u.schedule.beatsPerChord || 4) + " beats)"
              ).join(" \u2192 ")
            ) + "</p><p>" + (0, ports.crEsc)((0, ports.t737Short)(t, u.index)) + "</p>"
          };
        if (m === "reflect")
          return {
            key: "reflect737",
            html: "<h3>Hands-free reflection</h3><p>" + (0, ports.crEsc)((0, ports.t737Short)(t, u.index)) + "</p>"
          };
        return t737Cue(t, u);
      },
      coverageReviewWrapper(t737SongReview, a) {
        let h = t737SongReview(a);
        const coverage = songCoverage(
          a,
          (task, identity, duration) => (0, ports.u733Match)(task, identity, duration)
        );
        h = h.replace(
          '<form id="s71Review">',
          '<form id="s71Review"><div data-gt-song-evidence class="coach-notice"><strong>Playback coverage: ' + ports.crEsc(coverage.status) + "</strong><p>" + ports.crEsc(coverage.reason) + "</p><p>Playing or listening result: your own report, not independently scored. Recording coverage is not guitar mastery.</p></div>"
        );
        if (!(0, ports.t737Pass)(a))
          h = h.replace(
            /<label class="coach-check"><input type="checkbox" name="s71run"[^>]*>[^<]*<\/label>/,
            '<p class="coach-small">Recording coverage or identity not verified \u2014 practice only, not a recording pass.</p>'
          );
        return h;
      },
      handsFreeReviewWrapper(t737SongReview2, a) {
        let h = t737SongReview2(a), mode = (0, ports.s71Mode)(a.task, a.s71.index);
        if (["listen", "reflect"].includes(mode)) {
          h = h.replace(
            /<label class="coach-label">Hand condition<select name="s71hand">[\s\S]*?<\/select><\/label>/,
            '<input type="hidden" name="s71hand" value="unknown">'
          ).replace(
            "How did it go?",
            mode === "listen" ? "Could you hear the familiar return?" : "Could you identify a difficult phrase and plan the re-entry?"
          );
        }
        return h;
      },
      handsFreeCardWrapper(t737SongCard, t, a) {
        let h = t737SongCard(t, a), mode = (0, ports.s71Mode)(t, a?.s71?.index || 0);
        if (mode === "earDrill")
          h = h.replace(
            /(<p class="coach-sub">Stage \d+\/\d+ · )[^<]+/,
            "$1Independent chord-loop practice"
          );
        if ((0, ports.s71UsesMedia)(mode) && !["review", "result"].includes(a?.s71?.phase) && a?.status !== "running")
          h += '<p class="coach-small">Use the assigned in-app player or local recording. Switching to another app pauses tracked practice. External playback is a foreground-only estimate, never a verified recording pass.</p>';
        return h;
      }
    };
  }

  // src/media/song-practice.mjs
  function createSongPractice(ports) {
    return {
      ...createSongGuidance(ports),
      ...createSongWorkflow(ports),
      ...createSongReview(ports),
      ...createSongView(ports)
    };
  }

  // src/media/listening-workflow.mjs
  function createListeningWorkflow(ports, generated2) {
    return {
      stages(t) {
        return t.seconds >= 360 ? [120, 120, t.seconds - 240] : t.seconds >= 300 ? [120, 120, t.seconds - 240] : [t.seconds];
      },
      initialize(a) {
        return a.l72 || (a.l72 = {
          index: 0,
          left: (hasQuestionSet(a.task) ? questionTask(a.task).seconds : (0, ports.l72Stages)(a.task)[0]) * 1e3,
          ...hasQuestionSet(a.task) ? { questionStartMs: 0 } : {},
          actualMs: 0,
          phase: "ready",
          reviews: [],
          draft: {},
          mediaPos: a.task.listening.start || 0,
          source: null,
          hintUsed: true
        });
      },
      start() {
        let a = (0, ports.crActive)(), t = a?.task || (0, ports.crCurrent)();
        if (t?.allocationRest) return;
        if (!(0, ports.l72Is)(t) || !(0, ports.p72Ready)())
          return (0, ports.flashToast)(
            "Recording not ready",
            "Load YouTube or choose a local file first."
          );
        if (a && (a.day !== (0, ports.crISO)() || a.status === "running" || ["review", "result"].includes(a.l72?.phase)))
          return;
        const hadActive = !!a;
        const finite2 = isGenerated(t);
        const before = finite2 ? (0, ports.crCopy)(ports.state) : null;
        if (!a) {
          if ((0, ports.runningTimerId)() || (0, ports.pendingUnloggedTimerId)()) return;
          let id2 = "l72-" + ports.Date.now() + "-" + ports.Math.random().toString(36).slice(2);
          a = ports.state.coach.active = {
            id: id2,
            task: t,
            day: (0, ports.crISO)(),
            status: "paused",
            remainingMs: t.seconds * 1e3,
            createdAt: ports.Date.now(),
            started: false
          };
        }
        let u = (0, ports.l72Init)(a), ident = (0, ports.p72Identity)();
        const required = finite2 ? u.left : Math.max(0, a.task.seconds * 1e3 - u.actualMs);
        if (!canSpendSubdivision(ports.state, (0, ports.crISO)(), void 0, a, required)) {
          if (finite2 && !before.coach.active) ports.state = before;
          else if (!finite2 && !hadActive) ports.state.coach.active = null;
          (0, ports.flashToast)(
            "Subdivision limit",
            "Choose another eligible lesson or rest. No additional subdivision time is available."
          );
          (0, ports.crRenderToday)();
          return;
        }
        if (finite2) {
          t = activeSample(a);
          if (hasQuestionSet(a.task) && (!validQuestionSet(a.task) || !Number.isInteger(u.index) || u.index < 0 || u.index >= 5 || u.reviews.length !== u.index || !Number.isFinite(u.questionStartMs) || u.questionStartMs > u.actualMs)) {
            invalidate(a, "unverified-question-set");
            return (0, ports.l72Finish)("unverified-question-set");
          }
          if (!generated2.source(a)) {
            if (!before.coach.active) ports.state = before;
            return (0, ports.flashToast)("Audio not ready", "Load the same generated lesson.");
          }
          if (!u.assessment) {
            if (!hasQuestionSet(a.task) && (a.started || u.actualMs > 0) || hasQuestionSet(a.task) && u.actualMs !== u.questionStartMs || u.mediaPos !== 0) {
              invalidate(a, "legacy-attempt");
              return (0, ports.l72Finish)("legacy-attempt");
            }
            u.assessment = newEvidence(a);
          }
          if (!evidenceMatches(t, u.assessment) || u.assessment.attemptId !== a.id || u.assessment.status !== "pending" || u.mediaPos !== playbackFrontier(u.assessment) / 1e3) {
            invalidate(a, "unverified-resume");
            return (0, ports.l72Finish)("unverified-resume");
          }
        }
        if (u.source && !(0, ports.p72IdentityEqual)(u.source, ident))
          return (0, ports.flashToast)(
            "Different recording",
            "Reselect the same recording or discard unfinished assessment."
          );
        u.source = ident;
        u.phase = "playing";
        u.waitSince = ports.Date.now();
        a.status = "running";
        a.started = true;
        (0, ports.stopMetro)();
        ports.coachTickAt = ports.performance.now();
        if (!finite2)
          (0, ports.p72Play)(u.mediaPos).catch(() => (0, ports.l72Pause)("Playback failed."));
        (0, ports.crTimerFlags)(a);
        (0, ports.crSetMetroLock)();
        const saved = (0, ports.l72Save)();
        if (finite2) {
          if (!saved) {
            ports.state = before;
            const restored = (0, ports.crActive)();
            if (restored) (0, ports.crTimerFlags)(restored);
            else delete ports.timers.coach;
            (0, ports.crSetMetroLock)();
            (0, ports.crRenderToday)();
            return;
          }
          const ticket = generated2.begin(a);
          const failed = () => {
            if (!generated2.owns(ticket)) return;
            invalidate(a, "playback-failed");
            (0, ports.l72Finish)("playback-failed");
          };
          try {
            Promise.resolve((0, ports.p72Play)(u.mediaPos)).catch(failed);
          } catch (err) {
            failed();
            return;
          }
        }
        if (finite2 && a.status !== "running") return;
        (0, ports.wakeAcquire)();
        (0, ports.crRenderToday)();
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = (0, ports.setInterval)(ports.crTick, 100);
      },
      pause(why) {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || ["review", "result"].includes(a.l72?.phase)) return false;
        if (isGenerated(a.task)) {
          if (a.status !== "running") return false;
          generated2.flush(a);
          if (["review", "result"].includes(a.l72.phase)) return true;
          generated2.stop();
          if (a.l72.assessment) a.l72.assessment.interruptions++;
        }
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = null;
        (0, ports.p72Pause)();
        (0, ports.stopMetro)();
        a.status = "paused";
        a.l72.phase = "ready";
        (0, ports.crTimerFlags)(a);
        (0, ports.l72Save)();
        (0, ports.wakeReleaseIfIdle)();
        (0, ports.crRenderToday)();
        if (why) (0, ports.flashToast)("Listening paused", why);
        return true;
      },
      end() {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || a.status !== "running") return;
        if (isGenerated(a.task)) return generated2.tick(a);
        if (a.l72.left <= 1) return (0, ports.l72Finish)("recording-ended");
        a.l72.mediaPos = a.task.listening.start || 0;
        return (0, ports.l72Pause)(
          "Recording ended before stage completion. Resume to replay the recording and finish the remaining time."
        );
      },
      finish(reason) {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || a.l72.phase === "review" || isGenerated(a.task) && a.l72.phase === "result")
          return;
        if (isGenerated(a.task)) {
          generated2.stop();
          const e = a.l72.assessment;
          if (!validEvidence(activeSample(a), e)) {
            if (e?.status !== "invalid") invalidate(a, reason);
          }
        }
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = null;
        (0, ports.p72Pause)();
        (0, ports.stopMetro)();
        a.status = "paused";
        a.l72.phase = "review";
        a.l72.reason = reason;
        (0, ports.crTimerFlags)(a);
        (0, ports.l72Save)();
        (0, ports.wakeReleaseIfIdle)();
        (0, ports.crRenderToday)();
      },
      pauseWrapper(l72PauseBase, w) {
        return (0, ports.l72Is)((0, ports.crActive)()?.task) ? (0, ports.l72Pause)(w) : l72PauseBase(w);
      },
      beginWrapper(l72BeginBase) {
        return (0, ports.l72Is)((0, ports.crActive)()?.task || (0, ports.crCurrent)()) ? (0, ports.l72Start)() : l72BeginBase();
      },
      restoreWrapper(l72RestoreBase) {
        const prior = (0, ports.crActive)();
        const wasRunning = prior?.status === "running";
        l72RestoreBase();
        let a = (0, ports.crActive)();
        if ((0, ports.l72Is)(a?.task)) {
          let u = (0, ports.l72Init)(a);
          if (isGenerated(a.task) && !(hasQuestionSet(a.task) && validQuestionSet(a.task) && !wasRunning && u.phase === "ready" && !u.assessment && u.mediaPos === 0 && u.actualMs === u.questionStartMs && u.reviews.length === u.index && u.index >= 0 && u.index < 5) && (a.started || u.assessment || u.actualMs > 0 || ["review", "result", "playing"].includes(u.phase))) {
            generated2.stop();
            const e = u.assessment;
            if (!evidenceMatches(activeSample(a), e) || e.attemptId !== a.id || (wasRunning || u.phase === "playing") && !["review", "result"].includes(u.phase) || e.status === "pending" && (u.mediaPos !== playbackFrontier(e) / 1e3 || ["review", "result"].includes(u.phase)) || e.status !== "pending" && !["review", "result"].includes(u.phase) || !["pending", "valid", "invalid"].includes(e.status) || e.status === "valid" && !validEvidence(activeSample(a), e)) {
              invalidate(
                a,
                wasRunning || u.phase === "playing" ? "reload-during-playback" : "legacy-or-unverified-attempt"
              );
              u.phase = "review";
              if (!hasQuestionSet(a.task) && (u.reviews.length || u.grade))
                u.priorAssessmentReview = {
                  reviews: (0, ports.crCopy)(u.reviews),
                  grade: u.grade || null
                };
              u.draft = {};
              if (!hasQuestionSet(a.task)) u.reviews = [];
              delete u.grade;
            }
          }
          if (!["review", "result"].includes(u.phase)) u.phase = "ready";
          a.status = "paused";
          (0, ports.crTimerFlags)(a);
          (0, ports.l72Save)();
        }
      },
      discardWrapper(l72DiscardBase) {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task)) return l72DiscardBase();
        if (!(0, ports.confirm)(
          "Discard unfinished listening? Reviews are archived, not marked complete."
        ))
          return;
        if (a.status === "running" && a.task.allocationPolicy === 1) (0, ports.l72Pause)();
        if (isGenerated(a.task)) generated2.stop();
        (0, ports.l72Archive)(a, "discard");
        (0, ports.p72Pause)();
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = null;
        ports.state.coach.active = null;
        delete ports.timers.coach;
        (0, ports.crPersist)();
        (0, ports.crSetMetroLock)();
        (0, ports.crRenderAll)();
      },
      actionEvent(e) {
        let b = e.target.closest("[data-l72]");
        if (!b) return;
        if (b.dataset.l72 === "allocation-rest") {
          const a = (0, ports.crActive)(), t = a?.task || (0, ports.crCurrent)(), day2 = (0, ports.crISO)();
          if (!t?.allocationRest || a?.started || a && a.day !== day2 || (0, ports.runningTimerId)() || (0, ports.pendingUnloggedTimerId)())
            return;
          const signature2 = t.rawSignature || (0, ports.crSignature)(t);
          if (restMatches(ports.state, t, day2, signature2, t.planId)) return;
          const old = (0, ports.crCopy)(ports.state);
          const c = ports.state.coach;
          (c.allocationRests || (c.allocationRests = [])).push({
            day: day2,
            taskId: t.id,
            planId: t.planId,
            signature: signature2,
            plannedSecs: t.seconds,
            reason: t.correctionAllocationUnused ? "No eligible corrective practice; unused allocation" : "No useful eligible lesson",
            actualSecs: 0
          });
          c.active = null;
          if (!(0, ports.l72Save)()) {
            ports.state = old;
            (0, ports.crRenderToday)();
            return;
          }
          delete ports.timers.coach;
          (0, ports.crSetMetroLock)();
          (0, ports.crRenderAll)();
          return;
        }
        if (b.dataset.l72 === "start") (0, ports.l72Start)();
        if (b.dataset.l72 === "pause") (0, ports.l72Pause)();
        if (b.dataset.l72 === "review") (0, ports.l72Review)();
        if (b.dataset.l72 === "complete") (0, ports.l72Complete)();
        if (["replay", "hint"].includes(b.dataset.l72)) {
          const a = (0, ports.crActive)();
          const u = a?.l72, assessment = u?.assessment;
          if (!isGenerated(a?.task) || a.day !== (0, ports.crISO)() || a.status !== "paused" || u.phase !== "review" || !validEvidence(activeSample(a), assessment) || assessment.version !== 2 || assessment.attemptId !== a.id)
            return;
          const replay = b.dataset.l72 === "replay";
          if (replay ? assessment.replayCount !== 0 : assessment.hintUsed) return;
          if (replay && !canSpendSubdivision(
            ports.state,
            a.day,
            void 0,
            a,
            assessment.endMs - assessment.blindStartMs
          )) {
            (0, ports.flashToast)(
              "Subdivision limit",
              "Replay would exceed the daily budget. Submit your answer or choose unsure."
            );
            return;
          }
          const old = (0, ports.crCopy)(ports.state);
          u.draft = (0, ports.l72Read)();
          assessment.independent = false;
          if (replay) {
            assessment.replayCount = 1;
            assessment.replayStatus = "pending";
            assessment.replayCoveredMs = assessment.blindStartMs;
            assessment.status = "pending";
            u.mediaPos = assessment.blindStartMs / 1e3;
            u.left = assessment.endMs - assessment.blindStartMs;
            a.remainingMs = u.left;
            u.phase = "ready";
            u.reason = null;
          } else {
            assessment.hintUsed = true;
            u.hintUsed = true;
          }
          const saved = (0, ports.l72Save)();
          if (!saved) ports.state = old;
          (0, ports.crTimerFlags)((0, ports.crActive)());
          (0, ports.crRenderToday)();
          if (saved && replay && (0, ports.p72Ready)()) (0, ports.l72Start)();
        }
        if (b.dataset.l72 === "retry") {
          const a = (0, ports.crActive)();
          if (!isGenerated(a?.task) || a.day !== (0, ports.crISO)() || a.l72?.phase !== "review" || a.l72.assessment?.status !== "invalid")
            return;
          if (!canSpendSubdivision(ports.state, a.day, void 0, a, activeSample(a).seconds * 1e3)) {
            (0, ports.flashToast)(
              "Subdivision limit",
              "Retake would exceed the daily budget. Continue unassessed."
            );
            return;
          }
          const old = (0, ports.crCopy)(ports.state);
          const u = a.l72;
          (u.assessmentHistory || (u.assessmentHistory = [])).push((0, ports.crCopy)(u.assessment));
          u.assessment = newEvidence(a, u.assessment.retries + 1);
          u.mediaPos = 0;
          u.left = u.assessment.endMs;
          a.remainingMs = u.left;
          u.phase = "ready";
          u.reason = null;
          if (!hasQuestionSet(a.task)) u.reviews = [];
          u.draft = {};
          delete u.grade;
          if (!(0, ports.l72Save)()) ports.state = old;
          (0, ports.crTimerFlags)((0, ports.crActive)());
          (0, ports.crRenderToday)();
        }
      },
      modeWrapper(l72ModeBase, m) {
        let a = (0, ports.crActive)();
        if ((0, ports.l72Is)(a?.task) && m !== (0, ports.crMode)()) {
          (0, ports.flashToast)(
            "Save or discard first",
            "Finish the listening review or discard with an archive before changing day mode. Use Stop for pain for safety."
          );
          return;
        }
        return l72ModeBase(m);
      },
      mediaError() {
        let a = (0, ports.crActive)();
        if ((0, ports.l72Is)(a?.task) && ports.p72.source === "local" && a.status === "running") {
          if (isGenerated(a.task)) {
            if (ports.p72V?.error) {
              invalidate(a, "media-error");
              (0, ports.l72Finish)("media-error");
            }
          } else (0, ports.l72Pause)("Recording could not be decoded.");
        }
      }
    };
  }

  // src/media/listening-review.mjs
  function createListeningReview(ports) {
    return {
      grade(t, reviews) {
        let r = t.listening.reference, ident = reviews[0]?.source;
        let matching = r && reviews.length && reviews.every((z) => (0, ports.p72IdentityEqual)(ident, z.source)) && (ident?.kind === "youtube" ? r.youtubeId === ident.videoId : ident?.kind === "local" && !!r.sha256 && r.sha256 === ident.sha256);
        if (!matching) return { status: "pending-reference", score: null, max: 0, coachPending: 100 };
        let a = reviews[0]?.answers || {}, b = reviews[1]?.answers || {}, score = 0, max = 0, parts = {};
        let candidates = [r, ...r.alternatives], best = null;
        for (let c of candidates) {
          let vals = {};
          if (a.bpm > 0) {
            let rel = ports.Math.abs(a.bpm - c.bpm) / c.bpm;
            vals.bpm = rel <= 0.05 ? 20 : rel <= 0.1 ? 10 : 0;
          }
          if (a.meter && a.meter !== "unsure") vals.meter = a.meter === c.meter ? 20 : 0;
          if (b.subdivision && b.subdivision !== "unsure")
            vals.subdivision = Number(b.subdivision) === c.subdivision ? 20 : 0;
          let s = Object.values(vals).reduce((n, v) => n + v, 0);
          if (!best || s > best.score)
            best = {
              score: s,
              parts: vals,
              expected: { bpm: c.bpm, meter: c.meter, subdivision: c.subdivision }
            };
        }
        parts = best.parts;
        score = best.score;
        max = Object.keys(parts).length * 20;
        return {
          status: max ? "provisional" : "unassessed",
          score: max ? score : null,
          max,
          parts,
          expected: best.expected,
          coachPending: 100 - max
        };
      },
      save() {
        try {
          (0, ports.crSafeSave)();
          return true;
        } catch (e) {
          (0, ports.flashToast)("Storage error", "Export backup and retry.");
          return false;
        }
      },
      readReview() {
        let r = (0, ports.p72El)("l72Review"), d = {};
        r?.querySelectorAll("input,textarea,select").forEach((e) => {
          d[e.name] = e.value.slice(0, 1e3);
        });
        return d;
      },
      review() {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || a.l72.phase !== "review") return;
        let u = a.l72;
        if (hasQuestionSet(a.task)) return thisQuestionReview(ports, a);
        let d = isGenerated(a.task) && (!validEvidence(a.task, u.assessment) || u.assessment.attemptId !== a.id) ? {} : (0, ports.l72Read)(), st = (0, ports.l72Stages)(a.task);
        if (d.bpm && (!Number.isFinite(+d.bpm) || +d.bpm < 20 || +d.bpm > 300)) {
          (0, ports.p72El)("l72Error").textContent = "Enter 20\u2013300 BPM or leave blank.";
          return;
        }
        if (d.beats && (!Number.isInteger(+d.beats) || +d.beats < 1 || +d.beats > 16)) {
          (0, ports.p72El)("l72Error").textContent = "Enter 1\u201316 main pulses or leave blank.";
          return;
        }
        u.draft = d;
        let old = (0, ports.crCopy)(ports.state);
        u.reviews.push({
          index: u.index,
          actualSecs: isGenerated(a.task) ? ports.Math.round(u.actualMs / 1e3) : ports.Math.round(st[u.index] - u.left / 1e3),
          source: u.source,
          answers: d,
          hintShown: isGenerated(a.task) && u.assessment?.version === 2 ? u.assessment.hintUsed : !!u.hintUsed,
          reason: u.reason,
          mediaPosition: u.mediaPos
        });
        if (isGenerated(a.task)) {
          if (u.assessment)
            u.assessment.independent = independentResponse(a.task, u.assessment, d.answer) && u.assessment.attemptId === a.id;
          u.reviews.at(-1).assessment = (0, ports.crCopy)(u.assessment || null);
        }
        if (u.index < st.length - 1) {
          u.index++;
          u.left = st[u.index] * 1e3;
          u.phase = "ready";
          u.draft = {};
          u.hintUsed = true;
          u.reason = null;
          let duration = ports.p72.source === "youtube" ? Number(ports.p72.yt?.getDuration?.()) : ports.p72V.duration;
          if (Number.isFinite(duration) && duration - u.mediaPos < 2)
            u.mediaPos = a.task.listening.start || 0;
          if (!(0, ports.l72Save)()) ports.state = old;
          (0, ports.crRenderToday)();
          return;
        }
        u.phase = "result";
        u.finishedAt = ports.Date.now();
        u.grade = (0, ports.l72Grade)(a.task, u.reviews);
        u.draft = {};
        if (!(0, ports.l72Save)()) ports.state = old;
        (0, ports.crRenderToday)();
      },
      complete() {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || a.l72?.phase !== "result") return;
        let u = a.l72, old = (0, ports.crCopy)(ports.state);
        try {
          let t = a.task, grade2 = hasQuestionSet(t) ? gradeQuestionSet(
            t,
            JSON.stringify(u.reviews.at(-1)?.assessment) === JSON.stringify(u.assessment) ? u.reviews : [],
            a.id
          ) : isGenerated(t) ? (0, ports.l72Grade)(
            t,
            validEvidence(t, u.assessment) && u.assessment.attemptId === a.id && JSON.stringify(u.reviews[0]?.assessment) === JSON.stringify(u.assessment) ? u.reviews : []
          ) : u.grade || (0, ports.l72Grade)(t, u.reviews), r = (0, ports.crCommit)(
            Object.assign({}, t, { seconds: ports.Math.round(u.actualMs / 1e3) }),
            {
              note: u.reviews.map((z) => z.answers.note).filter(Boolean).join(" | "),
              hand: "unknown"
            },
            u.finishedAt || ports.Date.now(),
            a.id
          );
          if (r.duplicate) {
            ports.state.coach.active = null;
            delete ports.timers.coach;
            ports.coachDraft = null;
            (0, ports.crSafeSave)();
            (0, ports.crSetMetroLock)();
            (0, ports.crRenderAll)();
            (0, ports.flashToast)(
              "Already resolved",
              "Prior result preserved. No additional credit."
            );
            return;
          }
          if (!r.entry) throw Error("No result");
          if (isGenerated(t)) {
            r.entry.assessmentEvidence = hasQuestionSet(t) ? {
              version: 3,
              attemptId: a.id,
              mode: t.module735.questionSet?.mode,
              startedAt: a.createdAt,
              independent: grade2.independent
            } : (0, ports.crCopy)(u.assessment || null);
            if (r.entry.assessmentEvidence)
              r.entry.assessmentEvidence.independent = grade2.independent === true;
            r.entry.assessmentActiveMs = u.actualMs;
            if (u.assessmentHistory)
              r.entry.assessmentHistory = (0, ports.crCopy)(u.assessmentHistory);
            if (u.priorAssessmentReview)
              r.entry.priorAssessmentReview = (0, ports.crCopy)(u.priorAssessmentReview);
            if (r.entry.module735) {
              r.entry.module735.correct = grade2.correct ?? null;
              r.entry.module735.reference = grade2.expected ?? null;
              if (grade2.status === "invalid-playback") r.entry.module735.answerSubmitted = "";
            }
          }
          Object.assign(r.entry, {
            ...t.allocationPolicy === 1 ? {
              allocationPolicy: 1,
              allocationActiveMs: u.actualMs,
              subdivisionDedicated: isDedicatedSubdivision(t),
              allocationTrack: activityTrack(t)
            } : {},
            listeningVersion: 1,
            listeningId: t.listening.id,
            listeningTitle: t.listening.title,
            plannedSecs: t.seconds,
            stageReviews: (0, ports.crCopy)(u.reviews),
            listeningGrade: grade2,
            meta: isGenerated(t) ? "Listening reviewed \xB7 " + grade2.status : grade2.status === "pending-reference" ? "Listening reviewed \xB7 answer key pending" : "Listening reviewed \xB7 provisional " + (grade2.score ?? "\u2014") + "/" + grade2.max
          });
          ports.state.coach.active = null;
          delete ports.timers.coach;
          ports.coachDraft = null;
          (0, ports.crSafeSave)();
          (0, ports.crSetMetroLock)();
          (0, ports.crRenderAll)();
          (0, ports.flashToast)("Listening saved", r.entry.meta);
        } catch (e) {
          ports.state = old;
          (0, ports.crTimerFlags)((0, ports.crActive)());
          (0, ports.crRenderToday)();
          (0, ports.flashToast)("Not saved", "Export backup and retry.");
        }
      },
      doneWrapper(l72DoneBase, t) {
        const day2 = (0, ports.todayKey)(), key = (0, ports.crSignature)(t), planId = planForDay(ports.state.coach, day2)?.id || "fallback";
        return l72DoneBase(t) || restMatches(ports.state, t, day2, key, planId) || ports.state.log.some((e) => e.listeningVersion === 1 && matchesSlot(e, t, day2, planId, key));
      },
      archive(a, reason, deferSave = false) {
        if (!(0, ports.l72Is)(a?.task) || !a.l72) return;
        let c = (0, ports.crEnsure)();
        c.listeningArchive = c.listeningArchive || [];
        if (!c.listeningArchive.some((x) => x.id === a.id))
          c.listeningArchive.push({
            id: a.id,
            day: a.day,
            assignment: a.task.listening.id,
            reason,
            reviews: (0, ports.crCopy)(a.l72.reviews),
            draft: (0, ports.crCopy)(a.l72.draft),
            actualMs: a.l72.actualMs,
            ...a.task.allocationPolicy === 1 ? {
              allocationTrack: activityTrack(a.task),
              subdivisionDedicated: isDedicatedSubdivision(a.task)
            } : {},
            ...isGenerated(a.task) ? {
              assessment: (0, ports.crCopy)(a.l72.assessment || null),
              assessmentHistory: (0, ports.crCopy)(a.l72.assessmentHistory || []),
              ...hasQuestionSet(a.task) ? {
                questionSet: (0, ports.crCopy)(a.task.module735.questionSet),
                questionTrack: a.task.module735.track,
                questionLesson: a.task.module735.lesson,
                questionArchivedAt: ports.Date.now()
              } : {},
              priorAssessmentReview: (0, ports.crCopy)(a.l72.priorAssessmentReview || null)
            } : {}
          });
        if (!deferSave) (0, ports.l72Save)();
      },
      draftEvent(e) {
        let a = (0, ports.crActive)();
        if ((0, ports.l72Is)(a?.task) && a.l72?.phase === "review" && e.target.closest("#l72Review")) {
          a.l72.draft = (0, ports.l72Read)();
          (0, ports.l72Save)();
        }
      },
      hintEvent(e) {
        if (e.target.id === "l72Hint" && e.target.open) {
          let a = (0, ports.crActive)();
          if ((0, ports.l72Is)(a?.task)) {
            a.l72.hintUsed = true;
            (0, ports.l72Save)();
          }
        }
      },
      tapEvent(e) {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || a.l72.index !== 0 || a.l72.phase === "result") return;
        let tap = e.target.closest("[data-u731-tap]"), reset = e.target.closest("[data-u731-tap-reset]");
        if (!tap && !reset) return;
        let u = a.l72, el = ports.document.getElementById("u731Tap"), f = ports.document.querySelector("#l72Review [name=bpm]");
        if (ports.u731TapSession !== a.id) {
          ports.u731Taps = [];
          ports.u731TapSession = a.id;
        }
        if (reset) {
          ports.u731Taps = [];
          delete u.tapEstimate;
          if (f) {
            f.value = "";
            f.dispatchEvent(new ports.Event("input", { bubbles: true }));
          }
          if (el) el.textContent = "Tap at least 4 times.";
          (0, ports.l72Save)();
          return;
        }
        let n = ports.performance.now();
        if (ports.u731Taps.length && n - ports.u731Taps.at(-1) > 3e3) ports.u731Taps = [];
        ports.u731Taps.push(n);
        ports.u731Taps = ports.u731Taps.slice(-12);
        if (ports.u731Taps.length >= 4) {
          let b = ports.Math.round(6e4 * (ports.u731Taps.length - 1) / (n - ports.u731Taps[0]));
          if (b >= 20 && b <= 300) {
            u.tapEstimate = b;
            if (f) {
              f.value = b;
              f.dispatchEvent(new ports.Event("input", { bubbles: true }));
            }
            if (el) el.textContent = "Your tap estimate: " + b + " BPM (not verified).";
            (0, ports.l72Save)();
          }
        }
      }
    };
  }
  function thisQuestionReview(ports, a) {
    const u = a.l72, t = a.task, q = activeSample(a);
    if (!validQuestionSet(t) || !Number.isInteger(u.index) || u.index < 0 || u.index >= SET_SIZE || u.reviews.length !== u.index) {
      const old2 = (0, ports.crCopy)(ports.state);
      u.grade = gradeQuestionSet(t, [], a.id);
      u.phase = "result";
      u.finishedAt = ports.Date.now();
      if (!(0, ports.l72Save)()) ports.state = old2;
      (0, ports.crRenderToday)();
      return;
    }
    if (a.day !== (0, ports.crISO)()) {
      (0, ports.flashToast)("New day", "Discard unfinished questions before starting today.");
      return;
    }
    const old = (0, ports.crCopy)(ports.state);
    const verified = validEvidence(q, u.assessment) && u.assessment.attemptId === a.id;
    const d = verified ? (0, ports.l72Read)() : {};
    if (!["0", "1", ""].includes(d.answer)) delete d.answer;
    if (u.assessment)
      u.assessment.independent = !!verified && independentResponse(q, u.assessment, d.answer);
    u.reviews.push({
      index: u.index,
      actualSecs: ports.Math.round((u.actualMs - u.questionStartMs) / 1e3),
      activeMs: u.actualMs - u.questionStartMs,
      source: u.source,
      answers: d,
      hintShown: u.assessment?.hintUsed === true,
      reason: u.reason,
      mediaPosition: u.mediaPos,
      assessment: (0, ports.crCopy)(u.assessment || null)
    });
    u.draft = {};
    if (u.index + 1 < SET_SIZE) {
      u.index++;
      u.questionStartMs = u.actualMs;
      u.mediaPos = 0;
      u.left = questionTask(t, u.index).seconds * 1e3;
      a.remainingMs = u.left;
      u.phase = "ready";
      u.source = null;
      u.reason = null;
      u.hintUsed = false;
      delete u.assessment;
    } else {
      u.phase = "result";
      u.finishedAt = ports.Date.now();
      u.grade = gradeQuestionSet(t, u.reviews, a.id);
    }
    if (!(0, ports.l72Save)()) ports.state = old;
    (0, ports.crTimerFlags)((0, ports.crActive)());
    (0, ports.crRenderToday)();
  }

  // src/media/listening-view.mjs
  function createListeningView(ports) {
    return {
      card(t, a) {
        let u = a ? (0, ports.l72Init)(a) : {
          index: 0,
          left: (0, ports.l72Stages)(t)[0] * 1e3,
          phase: "ready",
          draft: {},
          reviews: [],
          hintUsed: true
        }, i = u.index, d = u.draft || {}, st = (0, ports.l72Stages)(t), running = a?.status === "running", review = u.phase === "review";
        let h = '<div class="s71-top"><div><div class="coach-overline">Daily listening challenge \xB7 ' + (0, ports.fmt)(t.seconds) + '</div><h2 class="coach-title">' + (0, ports.crEsc)(t.listening.title) + '</h2><p class="coach-small">' + (0, ports.crEsc)(t.listening.artist) + " \xB7 stage " + (i + 1) + " / " + st.length + '</p></div><button class="coach-danger" data-coach-pain="1">Stop for pain</button></div><div class="s71-progress">' + st.map(
          (_, j) => '<span class="' + (j < i ? "done" : j === i ? "current" : "") + '"></span>'
        ).join("") + "</div><h3>" + ports.L72_HINTS[i][0] + "</h3>";
        if (u.phase === "result") {
          let g = u.grade || (0, ports.l72Grade)(t, u.reviews);
          return '<div class="coach-overline">Listening assessment complete</div><h2 class="coach-title">' + (0, ports.crEsc)(t.listening.title) + '</h2><div class="s71-clock">' + (g.score == null ? "Pending" : g.score + " / " + g.max) + "</div><p>" + (g.status === "pending-reference" ? "Answer key or exact recording not verified. Your answers are saved for coach review." : g.status === "unassessed" ? "No objective answers submitted." : "Provisional automatic score \xB7 not full musical mastery.") + "</p>" + (g.expected ? '<p class="coach-small">Reference: ' + g.expected.bpm + " BPM \xB7 " + (0, ports.crEsc)(g.expected.meter) + " \xB7 " + g.expected.subdivision + " parts per beat.</p>" : "") + '<p class="coach-small">Beat 1 and musical response require coach evidence. ' + (0, ports.fmt)(ports.Math.round(u.actualMs / 1e3)) + " actual practice \xB7 " + u.reviews.length + ' reviews.</p><button class="coach-primary coach-full" data-l72="complete">Save and finish</button>';
        }
        if (!review)
          return h + '<div id="l72Clock" class="s71-clock">' + (0, ports.fmt)(ports.Math.ceil(u.left / 1e3)) + '</div><p id="l72Status" class="coach-small">' + (running ? "Listening \xB7 no metronome" : "Ready \xB7 timer starts with playback") + '</p><details class="coach-details" ' + (u.hintUsed ? "open" : "") + ' id="l72Hint"><summary>Listening hint</summary><p>' + (0, ports.crEsc)(
            i === 2 && (0, ports.crMode)() === "rest" ? "Listen and mentally choose your response; no guitar." : ports.L72_HINTS[i][1]
          ) + '</p></details><button class="coach-primary coach-full" data-l72="' + (running ? "pause" : "start") + '">' + (running ? "Pause / ad break" : "Start / resume stage") + "</button>" + (a && !running ? '<details class="coach-details"><summary>Practice options</summary><button class="coach-secondary" data-coach-discard="1">Discard unfinished</button></details>' : "");
        let sel = (name, choices) => '<select name="' + name + '"><option value="">Choose / untested</option>' + choices.map(
          (x) => '<option value="' + x + '" ' + (String(d[name]) === String(x) ? "selected" : "") + ">" + x + "</option>"
        ).join("") + "</select>", field = (name, label, type = "text") => '<label class="coach-label">' + label + '<input type="' + type + '" name="' + name + '" value="' + (0, ports.crEsc)(String(d[name] ?? "")) + '"></label>';
        h += '<p class="coach-small">Timer stopped \xB7 review before continuing</p><div id="l72Review">';
        if (i === 0)
          h += field("bpm", "Estimated BPM (leave empty if unsure)", "number") + '<label class="coach-label">Time signature' + sel("meter", ["4/4", "3/4", "6/8", "2/4", "12/8", "9/8", "5/4", "7/8", "unsure"]) + "</label>" + field("beats", "Main pulses per bar", "number") + field("downbeat", "Beat 1 timestamp / cue (e.g. 0:34.5)");
        if (i === 1)
          h += '<label class="coach-label">Parts per beat' + sel("subdivision", ["2", "3", "4", "unsure"]) + "</label>" + field("accents", "Accents or rhythmic feel");
        if (i === 2)
          h += '<label class="coach-label">Response' + sel("response", ["comfortable", "some difficulty", "very difficult", "untested"]) + "</label>" + field("dynamics", "When and how did you change intensity?");
        h += '<label class="coach-label">Coach observation<textarea name="note" rows="2">' + (0, ports.crEsc)(d.note || "") + '</textarea></label><p id="l72Error" class="coach-small"></p><button class="coach-primary coach-full" data-l72="review">' + (i === st.length - 1 ? "Submit assessment" : "Save and prepare next stage") + "</button></div>";
        return h;
      },
      todayWrapper(l72TodayBase) {
        l72TodayBase();
        let a = (0, ports.crActive)(), t = a?.task || (ports.v61Focus ? (0, ports.crCurrent)() : null), show = (0, ports.l72Is)(t) && ports.v61View === "today" && (ports.v61Focus || a);
        ports.document.body.classList.toggle("l72-listen", !!show);
        if (show) {
          let p = (0, ports.p72El)("coachPractice");
          if (p) p.innerHTML = (0, ports.l72Card)(t, a);
          (0, ports.p72StatusUI)(t, a);
        }
      },
      tapCardWrapper(u731ListenCard, t, a) {
        let h = u731ListenCard(t, a);
        if (!a || a.l72?.index !== 0) return h;
        let u = a.l72;
        if (u?.phase === "result") return h;
        let tools = '<div class="coach-actions"><button type="button" class="coach-secondary" data-u731-tap>Tap pulse</button><button type="button" class="coach-secondary" data-u731-tap-reset>Reset taps</button></div><p class="coach-small" id="u731Tap">' + (u?.tapEstimate ? "Your tap estimate: " + u.tapEstimate + " BPM (not verified)." : "Tap at least 4 times to the music, or enter your own estimate.") + "</p>";
        if (u?.phase === "review") {
          h = h.replace('<div id="l72Review">', tools + '<div id="l72Review">');
          if (u.tapEstimate && !u.draft?.bpm)
            h = h.replace('name="bpm" value=""', 'name="bpm" value="' + u.tapEstimate + '"');
          return h;
        }
        return h.replace('<details class="coach-details"', tools + '<details class="coach-details"');
      },
      reviewTipWrapper(u733Listen, t, a) {
        let h = u733Listen(t, a);
        if (a?.l72?.phase !== "review") return h;
        let i = a.l72.index;
        let tip = i === 0 ? "Example: 1 2 3 4 | 1 2 3 4. Beat 1 is the start of a bar; a chord may last several beats." : i === 1 ? "Example: 1 & 2 & = two parts per beat; 1 e & a = four. An accent is extra emphasis, not necessarily beat 1." : "Describe what you heard, even if you did not play.";
        return h.replace(
          '<div id="l72Review">',
          '<p class="coach-notice">' + tip + '</p><div id="l72Review">'
        );
      }
    };
  }

  // src/media/media-clock.mjs
  function createMediaClock(ports, generated2) {
    return {
      mediaTickWrapper(l72TickBase) {
        let a = (0, ports.crActive)(), isL = (0, ports.l72Is)(a?.task), isY = (0, ports.s71song)(a?.task) && a.s71?.mediaMode === "youtube";
        if (!isL && !isY) return l72TickBase();
        if (a.status !== "running") return;
        if (isL && isGenerated(a.task)) return generated2.tick(a);
        let u = isL ? a.l72 : a.s71, now = ports.performance.now(), gap = now - ports.coachTickAt;
        ports.coachTickAt = now;
        if (a.day !== (0, ports.crISO)() || gap > 3500 || ports.document.hidden)
          return (0, ports.crPause)("App inactive or new day.");
        let status2 = (0, ports.p72State)(), pos = (0, ports.p72Position)();
        if (status2 === "changed")
          return (0, ports.crPause)(
            "The embedded recording changed. Reload the intended video before resuming."
          );
        if (status2 === "ended")
          return isL ? (0, ports.l72End)() : (0, ports.s71FinishStage)("recording-ended");
        if (status2 === "playing") {
          let delta = pos - u.mediaPos;
          u.mediaPos = pos;
          u.waitSince = ports.Date.now();
          let dt = delta > 0 && delta <= ports.Math.max(0.5, gap / 1e3 * 2.5) ? ports.Math.min(u.left, gap, delta * 1e3) : 0;
          u.left -= dt;
          u.actualMs += dt;
          a.remainingMs = ports.Math.max(0, a.task.seconds * 1e3 - u.actualMs);
          (0, ports.crTimerFlags)(a);
          if (isY) (0, ports.s71Clock)(a);
          else {
            let el = (0, ports.p72El)("l72Clock");
            if (el) el.textContent = (0, ports.fmt)(ports.Math.ceil(u.left / 1e3));
            let s = (0, ports.p72El)("l72Status");
            if (s) s.textContent = "Listening \xB7 " + (0, ports.fmt)(ports.Math.floor(pos));
          }
          if (u.left <= 1)
            return isL ? (0, ports.l72Finish)("stage-time") : (0, ports.s71FinishStage)("stage-time");
          if (isY && (0, ports.s71Mode)(a.task, u.index) === "listen" && pos >= 205)
            return (0, ports.s71FinishStage)("listening-window");
        } else {
          let s = (0, ports.p72El)("l72Status");
          if (s) s.textContent = "Waiting for playback \xB7 timer held";
          if (ports.Date.now() - (u.waitSince || 0) > 15e3)
            return (0, ports.crPause)("Playback stopped or buffering. Resume when ready.");
        }
        if (ports.Date.now() - ports.coachPersistAt >= 3e3) (0, ports.crPersist)();
      }
    };
  }

  // src/media/listening-practice.mjs
  function createListeningPractice(ports) {
    const generated2 = createGeneratedPlayback(ports);
    return {
      ...createListeningWorkflow(ports, generated2),
      ...createListeningReview(ports),
      ...createListeningView(ports),
      ...createMediaClock(ports, generated2)
    };
  }

  // src/media/lesson-curriculum.mjs
  function cohorts(rows) {
    return [rows.filter((e) => !hasQuestionSet(e) && classifyAssessment(e)?.kind === "independent")];
  }
  function pair(rows, dayMs3, reset = true) {
    const failed = reset ? Math.max(0, ...rows.filter((e) => e.module735.correct === false).map((e) => e.ts)) : 0;
    const correct = rows.filter((e) => e.module735.correct === true && e.ts > failed);
    return correct.some(
      (e) => correct.some((p) => dayAfter(e.dayKey, p.dayKey) && e.ts - p.ts >= dayMs3)
    );
  }
  function createLessonCurriculum(ports) {
    function select(t, offline = false) {
      const plan = (0, ports.crPlan)(), day2 = (0, ports.crISO)(), records = (0, ports.m735Records)();
      const rh = records.filter((e) => e.module735.track === "rhythm" && e.module735.lesson === 0);
      const [independent] = cohorts(rh);
      const checkpoint = pair(independent, ports.CRS_DAY_MS) || setCheckpoint(rh, ports.CRS_DAY_MS, ports.state.coach?.listeningArchive);
      const tracks = ["rhythm", "pitch", "fretboard"];
      if (checkpoint && !offline && ports.V7_SONGS.some((s) => (0, ports.p72YouTubeId)(s.source_url || "")))
        tracks.push("song");
      if (Object.hasOwn(plan?.approvedLessons737 || {}, "harmony")) tracks.push("harmony");
      if (t.seconds < 60) {
        const last = (k) => Math.max(0, ...records.filter((e) => e.module735.track === k).map((e) => e.ts || 0));
        const prior = checkpoint && !offline ? ["rhythm", "song", "pitch", "fretboard"] : ["rhythm", "pitch", "fretboard"];
        if (tracks.includes("harmony")) prior.push("harmony");
        return (0, ports.m735Task)(t, prior.sort((a, b) => last(a) - last(b))[0]);
      }
      const clean = { ...t };
      delete clean.module735;
      delete clean.listening;
      delete clean.v72Kind;
      delete clean.lesson737;
      delete clean.allocationRest;
      delete clean.allocationTrack;
      delete clean.allocationReason;
      delete clean.subdivisionDedicated;
      delete clean.allocationPolicy;
      clean.u733Replacement = t.u733Replacement && typeof t.u733Replacement === "object" ? t.u733Replacement : { protected: "Assigned hands-free slot" };
      const candidates = tracks.map((track) => ({
        ...(0, ports.m735Task)(clean, track),
        allocationPolicy: 1,
        subdivisionDedicated: ["rhythm", "song"].includes(track)
      }));
      candidates.push({
        ...theoryLesson({ ...clean, type: "theory", purpose: "theory" }, "sol"),
        allocationPolicy: 1,
        subdivisionDedicated: false,
        allocationTrack: "sol"
      });
      if (!offline && t.v72Kind === "listening" && !t.module735 && isDedicatedSubdivision(t) && nominalAudioMs(t) <= remainingSubdivisionMs(ports.state, day2, plan)) {
        const assigned = {
          ...t,
          allocationPolicy: 1,
          subdivisionDedicated: true,
          allocationTrack: "song"
        };
        candidates.unshift(assigned);
      }
      const chosen = pickLesson(candidates, ports.state, day2, plan, t.learningObjective);
      return chosen ? {
        ...chosen,
        allocationCapSeconds: subdivisionCapMs(plan) / 1e3,
        allocationReason: (t.slot && t.substitution ? t.substitution + " \xB7 " : "") + (t.learningObjective ? activityTrack(chosen) === t.learningObjective ? "Coach-assigned objective \xB7 eligible today" : "Coach objective unavailable or already covered \xB7 eligible alternative" : chosen.module735?.questionSet?.mode === "retention" ? "Delayed recall is due" : "Eligible objective \xB7 daily diversity and subdivision budget")
      } : allocationRest(clean);
    }
    function theoryLesson(t, kind) {
      return controller.theoryLesson(t, kind);
    }
    const controller = {
      records() {
        return ports.state.log.filter((e) => e.module735 && e.coachCompleted && !e.interrupted);
      },
      level(track) {
        let lessons = ports.M735_LESSONS[track] || [], logs = (0, ports.m735Records)(), last = [];
        for (let i = 0; i < lessons.length; i++) {
          const groups = cohorts(
            logs.filter((e) => e.module735.track === track && e.module735.lesson === i)
          );
          last.push(
            Math.max(
              0,
              ...groups.flat().map((e) => e.ts),
              ...logs.filter(
                (e) => e.module735.track === track && e.module735.lesson === i && hasQuestionSet(e)
              ).map((e) => e.ts || 0)
            )
          );
          if (!groups.some((rows) => pair(rows, ports.CRS_DAY_MS)) && !setCheckpoint(
            logs.filter((e) => e.module735.track === track && e.module735.lesson === i),
            ports.CRS_DAY_MS,
            ports.state.coach?.listeningArchive
          ))
            return i;
        }
        return last.length ? last.indexOf(ports.Math.min(...last)) : 0;
      },
      hash(s) {
        let h = 2166136261;
        for (let ch of s) h = ports.Math.imul(h ^ ch.charCodeAt(0), 16777619);
        return h >>> 0;
      },
      choose(t) {
        let rows = (0, ports.m735Records)(), last = (k) => ports.Math.max(0, ...rows.filter((e) => e.module735.track === k).map((e) => e.ts || 0));
        let track = ports.M735_TRACKS.slice().sort(
          (a, b) => last(a) - last(b) || ports.M735_TRACKS.indexOf(a) - ports.M735_TRACKS.indexOf(b)
        )[0];
        return (0, ports.m735Task)(t, track);
      },
      task(t, track) {
        let r = { ...t }, p = t.u733Replacement, lesson = (0, ports.m735Level)(track), token = (0, ports.crISO)() + "-" + t.id + "-" + track + "-" + lesson, answer = (0, ports.m735Hash)(token) % 2;
        let cfg = {
          track,
          lesson,
          answer,
          token,
          protected: p.protected,
          eligibleAt: p.eligibleAt,
          maintenanceDue: p.maintenanceDue,
          ...track === "rhythm" ? { audioRevision: 736 } : {}
        };
        if (track === "song") {
          let songs = ports.V7_SONGS.filter((s2) => (0, ports.p72YouTubeId)(s2.source_url || "")), n = (0, ports.m735Records)().filter((e) => e.module735.track === "song").length, s = songs[n % songs.length];
          cfg.name = "Listen for subdivisions";
          cfg.song = s.title;
          r.listening = {
            id: "module-" + token,
            title: s.title,
            artist: "Assigned repertoire",
            youtubeId: (0, ports.p72YouTubeId)(s.source_url),
            start: 0,
            reference: null
          };
        } else {
          cfg.soundRevision = SOUND_REVISION;
          cfg.name = ports.M735_LESSONS[track][lesson].name;
          if (Number.isInteger(t.seconds) && t.seconds >= 60) {
            const mode = questionSetMode(
              (0, ports.m735Records)(),
              track,
              lesson,
              (0, ports.crISO)(),
              ports.Date.now(),
              ports.CRS_DAY_MS,
              ports.state.coach?.listeningArchive
            );
            cfg.questionSet = makeQuestionSet({ ...t, module735: cfg }, mode);
          }
          r.listening = {
            id: "module-" + token,
            title: cfg.name,
            artist: "Built-in training audio",
            youtubeId: "",
            start: 0,
            reference: null
          };
        }
        return Object.assign(r, {
          type: "theory",
          v72Kind: "listening",
          module735: cfg,
          title: cfg.name,
          focus: "Hands-free guided learning. Do not rehearse the protected skill.",
          noMetro: true,
          ungraded: true,
          purpose: "theory"
        });
      },
      stagesWrapper(previous, t) {
        return t.module735 ? [t.seconds] : previous(t);
      },
      offlineEvent(e) {
        if (!e.target.closest("[data-m735-offline]") || (0, ports.crActive)()) return;
        let t = (0, ports.crCurrent)();
        if (t?.module735?.track !== "song") return;
        let z = t.seconds < 60 ? (0, ports.m735Task)(t, "rhythm") : select(t, true), old = (0, ports.crCopy)(ports.state);
        try {
          ports.state.coach.active = {
            id: "module-" + ports.Date.now() + "-" + ports.Math.random().toString(36).slice(2),
            task: z,
            day: (0, ports.crISO)(),
            remainingMs: z.seconds * 1e3,
            status: "paused",
            createdAt: ports.Date.now(),
            started: false
          };
          if ((0, ports.l72Is)(z)) (0, ports.l72Init)((0, ports.crActive)());
          (0, ports.crSafeSave)();
          (0, ports.crTimerFlags)((0, ports.crActive)());
          (0, ports.crSetMetroLock)();
          (0, ports.crRenderToday)();
        } catch (err) {
          ports.state = old;
          (0, ports.crRenderToday)();
          (0, ports.flashToast)("Not saved", "Export backup and retry.");
        }
      },
      theoryLesson(t, kind) {
        let stages, question, options, answer;
        switch (kind) {
          case "sol":
            stages = (0, ports.t737Split)(t.seconds, [
              [1, "Read: Do=G (E3), Mi=B (A2), Sol=D (A5). Picture the positions."],
              [1, "Mentally trace E3 \u2192 A2 \u2192 A5 \u2192 A2 \u2192 E3 (Do Mi Sol Mi Do)."],
              [1, "Read: Sol=D (A5), Ti=F\u266F (D4), higher Re=A (G2). Trace the three notes."],
              [
                1,
                "Cover the sequence mentally. Recall the home note, Do=G, low E fret 3. No guitar needed."
              ]
            ]);
            question = "Where is Do (G) in this movable scale?";
            options = ["Low E fret 3", "A fret 2", "G fret 2"];
            answer = 0;
            break;
          case "harmony":
            stages = (0, ports.t737Split)(t.seconds, [
              [
                1,
                "Read this worked example: G major = G B D. G minor = G B\u266D D. The middle note is lowered one semitone."
              ],
              [1, "Compare D major = D F\u266F A and D minor = D F A. Root and fifth remain the same."],
              [
                1,
                "Explain to yourself: the third determines major or minor in these triads. This is a guided theory introduction, not a recall test."
              ]
            ]);
            question = "Which note changes from G major to G minor?";
            options = ["G \u2192 G\u266D", "B \u2192 B\u266D", "D \u2192 D\u266D"];
            answer = 1;
            break;
          default:
            stages = (0, ports.t737Split)(t.seconds, [
              [1, "Tap your foot steadily and count 1 2 3 4."],
              [1, "Keep the same foot speed. Think one syllable per tap: 1 2 3 4."],
              [1, "Keep tapping. Think two evenly spaced syllables: 1 & 2 & 3 & 4 &."],
              [1, "Alternate one bar of each pattern without speeding up your foot."]
            ]);
            question = "With eighth notes, how many equal parts fit in one main beat?";
            options = ["One", "Two", "Four"];
            answer = 1;
        }
        return {
          ...t,
          ungraded: true,
          noMetro: true,
          lesson737: { kind, stages, question, options, answer },
          title: kind === "sol" ? "Solf\xE8ge \xB7 guided recall" : kind === "harmony" ? "Major and minor \xB7 worked example" : "Pulse and subdivision \xB7 guided practice",
          focus: "Hands-free guided study. Follow the current stage. No technical qualification."
        };
      },
      chooseWrapper(previous, t) {
        return select(t);
      },
      introLevelWrapper(previous, track) {
        return ["rhythm", "pitch", "fretboard", "harmony"].includes(track) ? 0 : previous(track);
      },
      fallbackAction() {
        let a = (0, ports.crActive)(), t = a?.task || (0, ports.crCurrent)();
        if (a?.started || a?.l72?.actualMs > 0 || a?.status === "finished" || a && a.day !== (0, ports.crISO)() || !(0, ports.l72Is)(t) || t.allocationRest)
          return;
        let z = t.seconds < 60 ? (0, ports.m735Task)(
          { ...t, u733Replacement: { protected: "Assigned listening slot" } },
          "rhythm"
        ) : select(t, true);
        let old = (0, ports.crCopy)(ports.state);
        try {
          ports.state.coach.active = {
            id: a?.id || "fallback-" + ports.Date.now(),
            task: z,
            day: (0, ports.crISO)(),
            remainingMs: z.seconds * 1e3,
            status: "paused",
            createdAt: a?.createdAt ?? ports.Date.now(),
            started: false
          };
          if ((0, ports.l72Is)(z)) (0, ports.l72Init)((0, ports.crActive)());
          (0, ports.crSafeSave)();
          (0, ports.crTimerFlags)((0, ports.crActive)());
          (0, ports.crSetMetroLock)();
          (0, ports.crRenderToday)();
        } catch (e) {
          ports.state = old;
          (0, ports.crRenderToday)();
        }
      },
      approvedLevelWrapper(previous, track) {
        let cap = (0, ports.crPlan)()?.approvedLessons737?.[track];
        if (track === "song") return previous(track);
        return ports.Math.min(Number.isInteger(cap) ? cap : 0, previous(track));
      }
    };
    return controller;
  }

  // src/media/lesson-audio.mjs
  function createLessonAudio(ports, calibration = createLessonCalibration(ports)) {
    const audio = {
      parts(t) {
        let first = ports.Math.floor((t.module735.question?.intro ?? t.seconds) / 4);
        return [first, 2 * first];
      },
      rhythm(t, pos) {
        let m = t.module735, b = (0, ports.m735Parts)(t), end = m.question ? m.question.intro : m.audioRevision === 736 ? ports.Math.floor(t.seconds * 3 / 4) : b[1], stage = pos < b[0] ? 0 : pos < b[1] ? 1 : pos < end ? 2 : 3;
        let q = stage === 0 ? 0 : stage === 1 ? 1 : stage === 2 ? ports.Math.floor((pos - b[1]) / 4) % 2 : m.answer;
        return {
          stage,
          q,
          local: stage === 2 ? ports.Math.floor(pos - b[1]) % 4 : ports.Math.floor(pos) % 4
        };
      },
      frequency(m) {
        return 440 * ports.Math.pow(2, (m - 69) / 12);
      },
      wave(t, preview = false) {
        const math = ports.Math;
        const rate = 16e3, len = (preview ? 6 : t.seconds + 2) * rate, buf = new ports.ArrayBuffer(44 + len * 2), v = new ports.DataView(buf), out = new ports.Int16Array(buf, 44);
        let str = (i, s) => [...s].forEach((c, j) => v.setUint8(i + j, c.charCodeAt(0)));
        str(0, "RIFF");
        v.setUint32(4, 36 + len * 2, true);
        str(8, "WAVE");
        str(12, "fmt ");
        v.setUint32(16, 16, true);
        v.setUint16(20, 1, true);
        v.setUint16(22, 1, true);
        v.setUint32(24, rate, true);
        v.setUint32(28, rate * 2, true);
        v.setUint16(32, 2, true);
        v.setUint16(34, 16, true);
        str(36, "data");
        v.setUint32(40, len * 2, true);
        const improved = t.module735.soundRevision === SOUND_REVISION;
        let tone = (start, hz, dur, amp) => {
          let a = math.round(start * rate), n = math.round(dur * rate);
          for (let i = 0; i < n && a + i < len; i++) {
            let x = i / rate, env = math.min(1, x / 8e-3) * math.min(1, (dur - x) / 0.025);
            const phase = 2 * math.PI * hz * x;
            const shape = improved ? 0.65 * math.sin(phase) + 0.25 * math.sin(2 * phase) + 0.1 * math.sin(3 * phase) : math.sin(phase);
            out[a + i] = math.max(
              -32767,
              math.min(
                32767,
                out[a + i] + math.round(amp * (improved ? 1.6 : 1) * 32767 * env * shape)
              )
            );
          }
        };
        let m = t.module735, l = ports.M735_LESSONS[m.track][m.lesson], b = (0, ports.m735Parts)(t), section = (x) => x < b[0] ? 0 : x < b[1] ? 1 : m.question && x < m.question.intro ? Math.floor((x - b[1]) / 4) % 2 : m.answer;
        const metroClick = (start, accent, amp) => {
          let a = math.round(start * rate), n = math.round((improved ? 0.09 : 0.07) * rate);
          for (let j = 0; j < n && a + j < len; j++) {
            let x = j / rate, env = x < 1e-3 ? 1e-4 * math.pow(amp / 1e-4, x / 1e-3) : amp * math.pow(1e-4 / amp, math.min(1, (x - 1e-3) / (improved ? 0.079 : 0.059)));
            out[a + j] = math.round(32767 * env * math.sin(2 * math.PI * (accent ? 1320 : 880) * x));
          }
        };
        const subdivisionAmp = improved ? 0.32 : 0.22;
        if (preview) {
          [43, 55, 59].forEach((n, i) => tone(i, (0, ports.m735Freq)(n), 0.65, 0.2));
          for (let i = 3; i < 6; i++) {
            metroClick(i, true, 0.5);
            metroClick(i + 0.5, false, subdivisionAmp);
          }
        } else if (m.track === "rhythm") {
          for (let i = 0; i < t.seconds + 2; i++) {
            let p = (0, ports.m736Rhythm)(t, i), q = p.q;
            if (m.lesson === 3) {
              let loud = p.local % 2 === q;
              metroClick(i, loud, loud ? 0.5 : subdivisionAmp);
            } else {
              let n = l.counts[q];
              metroClick(i, true, 0.5);
              for (let j = 1; j < n; j++) metroClick(i + j / n, false, subdivisionAmp);
            }
          }
        } else {
          for (let i = 0; i < t.seconds + 2; i += 4) {
            let q = section(i);
            if (m.track === "pitch") {
              let notes = m.lesson === 0 ? (q === 0 ? [55, 59] : [59, 55]).map(
                (n) => n + (m.question ? m.question.variant - 2 : 0)
              ) : q === 0 ? [55, 59] : [55, 62];
              notes.forEach((n, j) => tone(i + j, (0, ports.m735Freq)(n), 0.65, 0.2));
            } else if (m.track === "harmony") {
              let notes = m.lesson === 0 ? q === 0 ? [55, 59, 62] : [55, 58, 62] : q === 0 ? [55, 59, 62] : [50, 54, 57];
              notes.forEach((n, j) => tone(i + j * 0.35, (0, ports.m735Freq)(n), 0.8, 0.11));
              notes.forEach((n) => tone(i + 1.5, (0, ports.m735Freq)(n), 0.8, 0.095));
            } else {
              let n = (m.lesson === 0 ? [43, 45] : [47, 50])[q];
              tone(i, (0, ports.m735Freq)(n), 0.85, 0.25);
            }
          }
        }
        return new ports.Blob([buf], { type: "audio/wav" });
      },
      statusWrapper(previous, t, a) {
        if (t?.allocationRest) {
          ports.p72Panel.hidden = true;
          ports.p72Panel.style.display = "none";
          calibration.stopPreview();
          return;
        }
        previous(t, a);
        if (!t?.module735 || t.module735.track === "song") {
          releaseLessonVolume(ports.p72V);
          calibration.stopPreview();
          return;
        }
        if (ports.p72Panel.hidden || hasQuestionSet(t) && !validQuestionSet(t)) return;
        let key = "listen:" + t.listening.id;
        if (ports.p72.key !== key) return;
        t = questionTask(t, a?.l72?.index || 0);
        const identity = sampleKey(t);
        if (!ports.v7MediaURL || ports.p72.hash !== "module-" + t.module735.token || ports.p72.generatedSampleKey !== identity) {
          if (ports.v7MediaURL) ports.URL.revokeObjectURL(ports.v7MediaURL);
          ports.p72.source = "local";
          ports.p72.hash = "module-" + t.module735.token;
          ports.p72.generatedSampleKey = identity;
          ports.v7MediaURL = ports.URL.createObjectURL((0, ports.m735Audio)(t));
          ports.p72V.src = ports.v7MediaURL;
          ports.p72V.load();
        }
        ports.p72.source = "local";
        applyLessonVolume(ports.p72V, calibration.level());
        ports.p72Panel.hidden = a?.status === "running";
        ports.p72Panel.style.display = ports.p72Panel.hidden ? "none" : "";
        (0, ports.p72El)("p72Tabs").hidden = true;
        (0, ports.p72El)("p72YTSetup").hidden = true;
        (0, ports.p72El)("p72YTBox").hidden = true;
        ports.p72File.parentElement.hidden = true;
        ports.p72V.hidden = true;
        ports.p72V.style.display = "none";
        (0, ports.p72El)("p72Match").hidden = true;
        (0, ports.p72El)("p72Status").textContent = (0, ports.p72Ready)() ? "Built-in audio ready \xB7 starts with lesson \xB7 no internet needed" : "Preparing built-in audio\u2026";
        (0, ports.p72El)("v7MediaNote").textContent = "Built-in examples. Adjust lesson level and device volume to comfort.";
      },
      metadata() {
        let t = (0, ports.crActive)()?.task || (ports.v61Focus ? (0, ports.crCurrent)() : null);
        if (t?.module735 && t.module735.track !== "song" && ports.p72.key === "listen:" + t.listening.id)
          (0, ports.p72El)("p72Status").textContent = "Built-in audio ready \xB7 starts with lesson \xB7 no internet needed";
      },
      stopDemo() {
        calibration.stopWatchdog();
        if (ports.t737Demo) {
          ports.t737Demo.pause();
          ports.URL.revokeObjectURL(ports.t737Demo.src);
          ports.t737Demo = null;
        }
      },
      playDemo(kind) {
        const math = ports.Math;
        (0, ports.t737StopDemo)();
        let seq = kind === "harmony" ? [55, 59, 62, -1, 55, 58, 62] : ports.u732SolStages[+kind.split("-")[1]]?.seq.map(
          (i) => [43, 45, 47, 48, 50, 52, 54, 55, 57][i]
        );
        if (!seq) return;
        let rate = 16e3, n = rate * seq.length, buf = new ports.ArrayBuffer(44 + n * 2), v = new ports.DataView(buf), write = (p, s) => [...s].forEach((c, i) => v.setUint8(p + i, c.charCodeAt(0)));
        write(0, "RIFF");
        v.setUint32(4, 36 + n * 2, true);
        write(8, "WAVE");
        write(12, "fmt ");
        v.setUint32(16, 16, true);
        v.setUint16(20, 1, true);
        v.setUint16(22, 1, true);
        v.setUint32(24, rate, true);
        v.setUint32(28, rate * 2, true);
        v.setUint16(32, 2, true);
        v.setUint16(34, 16, true);
        write(36, "data");
        v.setUint32(40, n * 2, true);
        seq.forEach((m, i) => {
          if (m < 0) return;
          for (let j = 0; j < rate * 0.75; j++) {
            let x = j / rate, env = math.min(1, x / 0.025, (0.75 - x) / 0.06);
            v.setInt16(
              44 + (i * rate + j) * 2,
              math.round(6500 * env * math.sin(2 * math.PI * 440 * math.pow(2, (m - 69) / 12) * x)),
              true
            );
          }
        });
        ports.t737Demo = new ports.Audio(
          ports.URL.createObjectURL(new ports.Blob([buf], { type: "audio/wav" }))
        );
        ports.t737Demo.play().catch(
          () => (0, ports.flashToast)("Audio unavailable", "Use the guitar as pitch reference.")
        );
      },
      startWrapper(previous) {
        (0, ports.t737StopDemo)();
        return previous();
      },
      demoAction(b) {
        if (b.dataset.t737Demo?.startsWith("calibration-"))
          return calibration.action(b.dataset.t737Demo, audio.wave);
        if (!["running", "countin"].includes((0, ports.crActive)()?.status))
          (0, ports.t737DemoPlay)(b.dataset.t737Demo);
        return;
      }
    };
    return audio;
  }

  // src/media/lesson-view.mjs
  function createLessonView(ports, calibration) {
    return {
      rhythmMarkup(t, pos, running) {
        let m = t.module735, l = ports.M735_LESSONS.rhythm[m.lesson], p = (0, ports.m736Rhythm)(t, pos);
        if (p.stage === 3 || blindVisual(t, pos))
          return '<p class="coach-small">Listening test: keep tapping the beat. No pattern is shown. Choose your answer when the timer ends.</p>';
        let accent = m.lesson === 3, n = accent ? 1 : l.counts[p.q], labels3 = n === 1 ? [""] : n === 2 ? ["", "&"] : n === 3 ? ["", "la", "li"] : ["", "e", "&", "a"], beat = p.local, sub = ports.Math.min(n - 1, ports.Math.floor(pos % 1 * n));
        return "<p><b>" + (0, ports.crEsc)(l.choices[p.q]) + '</b> \xB7 60 BPM</p><div class="m736-beats" aria-hidden="true">' + Array.from(
          { length: 4 },
          (_, i) => '<div class="m736-cell ' + (running && beat === i ? "current" : "") + '"><div class="m736-dots">' + labels3.map(
            (x, j) => '<span class="m736-dot ' + (j === 0 && (!accent || i % 2 === p.q) ? "main " : "") + (running && beat === i && sub === j ? "lit" : "") + '"></span>'
          ).join("") + '</div><div class="m736-count">' + [i + 1, ...labels3.slice(1)].join(" ") + "</div></div>"
        ).join("") + '</div><p class="coach-small">' + (accent ? "Tap every numbered beat. Larger dots = emphasized clicks." : "Tap only the numbered beats. Smaller dots = softer clicks between taps.") + "</p>";
      },
      step(t, pos) {
        let m = t.module735, b = (0, ports.m735Parts)(t);
        if (m.track === "song")
          return "Keep the main pulse; focus on a single repeated instrumental rhythm. No guitar.";
        if (m.track === "rhythm") {
          let p = (0, ports.m736Rhythm)(t, pos), l2 = ports.M735_LESSONS.rhythm[m.lesson];
          return p.stage === 3 || blindVisual(t, pos) ? "Listening test: identify the final pattern by ear." : (p.stage === 0 ? "Example A: " : p.stage === 1 ? "Example B: " : "Guided comparison: ") + l2.choices[p.q];
        }
        let l = ports.M735_LESSONS[m.track][m.lesson];
        if (m.track === "fretboard" && blindVisual(t, pos)) {
          let frets = m.lesson === 0 ? [3, 5] : [2, 5];
          return "Position recall: " + (m.lesson === 0 ? "low E" : "A") + " string, fret " + frets[m.answer] + ". Which note is it?";
        }
        if (blindVisual(t, pos)) return "Blind assessment: identify the example by ear.";
        return pos < b[0] ? "Example A: " + l.choices[0] : pos < b[1] ? "Example B: " + l.choices[1] : m.question ? "Guided comparison: listen to both examples." : "Blind practice: identify the example without looking at an answer.";
      },
      cardWrapper(previous, t, a) {
        if (t.allocationRest)
          return (t.correctionAllocationUnused ? '<h2 class="coach-title">Unused corrective allocation \xB7 rest</h2><p>No eligible corrective practice is justified for this reserved block. Leave the time unused rather than fill it with unrelated practice. No time or qualification is credited.</p>' : '<h2 class="coach-title">Rest \xB7 no useful eligible lesson</h2><p>Today\u2019s eligible objectives have been covered or are protected. Rest; no practice minutes or qualification will be credited.</p>') + (t.slot && t.substitution ? '<p class="coach-small">' + (0, ports.crEsc)(t.substitution) + "</p>" : "") + '<button class="coach-primary coach-full" data-l72="allocation-rest">Rest and continue</button><button class="coach-danger" data-coach-pain="1">Stop for pain</button>';
        if (!t.module735) return previous(t, a);
        const parent = t, set = hasQuestionSet(t);
        if (set && !validQuestionSet(parent))
          return '<p>Question set cannot be verified. Discard or stop safely; no score will be awarded.</p><button class="coach-secondary" data-coach-discard="1">Discard unfinished</button><button class="coach-danger" data-coach-pain="1">Stop for pain</button>';
        if (set) t = questionTask(t, a?.l72?.index || 0);
        let m = t.module735, u = a ? (0, ports.l72Init)(a) : { left: t.seconds * 1e3, phase: "ready", mediaPos: 0, draft: {} }, running = a?.status === "running", l = ports.M735_LESSONS[m.track]?.[m.lesson], song = m.track === "song", protection = m.maintenanceDue ? "Scheduled maintenance \xB7 " + m.maintenanceDue : "Retention rest" + (m.eligibleAt ? " \xB7 eligible " + (0, ports.u733Eligible)(m.eligibleAt - ports.CRS_DAY_MS) : "");
        let h = '<div class="coach-overline">Guided replacement \xB7 ' + (0, ports.crEsc)(m.track) + (song ? " \xB7 application" : " \xB7 lesson " + (m.lesson + 1) + " / " + ports.M735_LESSONS[m.track].length) + '</div><h2 class="coach-title">' + (0, ports.crEsc)(m.name) + '</h2><p class="coach-small">' + (0, ports.crEsc)(protection) + " \xB7 Protected: " + (0, ports.crEsc)(m.protected) + "</p>" + (t.allocationReason ? '<p class="coach-small">' + (0, ports.crEsc)(t.allocationReason) + "</p>" : "") + '<p class="coach-notice">Hands-free. Do not rehearse the protected exercise. No technical qualification.</p>' + (set ? '<p class="coach-small">Question ' + ((u.index || 0) + 1) + " of " + SET_SIZE + " \xB7 " + (parent.module735.questionSet?.mode === "retention" ? "Delayed recall" : parent.module735.questionSet?.mode === "practice" ? "Recall practice" : "Learn and assess") + "</p>" : "");
        if (!song && u.phase === "review" && u.assessment?.status === "invalid") {
          return h + "<h3>Playback could not be verified</h3><p>Retry the same " + (set ? "question" : "lesson") + ' (assisted), or continue without an assessment score. Actual listening time is preserved.</p><button class="coach-primary coach-full" data-l72="retry">Retry same lesson</button><button class="coach-secondary coach-full" data-l72="review">Continue unassessed</button>';
        }
        if (u.phase === "result") {
          let g = set ? gradeQuestionSet(parent, u.reviews, a?.id) : u.grade;
          if (set)
            return h + "<h3>" + g.score + " / " + SET_SIZE + " independently correct</h3><p>" + (g.independent ? g.correct ? parent.module735.questionSet.mode === "retention" ? "Delayed assessment passed. Checkpoint requires a qualifying earlier set." : "Assessment passed. Delayed recall is required for a new checkpoint." : "Further learning needed." : "Incomplete independent evidence. No checkpoint credit.") + '</p><p class="coach-small">' + g.independentItems + " independent \xB7 " + g.assistedItems + " assisted \xB7 " + g.unansweredItems + " unsure \xB7 " + g.invalidItems + " invalid</p><ol>" + g.items.map(
              (item, i) => "<li>Question " + (i + 1) + ": " + (0, ports.crEsc)(item.kind) + " \xB7 " + (item.correct === null ? "Not scored" : item.correct ? "Correct" : "Incorrect") + " \xB7 Answer: " + (0, ports.crEsc)(l.choices[item.answer]) + "</li>"
            ).join("") + '</ol><p class="coach-small">' + (0, ports.fmt)(Math.round(u.actualMs / 1e3)) + ' actual audio time. No waiting time credited.</p><button class="coach-primary coach-full" data-l72="complete">Save and continue</button>';
          return h + "<h3>" + (song ? "Saved for coach review" : g.correct == null ? "Not assessed" : g.correct ? "Correct" : "Not yet correct") + "</h3><p>" + (0, ports.crEsc)(
            song ? "Song reference is unverified; no automatic score." : g.expected ? "Correct answer: " + g.expected : g.status === "invalid-playback" ? "Playback could not be verified; no score recorded." : "No confident answer recorded."
          ) + '</p><p class="coach-small">' + (song ? "Transfer practice only." : u.assessment ? g.independent ? "Independent response recorded (not mastery). Two correct independent sessions at least 24 hours apart are required for a new checkpoint." : g.status === "assisted-review" ? "Assisted learning result. No independent checkpoint credit." : "Provisional or unassessed result. No independent checkpoint credit." : "Two correct full lessons on separate days, at least 24 hours apart, establish a learning checkpoint. New lesson levels need coach approval.") + '</p><button class="coach-primary coach-full" data-l72="complete">Save and continue</button>';
        }
        if (u.phase === "review") {
          let d = u.draft || {}, opts = song ? [
            "One sound per beat",
            "Two sounds per beat",
            "Three sounds per beat",
            "Four sounds per beat"
          ] : l.choices;
          const evidence2 = u.assessment;
          const controls = !song && evidence2?.version === 2 && validEvidence(t, evidence2) ? '<p class="coach-small">' + (evidence2.hintUsed || evidence2.retries ? "Assisted assessment \xB7 no independent checkpoint credit." : evidence2.replayCount ? "One blind replay used." : "One optional blind replay without penalty.") + "</p>" + (evidence2.replayCount ? "" : '<button class="coach-secondary coach-full" data-l72="replay">Replay blind sample once</button>') + (evidence2.hintUsed ? '<p class="coach-notice">' + (0, ports.crEsc)(l.tip) + "</p>" : '<button class="coach-secondary coach-full" data-l72="hint">Show teaching hint (assisted)</button>') : "";
          return h + "<h3>" + (song ? "What did you hear?" : m.track === "fretboard" ? "Name the requested fretboard note" : "Identify the final blind example") + "</h3>" + (m.track === "fretboard" ? "<p>" + (0, ports.crEsc)((0, ports.m735Step)(t, t.seconds)) + "</p>" : "") + controls + '<div id="l72Review"><label class="coach-label">Answer<select name="answer"><option value="">Choose / unsure</option>' + (t.module735.question?.reverse ? [1, 0] : opts.map((_, i) => i)).map(
            (i) => '<option value="' + i + '" ' + (d.answer === String(i) ? "selected" : "") + ">" + (0, ports.crEsc)(opts[i]) + "</option>"
          ).join("") + '</select></label><label class="coach-label">Observation (optional)<textarea name="note" maxlength="280">' + (0, ports.crEsc)(d.note || "") + '</textarea></label><p id="l72Error" class="coach-small"></p><button class="coach-primary coach-full" data-l72="review">' + (set ? u.index === SET_SIZE - 1 ? "Finish assessment" : "Submit and continue" : "Check answer") + "</button></div>";
        }
        return h + (song ? "<p><b>" + (0, ports.crEsc)(t.listening.title) + "</b> \xB7 assigned recording. Load the prefilled video above or choose your private copy. No need to search for a song.</p>" : !blindVisual(t, u.mediaPos) ? '<div id="m735Teaching"><p>' + (0, ports.crEsc)(l.tip) + "</p>" + (m.track === "fretboard" ? '<p class="coach-small">' + (m.lesson === 0 ? "Low E string: fret 3 = G \xB7 fret 5 = A" : "A string: fret 2 = B \xB7 fret 5 = D") + "</p>" : "") + "</div>" : "") + (calibration?.markup(t, a) || "") + '<div id="l72Clock" class="s71-clock">' + (0, ports.fmt)(ports.Math.ceil(u.left / 1e3)) + '</div><p id="m735Step" class="coach-notice">' + (0, ports.crEsc)((0, ports.m735Step)(t, u.mediaPos)) + "</p>" + (m.track === "rhythm" ? '<div id="m736Demo" class="m736-demo">' + (0, ports.m736DemoHTML)(t, u.mediaPos, running) + "</div>" : "") + '<p id="l72Status" class="coach-small">' + (running ? "Listening" : "Ready \xB7 timer follows audio") + '</p><button class="coach-primary coach-full" data-l72="' + (running ? "pause" : "start") + '">' + (running ? "Pause" : replayPending(u.assessment) ? "Start / resume blind replay" : "Start / resume lesson") + "</button>" + (!running && song && !a ? '<button class="coach-secondary coach-full" data-m735-offline>Use an eligible built-in lesson instead</button>' : "") + '<button class="coach-danger coach-full" data-coach-pain="1">Stop for pain</button>';
      },
      tickWrapper(previous) {
        previous();
        let a = (0, ports.crActive)(), el = ports.document.getElementById("m735Step");
        if (el && a?.task.module735) {
          let pos = a.status === "running" ? (0, ports.p72Position)() : a.l72?.mediaPos || 0;
          const t = questionTask(a.task, a.l72?.index || 0);
          if (t.module735.track !== "song") {
            pos = Math.max(pos, a.l72?.mediaPos || 0);
            if (blindVisual(t, pos)) {
              const teaching = ports.document.getElementById("m735Teaching");
              if (teaching) teaching.textContent = "";
            }
          }
          el.textContent = (0, ports.m735Step)(t, pos);
          let demo = ports.document.getElementById("m736Demo");
          if (demo && t.module735.track === "rhythm") {
            let html = (0, ports.m736DemoHTML)(t, pos, a.status === "running");
            if (demo.dataset.last !== html) {
              demo.innerHTML = html;
              demo.dataset.last = html;
            }
          }
        }
      },
      option(cls, choices, val, label) {
        return (0, ports.v7Select)(cls, choices, val || "", label);
      },
      note(d) {
        return '<details class="coach-details"><summary>Optional technical discovery</summary><textarea class="cr-note" maxlength="280" placeholder="Only if useful for your coach">' + (0, ports.crEsc)(d.note || "") + "</textarea></details>";
      },
      clockWrapper(previous) {
        previous();
        let a = (0, ports.crActive)(), el = ports.document.getElementById("t737Stage");
        if (a && el && a.status !== "finished") {
          let html = (0, ports.t737StagePanel)(a.task, a);
          if (html && el.outerHTML !== html) el.outerHTML = html;
        }
      },
      fallbackCardWrapper(previous, t, a) {
        let h = previous(t, a);
        if (!t.allocationRest && !t.module735 && (!a || !a.started) && !["review", "result"].includes(a?.l72?.phase))
          h += '<button class="coach-secondary coach-full" data-t737-fallback>Use an eligible built-in lesson (no recording needed)</button>';
        return h;
      },
      fretboardCardWrapper(previous, t, a) {
        return previous(t, a);
      }
    };
  }

  // src/media/lesson-review.mjs
  function createLessonReview(ports) {
    return {
      gradeWrapper(previous, t, reviews) {
        if (!t.module735) return previous(t, reviews);
        if (hasQuestionSet(t)) return gradeQuestionSet(t, reviews, (0, ports.crActive)()?.id);
        if (t.module735.track !== "song") {
          const r = reviews[0], e = r?.assessment;
          if (!validEvidence(t, e))
            return { status: "invalid-playback", score: null, max: 1, correct: null, expected: null };
          const answer = r.answers?.answer;
          if (!["0", "1"].includes(answer))
            return { status: "unassessed", score: null, max: 1, correct: null, expected: null };
          const correct2 = Number(answer) === t.module735.answer;
          const independent = independentResponse(t, e, answer);
          return {
            status: e.retries || e.hintUsed ? "assisted-review" : independent ? "independent-review" : "playback-verified-review",
            independent,
            score: correct2 ? 1 : 0,
            max: 1,
            correct: correct2,
            expected: ports.M735_LESSONS[t.module735.track][t.module735.lesson].choices[t.module735.answer]
          };
        }
        let m = t.module735, a = reviews[0]?.answers || {}, song = m.track === "song", correct = !song && a.answer !== "" && a.answer != null && Number(a.answer) === m.answer && (reviews[0]?.actualSecs || 0) >= t.seconds - 1;
        return {
          status: song ? "pending-reference" : "module-review",
          score: song ? null : correct ? 1 : 0,
          max: song ? 0 : 1,
          correct: song ? null : correct,
          expected: song ? null : ports.M735_LESSONS[m.track][m.lesson].choices[m.answer]
        };
      },
      commitWrapper(previous, t, d, ts, id2, opts) {
        let r = previous(t, d, ts, id2, opts);
        if (r.entry && t.module735) {
          let u = (0, ports.crActive)()?.l72, g = u?.grade;
          Object.assign(r.entry, {
            module735: {
              ...t.module735,
              correct: g?.correct ?? null,
              answerSubmitted: u?.reviews?.[0]?.answers?.answer ?? "",
              reference: g?.expected ?? null
            },
            qualified: false,
            qualifiedDay: false,
            retentionPassed: false
          });
        }
        return r;
      },
      unassessedWrapper(previous, t, reviews) {
        let g = previous(t, reviews);
        if (hasQuestionSet(t)) return g;
        if (g.status !== "invalid-playback" && t.module735 && t.module735.track !== "song" && !reviews[0]?.answers?.answer && reviews[0]?.answers?.answer !== "0")
          return { ...g, correct: null, score: null, status: "unassessed" };
        return g;
      },
      feedback(f) {
        let t = (0, ports.crActive)()?.task, l = t?.lesson737, out = f.querySelector("#t737Feedback"), answer = f.querySelector(".t737-answer")?.value;
        if (!out || !l) return;
        if (answer === "" || answer == null) {
          out.textContent = "";
          return;
        }
        out.textContent = (answer === "unsure" ? "Review: " : Number(answer) === l.answer ? "Correct: " : "Not quite. ") + l.options[l.answer] + ". " + (l.kind === "harmony" ? "The third is lowered one semitone; root and fifth do not change." : l.kind === "sol" ? "Do is the home note G, low E string fret 3." : "Keep the main pulse steady; two evenly spaced parts make eighth notes.");
      }
    };
  }

  // src/media/lessons.mjs
  function createLessons(ports) {
    const calibration = createLessonCalibration(ports);
    return {
      ...createLessonCurriculum(ports),
      ...createLessonAudio(ports, calibration),
      ...createLessonView(ports, calibration),
      ...createLessonReview(ports)
    };
  }

  // src/practice/progress-statistics.mjs
  function createProgressStatistics(host) {
    function timedSecsToday() {
      var tk = host.today(), sec2 = 0;
      host.state().log.forEach(function(e) {
        if (e.dayKey === tk && (e.type === "warmup" || e.type === "pair" || e.type === "engine" || e.type === "sprint" || e.type === "song" || e.type === "ear" || e.type === "theory" || e.type === "corrective" || e.type === "chord-drill" || e.type === "rhythm-transition"))
          sec2 += e.secs || 0;
      });
      return sec2;
    }
    function minutesToday() {
      var sec2 = 0, tk = host.today();
      host.state().log.forEach(function(e) {
        if (e.secs && e.dayKey === tk) sec2 += e.secs;
      });
      return Math.round(sec2 / 60);
    }
    function isToday(ts) {
      if (!ts) return false;
      var d = host.date(), s = host.date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      return ts >= s;
    }
    function dayHeading(dayKey) {
      var parts = dayKey.split("-");
      var dt = host.date(+parts[0], +parts[1] - 1, +parts[2]);
      return dt.getDate() + " " + host.months()[dt.getMonth()] + " " + dt.getFullYear();
    }
    function isTodayKey(dk) {
      return dk === host.today();
    }
    function todayLogs() {
      var tk = host.today();
      return host.state().log.filter(function(e) {
        return e.dayKey === tk;
      });
    }
    function lastBpmForState(matchType, matchKeyPair) {
      for (var i = 0; i < host.state().log.length; i++) {
        var e = host.state().log[i];
        if (e.type === matchType && e.bpmVal && e.head && e.head.replace("Key of ", "").replace(" \xB7 ", " ") === matchKeyPair.replace("Key of ", ""))
          return e.bpmVal;
      }
      return null;
    }
    return {
      timedSecsToday,
      minutesToday,
      isToday,
      dayHeading,
      isTodayKey,
      todayLogs,
      lastBpmForState
    };
  }

  // src/ui/progress-metrics.mjs
  function createProgressMetrics(host) {
    function crProgressSmall(c) {
      var h = '<div class="coach-pips" aria-label="Consolidation days and retention">';
      const protection = pairProtection(c, host.iso());
      for (var i = 0; i < 3; i++)
        h += '<span class="' + (c.days.length > i ? "on" : "") + '">Day ' + (i + 1) + (c.days.length > i ? " \u2713" : "") + "</span>";
      h += '<span class="' + (protection === "verified" ? "on" : protection === "pending" ? "due" : "") + '">Retention' + (protection === "pending" ? " \xB7 due" : "") + "</span></div>";
      return h;
    }
    function crBpmMetrics(c, best) {
      return '<div class="coach-metrics"><div class="coach-metric"><span>Historical best</span><b style="color:var(--amber)">' + (best || "\u2014") + '</b></div><div class="coach-metric"><span>Stable' + (c.stableStatus === "revalidate" ? " \xB7 recheck" : "") + "</span><b>" + (c.stable != null ? c.stable : "\u2014") + '</b></div><div class="coach-metric"><span>Working</span><b style="color:var(--teal)">' + c.working + '</b></div></div><div class="coach-small">Trial BPM: ' + (c.pending && c.pending.bpm > c.working ? c.pending.bpm + " (next practice day)" : c.stable != null && c.working > c.stable ? c.working + " (not yet consolidated)" : "\u2014") + " \xB7 " + (c.stableStatus === "revalidate" ? "Stable result needs revalidation" : c.stable == null ? "Stable BPM not yet verified" : "Stable BPM is protected") + "</div>";
    }
    function crSkillProgress(k, p) {
      var c = host.pair(k, p), pd = host.state().pairs[k][p], now = host.now();
      var recent = host.state().log.filter(function(e) {
        return e.type === "pair" && e.pairName === k + " " + p && e.coachSessionId && e.ts >= now - 14 * host.dayMs() && e.mistakes != null;
      });
      var q = recent.filter(function(e) {
        return e.grade === "clean" || e.grade === "mostly";
      }).filter(function(e) {
        return e.hand === "relaxed";
      }).length, avg = recent.length ? Math.round(
        recent.reduce(function(n, e) {
          return n + e.mistakes;
        }, 0) / recent.length * 10
      ) / 10 : null;
      var h = '<div class="coach-progress-card"><strong>' + host.escape(k + " \xB7 " + p) + "</strong>" + crBpmMetrics(c, pd.bestPassed) + crProgressSmall(c) + '<p class="coach-small">' + host.escape(c.lastDecision || "Awaiting first test") + "</p>";
      if (pairProtection(c, host.iso()) === "pending")
        h += '<p class="coach-small">Retention eligible ' + host.escape(host.date(c.lastTargetedAt + host.dayMs()).toLocaleString()) + "</p>";
      if (recent.length) {
        var xs = recent.slice(0, 10).reverse();
        h += '<div class="coach-small" style="margin-top:10px">Last ' + xs.length + " exact mistake counts \xB7 14-day clean/mostly " + Math.round(q / recent.length * 100) + "% \xB7 average " + avg + '</div><div class="coach-trend">' + xs.map(function(e) {
          return '<span class="' + (e.mistakes > 3 || e.hand !== "relaxed" ? "bad" : "") + '" style="height:' + Math.min(100, Math.max(7, e.mistakes * 9)) + '%" title="' + host.escape(e.mistakes + " mistakes at " + e.bpmVal + " BPM") + '"></span>';
        }).join("") + '</div><div class="coach-small mono">' + xs.map(function(e) {
          return e.mistakes;
        }).join(" \xB7 ") + "</div>";
      }
      var all = host.state().log.filter(function(e) {
        return e.type === "pair" && e.pairName === k + " " + p && e.coachSessionId && e.coachPurpose === "consolidate" && e.bpmVal === c.working;
      });
      var dates = Array.from(
        new Set(
          all.map(function(e) {
            return e.dayKey;
          })
        )
      );
      if (dates.length >= 3 && c.days.length === 0)
        h += '<p class="coach-notice warn">Three practice days without qualification: inspect technique and workload.</p>';
      if (dates.length >= 7) {
        var first = all.filter(function(e) {
          return e.dayKey === dates[dates.length - 1] && e.mistakes != null;
        }), last = all.filter(function(e) {
          return e.dayKey === dates[0] && e.mistakes != null;
        });
        var av = function(a) {
          return a.length ? a.reduce(function(s, e) {
            return s + e.mistakes;
          }, 0) / a.length : null;
        };
        var f = av(first), l = av(last);
        if (f != null && l != null && l >= f)
          h += '<p class="coach-notice warn">' + (dates.length >= 14 ? "14+ practice days: redesign exercise with coach." : "7+ practice days without lower mistake average: coach review.") + "</p>";
      }
      return h + "</div>";
    }
    return { crProgressSmall, crBpmMetrics, crSkillProgress };
  }

  // src/ui/practice-summary.mjs
  function createPracticeSummary(host) {
    function asciiMeta(m) {
      return (m || "").replace(/\u00b7/g, " | ").replace(/\u2192/g, "->").replace(/\u2713/g, "[clean]").replace(/\u2717/g, "[sloppy]").replace(/~/g, "[half]");
    }
    function bar(n, total) {
      var s = "";
      for (var i = 0; i < total; i++) {
        s += i < n ? "#" : "-";
      }
      return s;
    }
    function exportText() {
      var L = [];
      var line = "==================================================";
      L.push(line);
      L.push("        GUITAR TRAINER  -  PRACTICE SUMMARY");
      L.push(line);
      L.push("Exported : " + host.date().toLocaleString());
      L.push("Streak   : " + (host.state().streak || 0) + " day(s)");
      L.push("Sessions : " + (host.state().total || 0) + " total");
      L.push("");
      L.push(line);
      L.push("  WHERE TO START NEXT TIME");
      L.push(line);
      var todo = [];
      host.keys().forEach(function(k) {
        if (!host.chordsAllClean(k.id)) {
          var need = k.loop.filter(function(c) {
            return !host.state().chords[k.id][c];
          });
          todo.push("Key of " + k.id + ": confirm chords clean -> " + need.join(", "));
          return;
        }
        if (!host.enginesUnlocked(k.id)) {
          host.pairsForKey(k).forEach(function(pn) {
            var pd = host.state().pairs[k.id][pn];
            if (!host.pairPassed(k.id, pn)) {
              var hint;
              if (pd.bestPassed > 0 && pd.bestPassed < host.unlockBpm()) {
                hint = "passed " + pd.bestPassed + " BPM, climb toward " + host.unlockBpm() + " (now " + pd.curStreak + "/" + host.unlockStreak() + " @ " + pd.curBpm + ")";
              } else if (pd.curStreak > 0) {
                hint = pd.curStreak + "/" + host.unlockStreak() + " at " + pd.curBpm + " BPM, " + (host.unlockStreak() - pd.curStreak) + " more clean at this speed";
              } else {
                hint = "start ~45 BPM, target " + host.unlockBpm() + "+";
              }
              todo.push("Key of " + k.id + " switch " + asciiMeta(pn) + ": " + hint);
            }
          });
        } else {
          var lowest = null;
          host.engines().forEach(function(en) {
            var ed = host.state().engines[k.id][en.n];
            if (lowest === null || ed.bestPassed < host.state().engines[k.id][lowest].bestPassed)
              lowest = en.n;
          });
          var led = host.state().engines[k.id][lowest];
          var lname = host.engines()[lowest - 1].name;
          if (led.bestPassed > 0) {
            todo.push(
              "Key of " + k.id + ": engines open. Weakest = E" + lowest + " " + lname + " (best " + led.bestPassed + ", now " + led.curStreak + "/" + host.unlockStreak() + " @ " + led.curBpm + ")"
            );
          } else {
            todo.push(
              "Key of " + k.id + ": engines open. Start E" + lowest + " " + lname + " - set your strum speed and build a streak"
            );
          }
        }
      });
      if (!todo.length) todo.push("All gates passed. Push BPM higher and add engines.");
      todo.forEach(function(t) {
        L.push("  - " + t);
      });
      L.push("");
      L.push(line);
      L.push("  PROGRESS BY KEY");
      L.push(line);
      host.keys().forEach(function(k) {
        var phase = host.enginesUnlocked(k.id) ? "ENGINES UNLOCKED" : host.chordsAllClean(k.id) ? "switch phase" : "chord phase";
        L.push("");
        L.push("  Key of " + k.id + "   [" + phase + "]");
        L.push(
          "    chords: " + k.loop.map(function(c) {
            return c + (host.state().chords[k.id][c] ? "(ok)" : "(--)");
          }).join("  ")
        );
        host.pairsForKey(k).forEach(function(pn) {
          var pd = host.state().pairs[k.id][pn];
          var best = pd.bestPassed > 0 ? "best " + pd.bestPassed : "not passed";
          var tag = host.pairPassed(k.id, pn) ? "  <-- UNLOCKED" : "";
          L.push(
            "    " + padRight(asciiMeta(pn), 9) + " [" + bar(pd.curStreak, host.unlockStreak()) + "] now " + pd.curStreak + "/" + host.unlockStreak() + " @ " + pd.curBpm + "   (" + best + ")" + tag
          );
          if (pd.sprintBest > 0) {
            L.push(
              "        sprint best: " + pd.sprintBest + " switches/1min" + (pd.sprintDate ? " (set " + pd.sprintDate + ")" : "")
            );
          }
        });
        if (host.enginesUnlocked(k.id)) {
          L.push("    engines:");
          host.engines().forEach(function(en) {
            var ed = host.state().engines[k.id][en.n];
            if (ed.bestPassed > 0 || ed.curStreak > 0) {
              var eb = ed.bestPassed > 0 ? "best " + ed.bestPassed : "in progress";
              L.push(
                "      " + padRight("E" + en.n + " " + en.name, 22) + " [" + bar(ed.curStreak, host.unlockStreak()) + "] " + ed.curStreak + "/" + host.unlockStreak() + " @ " + ed.curBpm + "  (" + eb + ")"
              );
            }
          });
        }
      });
      L.push("");
      if (host.state().songs && host.state().songs.length) {
        L.push(line);
        L.push("  SONG LIST");
        L.push(line);
        L.push("");
        host.state().songs.forEach(function(sg) {
          L.push("  " + sg.name + "   [" + (host.statusLabels()[sg.status] || sg.status) + "]");
          var bits = [];
          if (sg.key) bits.push("key " + asciiMeta(sg.key));
          if (sg.chords) bits.push("chords " + asciiMeta(sg.chords));
          if (sg.mins) bits.push(host.round1(sg.mins) + " min/run");
          if (sg.strum) bits.push("strum " + asciiMeta(sg.strum));
          if (bits.length) L.push("    " + bits.join("  |  "));
          L.push(
            "    practiced today: " + (sg.todayCount || 0) + "x" + (sg.mins ? " = " + host.round1((sg.todayCount || 0) * (sg.mins || 0)) + " min" : "") + "   all-time: " + (sg.totalCount || 0) + "x"
          );
          L.push("");
        });
      }
      L.push(line);
      L.push("  SESSION LOG");
      L.push(line);
      var byDay = {}, order = [];
      host.state().log.slice().reverse().forEach(function(e) {
        var dk = e.dayKey || "unknown";
        if (!byDay[dk]) {
          byDay[dk] = [];
          order.push(dk);
        }
        byDay[dk].push(e);
      });
      if (!order.length) L.push("  (no sessions logged)");
      order.reverse().forEach(function(dk) {
        var items = byDay[dk];
        var sec2 = 0;
        items.forEach(function(e) {
          if (e.secs) sec2 += e.secs;
        });
        L.push("");
        L.push("  --- " + host.dayHeading(dk) + "  |  " + Math.round(sec2 / 60) + " min total ---");
        items.slice().reverse().forEach(function(e) {
          L.push(
            "    " + padRight(e.time, 8) + " " + padRight(host.typeLabels()[e.type] || "", 12) + " " + asciiMeta(e.head || "") + "  ::  " + asciiMeta(e.meta)
          );
        });
      });
      L.push("");
      L.push(line);
      L.push("  Keep it honest. A clean 50 beats a sloppy 70.");
      L.push(line);
      host.downloadFile(
        "guitar-trainer-summary-" + host.stamp() + ".txt",
        L.join("\r\n"),
        "text/plain",
        true
      );
    }
    function padRight(s, n) {
      s = "" + s;
      while (s.length < n) s += " ";
      return s;
    }
    return { asciiMeta, bar, exportText, padRight };
  }

  // src/ui/plan-controls.mjs
  function createPlanControls(host) {
    const element2 = (id2) => host.document().getElementById(id2);
    function legacyApply() {
      const r = host.legacyParse(element2("planText").value);
      if (r.err) {
        host.notify("Plan not applied", r.err);
        return;
      }
      host.state().plan = r.plan;
      host.state().slotCache = null;
      host.save();
      host.renderPlan();
      host.renderDaily();
      host.notify("Plan applied", "Week of " + r.plan.weekOf + ". The Today card now follows it.");
    }
    function legacyClear() {
      if (!host.confirm("Clear the weekly plan? The card goes back to its defaults.")) return;
      host.state().plan = null;
      host.state().slotCache = null;
      host.save();
      element2("planText").value = "";
      host.renderPlan();
      host.renderDaily();
    }
    function load() {
      element2("planFile").click();
    }
    function legacyFile(inp) {
      const f = inp.files && inp.files[0];
      inp.value = "";
      if (!f) return;
      if (f.size === 0) {
        host.notify("Plan not loaded", "The file is empty.");
        return;
      }
      if (f.size > 1e5) {
        host.notify("Plan not loaded", "That file is too big to be a plan (over 100 KB).");
        return;
      }
      const rd = host.reader();
      rd.onload = function() {
        const txt = String(rd.result || "").replace(/^\uFEFF/, "");
        const r = host.legacyParse(txt);
        if (r.err) {
          host.notify("Plan not loaded", r.err);
          return;
        }
        host.state().plan = r.plan;
        host.state().slotCache = null;
        host.save();
        element2("planText").value = txt;
        host.renderPlan();
        host.renderDaily();
        host.notify("Plan loaded", "Week of " + r.plan.weekOf + ". The Today card now follows it.");
      };
      rd.onerror = function() {
        host.notify("Plan not loaded", "The file could not be read.");
      };
      rd.readAsText(f);
    }
    function guidedApply() {
      host.applyWeekly(element2("planText").value);
    }
    function guidedClear() {
      if (host.active() || host.running() || host.pending()) {
        host.notify("Finish first", "Save the active session before clearing a plan.");
        return;
      }
      const c = host.coach();
      const day2 = host.iso();
      if (c.plan?.days?.[day2] && ((host.state().log || []).some((r) => allocationDay(r.dayKey) === day2 && r.coachTaskId) || (Array.isArray(c.allocationRests) ? c.allocationRests : []).some(
        (r) => allocationDay(r.day) === day2
      ))) {
        host.notify(
          "Finish today",
          "Today already contains guided work. Keep this schedule until tomorrow."
        );
        return;
      }
      if (!host.confirm(
        "Restore the default schedule? Your data and consolidation progress are preserved."
      ))
        return;
      if (c.plan) c.planHistory.push(c.plan);
      c.plan = host.copy(host.pilot());
      element2("planText").value = "";
      host.save();
      host.renderAll();
    }
    function guidedFile(inp) {
      const f = inp.files && inp.files[0];
      inp.value = "";
      if (!f) return;
      if (f.size > 1e6) {
        host.notify("Plan too large", "Maximum file size is 1 MB.");
        return;
      }
      const r = host.reader();
      r.onload = function() {
        host.applyWeekly(String(r.result || ""));
      };
      r.onerror = function() {
        host.notify("Plan not loaded", "Could not read file.");
      };
      r.readAsText(f);
    }
    function optionalError(e) {
      const el = element2("x734Error");
      if (el) el.textContent = e.message;
      host.notify("Extra practice", host.escape(e.message));
    }
    async function optionalFile(e) {
      if (e.target.id !== "x734File") return;
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        if (f.size > 5e4) throw Error("Extra file too large.");
        host.importOptional(JSON.parse((await f.text()).replace(/^\uFEFF/, "")));
      } catch (err) {
        host.optionalError(err);
      } finally {
        e.target.value = "";
      }
    }
    function reopenDraft() {
      const manager = element2("gtOptionalManager");
      if (manager) {
        manager.setAttribute("open", "");
        manager.querySelector("#gtOptionalFields details")?.setAttribute("open", "");
        return;
      }
      host.document().querySelector("#x734Panel details")?.setAttribute("open", "");
      host.document().querySelector("#x734Panel details details")?.setAttribute("open", "");
    }
    function optionalDraft(b) {
      if (b.id === "x734Add" && host.free()) {
        const a = {
          action: element2("x734Action").value,
          seconds: Number(element2("x734Minutes").value) * 60,
          bpm: element2("x734Bpm").value ? Number(element2("x734Bpm").value) : null,
          level: Number(element2("x734Level").value),
          quiet: element2("x734Quiet").checked,
          instructions: element2("x734Note").value
        };
        const v = host.parseOptional({
          format: host.format(),
          id: "draft",
          date: host.iso(),
          tasks: [...host.draft(), a]
        });
        const why = host.blocked(a);
        if (why) throw Error(why);
        host.replaceDraft(v.tasks);
        host.library();
        reopenDraft();
      }
      if (b.dataset.x734Remove != null) {
        host.draft().splice(+b.dataset.x734Remove, 1);
        host.library();
        reopenDraft();
      }
      if (b.id === "x734Create" && host.free()) {
        if (host.importOptional({
          format: host.format(),
          id: "manual-" + host.now(),
          date: host.iso(),
          tasks: host.draft()
        })) {
          host.replaceDraft([]);
          host.library();
        }
      }
    }
    return {
      legacyApply,
      legacyClear,
      load,
      legacyFile,
      guidedApply,
      guidedClear,
      guidedFile,
      optionalError,
      optionalFile,
      optionalDraft
    };
  }

  // src/practice/daily-observation.mjs
  function createDailyObservation(host) {
    function save() {
      const c = host.coach();
      const old = host.copy(c.dailyNotes737 || {});
      c.dailyNotes737 = {
        ...old,
        [host.iso()]: host.document().getElementById("t737DailyNote").value.slice(0, 2e3)
      };
      try {
        host.safeSave();
        host.notify("Observation saved", "Included in your next backup.");
      } catch (e) {
        c.dailyNotes737 = old;
        host.notify("Not saved", "Export backup and retry.");
      }
    }
    return { save };
  }

  // src/ui/backup-controls.mjs
  function legacyAssign(target2, key, value) {
    if (target2 === null || target2 === void 0) target2[key] = value;
    else Reflect.set(Object(target2), key, value, target2);
  }
  function createBackupControls(host) {
    function refreshStatus() {
      const status2 = host.exporter().status();
      for (const element2 of host.document().querySelectorAll("[data-gt-backup-status]")) {
        element2.classList.toggle("warn", status2.due);
        element2.innerHTML = host.statusContents(status2);
      }
    }
    function ready() {
      if (host.pain()) throw Error("Retry the safety stop before importing a backup.");
      if (host.store().reloadRequired) throw Error("Reopen the saved app before importing again.");
      if (host.store().conflicted)
        throw Error(
          "Saved storage changed or was unreadable. Reopen the latest saved app before importing."
        );
      if (host.active() || host.running() || host.pending()) {
        throw Error("Save or discard the active session before importing.");
      }
    }
    function legacyImport(file) {
      const reader = host.reader();
      reader.onload = function() {
        try {
          const data = JSON.parse(reader.result);
          const incoming = data.state || data;
          if (!incoming || !incoming.pairs || !incoming.chords) throw Error("not a valid backup");
          if (!host.confirm("Import this backup? It will REPLACE your current progress and log."))
            return;
          host.adopt(incoming);
          if (!host.state().log) host.state().log = [];
          if (typeof host.state().streak !== "number") host.state().streak = 0;
          if (typeof host.state().total !== "number") host.state().total = 0;
          delete host.state().engBpm;
          if (!host.state().chords) host.state().chords = {};
          if (!host.state().pairs) host.state().pairs = {};
          if (!host.state().engines) host.state().engines = {};
          host.keys().forEach(function(k) {
            if (!host.state().chords[k.id]) legacyAssign(host.state().chords, k.id, {});
            k.loop.forEach(function(c) {
              if (typeof host.state().chords[k.id][c] !== "boolean")
                legacyAssign(host.state().chords[k.id], c, false);
            });
            if (!host.state().pairs[k.id]) legacyAssign(host.state().pairs, k.id, {});
            host.pairs(k).forEach(function(p) {
              legacyAssign(
                host.state().pairs[k.id],
                p,
                host.migratePair(host.state().pairs[k.id][p])
              );
            });
            if (!host.state().engines[k.id]) legacyAssign(host.state().engines, k.id, {});
            host.engines().forEach(function(en) {
              legacyAssign(
                host.state().engines[k.id],
                en.n,
                host.migrateEng(host.state().engines[k.id][en.n])
              );
            });
          });
          if (!Array.isArray(host.state().songs)) host.state().songs = [];
          host.state().songs.forEach(function(sg) {
            host.migrateSong(sg);
          });
          host.save();
          host.legacyRender();
          host.alert("Backup imported successfully.");
        } catch (err) {
          host.alert("Import failed: " + (err.message || "invalid file"));
        }
      };
      reader.readAsText(file);
    }
    function importFile(file) {
      if (host.busy()) {
        host.notify("Import in progress", "Wait for the current backup file to finish.");
        return;
      }
      try {
        host.assertReady();
      } catch (error) {
        host.notify("Finish first", host.escape(error.message));
        return;
      }
      host.setBusy(true);
      let activeRead = true;
      function release() {
        activeRead = false;
        host.setBusy(false);
      }
      function readFailed(message) {
        if (!activeRead) return;
        release();
        host.notify("Import failed", message);
      }
      try {
        const reader = host.reader();
        reader.onload = function() {
          if (!activeRead) return;
          try {
            host.backups().restore(reader.result, {
              assertReady: () => host.assertReady(),
              confirm: (count) => host.confirm(
                "Replace the current state with this backup? Export your current backup first if needed. " + count + " log entries will be imported."
              ),
              prepare(next) {
                return host.store().prepareRestore(() => {
                  const previous = host.state();
                  host.adopt(next);
                  try {
                    host.ensure();
                    return host.state();
                  } finally {
                    host.adopt(previous);
                  }
                });
              },
              persist: (next) => host.store().writeRestore(next),
              adopt: (next) => {
                host.adopt(next);
              },
              finish(incoming) {
                host.store().refreshRestored(() => {
                  for (const id2 of Object.keys(host.timers())) {
                    host.clearInterval(host.timers()[id2].iv);
                    delete host.timers()[id2];
                  }
                  host.resetDrafts();
                  host.restore();
                  host.renderAll();
                  host.refreshStatus();
                });
                host.notify("Backup imported", incoming.log.length + " historical records restored.");
              },
              failed(error, phase) {
                const message = phase === "validation" ? "This file could not be validated as a Guitar Trainer backup." : error?.message || "Backup could not be restored.";
                host.notify("Import failed", host.escape(message));
              },
              refreshFailed() {
                host.store().requireReload();
                try {
                  host.mountRestoreNotice();
                } catch {
                  host.notify(
                    "Backup saved",
                    "Refresh incomplete. Reopen the latest saved app before practicing."
                  );
                }
              }
            });
          } finally {
            release();
          }
        };
        reader.onerror = function() {
          readFailed("Could not read the file.");
        };
        reader.onabort = function() {
          readFailed("File read canceled.");
        };
        reader.readAsText(file);
      } catch {
        readFailed("Could not read the file.");
      }
    }
    function picker() {
      host.document().getElementById("importFile").click();
    }
    function legacySelection(input) {
      if (input.files && input.files[0]) host.legacyImport(input.files[0]);
      input.value = "";
    }
    function guidedSelection(input) {
      const f = input.files && input.files[0];
      if (f) host.guidedImport(f);
      input.value = "";
    }
    function rawBackup() {
      try {
        const storage = {
          gt4: host.storage().getItem("gt4"),
          gt4pending: host.storage().getItem("gt4pending")
        };
        host.download(
          "guitar-trainer-emergency-" + host.stamp() + ".json",
          JSON.stringify(
            {
              format: "guitar-trainer-raw-recovery-1",
              captured: host.date().toISOString(),
              origin: host.origin(),
              storage
            },
            null,
            2
          ),
          "application/json"
        );
      } catch {
        host.notify("Backup unavailable", "Use recover.html at the same website address.");
      }
    }
    function recoveryClick(e) {
      const b = e.target.closest(
        "[data-u732-pause],[data-u732-restart],[data-u732-discard],[data-u732-raw]"
      );
      if (!b) return;
      e.preventDefault();
      if (b.hasAttribute("data-u732-raw")) host.rawBackup();
      else if (b.hasAttribute("data-u732-pause"))
        host.pause("Paused \u2014 resume or discard when ready.");
      else host.discard(b.hasAttribute("data-u732-restart"));
    }
    function mountEmergencyButton() {
      const b = host.document().createElement("button");
      b.type = "button";
      b.className = "coach-icon";
      b.textContent = "Backup";
      b.setAttribute("aria-label", "Emergency storage backup");
      b.dataset.u732Raw = "1";
      host.document().getElementById("appHeader").append(b);
      return b;
    }
    return {
      refreshStatus,
      ready,
      legacyImport,
      importFile,
      picker,
      legacySelection,
      guidedSelection,
      rawBackup,
      recoveryClick,
      mountEmergencyButton
    };
  }

  // src/ui/storage-coordination.mjs
  function createStorageCoordination(host) {
    function strictWrite() {
      host.store().write(host.state());
    }
    function ordinarySave() {
      if (host.pain()) return;
      host.store().save(host.state(), (error) => {
        host.notify(
          "Storage not saved",
          host.escape(error.message || "Export an emergency backup before continuing.")
        );
      });
    }
    function changed(event) {
      if (!host.store().observeChange(event)) return;
      host.stopDemo();
      try {
        host.pause(
          "Another tab changed practice storage. Stop. Export a standard backup of unsaved work before reopening."
        );
      } catch {
      }
      host.notify(
        "Storage changed in another tab",
        "Do not continue from this stale tab. Export a standard backup of unsaved work; keep both copies for review."
      );
    }
    function begin(previous) {
      if (host.pain()) return host.painNotice();
      if (host.store().conflicted)
        return host.notify(
          "Stale tab",
          "Close this tab and reopen the app after exporting any unsaved work."
        );
      return previous();
    }
    function listening(previous) {
      if (host.pain()) return host.painNotice();
      if (host.store().conflicted) return host.notify("Stale tab", "Reopen the latest saved app.");
      return previous();
    }
    function song(previous, mode) {
      if (host.pain()) return host.painNotice();
      if (host.store().conflicted) return host.notify("Stale tab", "Reopen the latest saved app.");
      return previous(mode);
    }
    return { strictWrite, ordinarySave, changed, begin, listening, song };
  }
  function requestPersistentStorage(host) {
    try {
      if (host.navigator().storage && host.navigator().storage.persist) {
        host.navigator().storage.persist().then(function(ok) {
          host.setPersist(!!ok);
          host.renderToday();
        }).catch(function() {
        });
      }
    } catch {
    }
  }

  // src/practice/legacy-gates.mjs
  function createLegacyGates(host) {
    function chordsAllClean(keyId) {
      var c = host.state.chords[keyId];
      return Object.keys(c).every(function(k) {
        return c[k] === true;
      });
    }
    function pairPassed(keyId, pairName) {
      var p = host.state.pairs[keyId][pairName];
      return p.bestPassed >= host.UNLOCK_BPM;
    }
    function enginesUnlocked(keyId) {
      if (!host.chordsAllClean(keyId)) return false;
      var pairs = host.state.pairs[keyId];
      return Object.keys(pairs).every(function(pn) {
        return host.pairPassed(keyId, pn);
      });
    }
    function parseTid(id2) {
      if (id2.indexOf("sw-") === 0 || id2.indexOf("sp-") === 0) {
        var rest = id2.slice(3), d = rest.indexOf("-"), k = rest.slice(0, d), slug = rest.slice(d + 1), pn = null;
        if (host.state.pairs[k])
          Object.keys(host.state.pairs[k]).forEach(function(x) {
            if (x.replace(/[^A-Za-z0-9]/g, "") === slug) pn = x;
          });
        return { kind: id2.slice(0, 2), k, pn };
      }
      if (id2.indexOf("eng-") === 0) {
        var p = id2.slice(4).split("-");
        return { kind: "eng", k: p[0], n: +p[1] };
      }
      return null;
    }
    function countToday(type, head, minSecs, prefix) {
      return host.todayLogs().filter(function(e) {
        return e.type === type && (prefix ? e.head && e.head.indexOf(head) === 0 : e.head === head) && (e.secs || 0) >= minSecs;
      }).length;
    }
    function listStatus(id2, st) {
      var pt = host.parseTid(id2);
      if (!pt) return "ok";
      if (pt.kind === "sp") return pt.k === "A" && host.curDow() === 6 ? "ok" : "off";
      if (pt.k === "A") {
        if (pt.kind !== "sw" || !(st.t.aN > 0)) return "off";
        if (st.a.count >= st.t.aN) return "done";
        var per = {}, cov = 0;
        host.A_PAIRS.forEach(function(p) {
          per[p] = host.countToday("pair", "Key of A \xB7 " + p, host.MIN_SEC, false);
          if (per[p] > 0) cov++;
        });
        if (pt.pn && per[pt.pn] >= 1 && cov < 4 && st.t.aN >= 4) return "cover";
        return "ok";
      }
      if (st.t.maintSec <= 0) return "off";
      var tasks = host.maintTasks();
      if (pt.kind === "sw") {
        var need = tasks.filter(function(x) {
          return x.kind === "pair" && x.k === pt.k && x.pn === pt.pn;
        }).length;
        if (need <= 0) return "off";
        return host.countToday(
          "pair",
          "Key of " + pt.k + " \xB7 " + pt.pn,
          host.MIN_SEC_MAINT,
          false
        ) < need ? "ok" : "done";
      }
      var need2 = tasks.filter(function(x) {
        return x.kind === "eng" && x.k === pt.k && x.n === pt.n;
      }).length;
      if (need2 <= 0) return "off";
      return host.countToday(
        "engine",
        "Key of " + pt.k + " \xB7 Eng " + pt.n + " ",
        host.MIN_SEC_MAINT,
        true
      ) < need2 ? "ok" : "done";
    }
    function onTodaysList(id2, st) {
      return host.listStatus(id2, st) === "ok";
    }
    function lockReasonFor(id2) {
      var st = host.dayStatus(), m = host.dayMode();
      if (id2.indexOf("wu") === 0 || id2 === "sq") {
        var i = parseInt(id2.slice(2), 10);
        if (st.complete) return null;
        if (id2 === "sq" && !st.core.sqReq)
          return "Skipped on a Hands rest day: the squeeze walk loads the index.";
        if (st.core.complete)
          return "Warm-up core is done and locked. Extra drills open when today's target is met.";
        if (id2 !== "sq" && st.core.pool.indexOf(i) < 0)
          return "Not in today's core. It opens as an extra drill after today's target.";
        if (id2 === "sq" && st.core.sqDone)
          return "Done today. The squeeze walk is finished. Extras open after the whole list.";
        if (id2 !== "sq" && st.core.done(i))
          return "Done today. This drill is finished. Extra drills open after the whole list.";
        return null;
      }
      var kid = null;
      if (id2.indexOf("sw-") === 0 || id2.indexOf("sp-") === 0) kid = id2.slice(3).split("-")[0];
      else if (id2.indexOf("eng-") === 0) kid = id2.slice(4).split("-")[0];
      if (kid === null) return null;
      if (m === "rest") return "Hands rest day: no switch or engine sessions today.";
      if (!st.core.complete) return "Finish the warm-up core first (" + st.core.remaining + " left).";
      if (kid !== "A" && !st.aMet)
        return "Finish today's Key A block first (" + st.a.count + "/" + st.t.aN + " sessions).";
      if (!st.complete) {
        var ls = host.listStatus(id2, st);
        if (ls === "done")
          return "Done today. This one is finished. Free choice opens after the whole list, songs included.";
        if (ls === "cover") return "Do all four Key A pairs once first, then repeat.";
        if (ls !== "ok")
          return "Not on today's list. Free choice opens after the whole list, songs included.";
      }
      return null;
    }
    function lastEntryFor(type, head) {
      for (var i = 0; i < host.state.log.length; i++) {
        var e = host.state.log[i];
        if (e.type === type && e.head === head) return e;
      }
      return null;
    }
    function targetBpm(cur, streak, last) {
      if (streak >= host.UNLOCK_STREAK) return cur + 2;
      if (streak === 0 && last && (last.meta || "").indexOf("mostly clean") < 0)
        return Math.max(30, cur - 2);
      return cur;
    }
    function slugOf(s) {
      return s.replace(/[^A-Za-z0-9]/g, "");
    }
    function targetWhy(cur, streak, last) {
      if (streak >= host.UNLOCK_STREAK) return host.UNLOCK_STREAK + " clean at " + cur + ", so +2";
      if (streak === 0 && last && (last.meta || "").indexOf("mostly clean") < 0)
        return "last pass at " + cur + " was not clean, so -2";
      if (streak > 0)
        return "building the streak: " + streak + "/" + host.UNLOCK_STREAK + " at " + cur;
      return "starting point";
    }
    function lastEngEntry(k, n) {
      var pre = "Key of " + k + " \xB7 Eng " + n + " ";
      for (var i = 0; i < host.state.log.length; i++) {
        var e = host.state.log[i];
        if (e.type === "engine" && e.head && e.head.indexOf(pre) === 0) return e;
      }
      return null;
    }
    function pairTarget(k, pn) {
      var ovp = host.planBpmOverride(k + "|" + pn);
      if (ovp != null) return ovp;
      var pd = host.state.pairs[k][pn];
      return host.targetBpm(
        pd.curBpm,
        pd.curStreak,
        host.lastEntryFor("pair", "Key of " + k + " \xB7 " + pn)
      );
    }
    function engTarget(k, n) {
      var ove = host.planBpmOverride(k + "|" + n);
      if (ove != null) return ove;
      var ed = host.state.engines[k][n];
      var pre = "Key of " + k + " \xB7 Eng " + n + " ";
      var last = null;
      for (var i = 0; i < host.state.log.length; i++) {
        var e = host.state.log[i];
        if (e.type === "engine" && e.head && e.head.indexOf(pre) === 0) {
          last = e;
          break;
        }
      }
      return host.targetBpm(ed.curBpm, ed.curStreak, last);
    }
    return {
      chordsAllClean,
      pairPassed,
      enginesUnlocked,
      parseTid,
      countToday,
      listStatus,
      onTodaysList,
      lockReasonFor,
      lastEntryFor,
      targetBpm,
      slugOf,
      targetWhy,
      lastEngEntry,
      pairTarget,
      engTarget
    };
  }

  // src/plans/legacy-planning.mjs
  function createLegacyPlanning(host) {
    function curDow() {
      return new host.Date().getDay();
    }
    function dayMode() {
      return host.state.dayMode && host.state.dayMode.day === host.todayKey() ? host.state.dayMode.mode : "normal";
    }
    function isAHead(h) {
      return !!h && h.indexOf("Key of A \xB7") === 0;
    }
    function coreStatus() {
      var dow = host.curDow(), tl = host.todayLogs(), m = host.dayMode();
      var short = m === "short", pick = dow === 0 && !short;
      var nIdx = short ? [] : pick ? host.WU_NINJA : host.WU_SCHED[dow].n, rIdx = short ? [] : pick ? host.WU_RUB : host.WU_SCHED[dow].r;
      var fixed = short ? [0] : host.WU_FIXED;
      var sqReq = m !== "rest";
      function done(i) {
        return tl.some(function(e) {
          return e.type === "warmup" && e.head === host.WARMUPS[i].name;
        });
      }
      var fixedLeft = fixed.filter(function(i) {
        return !done(i);
      }).length;
      var nDone = nIdx.filter(done).length, rDone = rIdx.filter(done).length;
      var needN = short ? 0 : pick ? 1 : nIdx.length, needR = short ? 0 : pick ? 2 : rIdx.length;
      var sqDone = tl.some(function(e) {
        return e.type === "warmup" && e.head === host.SQ_NAME;
      });
      var remaining = fixedLeft + Math.max(0, needN - nDone) + Math.max(0, needR - rDone) + (sqReq && !sqDone ? 1 : 0);
      var pool = fixed.concat(nIdx, rIdx).sort(function(a, b) {
        return a - b;
      });
      return {
        pick,
        short,
        sqReq,
        nIdx,
        rIdx,
        needN,
        needR,
        remaining,
        complete: remaining === 0,
        pool,
        done,
        sqDone
      };
    }
    function aToday() {
      var cnt = 0, sec2 = 0;
      host.todayLogs().forEach(function(e) {
        if (e.type === "pair" && host.isAHead(e.head)) {
          sec2 += e.secs || 0;
          if ((e.secs || 0) >= host.MIN_SEC) cnt++;
        }
      });
      return { count: cnt, sec: sec2 };
    }
    function maintToday() {
      var sec2 = 0;
      host.todayLogs().forEach(function(e) {
        if ((e.type === "pair" && !host.isAHead(e.head) || e.type === "engine") && (e.secs || 0) >= host.MIN_SEC_MAINT)
          sec2 += e.secs;
      });
      return { sec: sec2 };
    }
    function targets() {
      var m = host.dayMode(), dow = host.curDow();
      if (m === "rest") return { aN: 0, maintSec: 0, songSec: 0 };
      if (m === "short") return { aN: 1, maintSec: 0, songSec: 1 };
      if (dow === 0) return { aN: 0, maintSec: host.PLAN.maintSec, songSec: host.PLAN.songMin * 60 };
      return { aN: host.PLAN.aN, maintSec: host.PLAN.maintSec, songSec: host.PLAN.songMin * 60 };
    }
    function songsToday() {
      var sec2 = 0;
      host.todayLogs().forEach(function(e) {
        if (e.type === "song") sec2 += e.secs || 0;
      });
      return { sec: sec2 };
    }
    function dayStatus() {
      var core = host.coreStatus(), t = host.targets(), a = host.aToday(), mt = host.maintToday();
      var aMet = a.count >= t.aN, mMet = mt.sec >= t.maintSec, sg = host.songsToday(), sMet = sg.sec >= t.songSec;
      var open123 = core.complete && aMet && mMet;
      return {
        core,
        t,
        a,
        m: mt,
        s: sg,
        aMet,
        mMet,
        sMet,
        open123,
        complete: open123 && sMet
      };
    }
    function lastEngTsBeforeToday(k, n) {
      var pre = "Key of " + k + " \xB7 Eng " + n + " ", tk = host.todayKey();
      for (var i = 0; i < host.state.log.length; i++) {
        var e = host.state.log[i];
        if (e.type === "engine" && e.dayKey !== tk && e.head && e.head.indexOf(pre) === 0)
          return e.ts || 0;
      }
      return 0;
    }
    function stalestEng(k, list2, count) {
      return list2.slice().sort(function(a, b) {
        var d = host.lastEngTsBeforeToday(k, a) - host.lastEngTsBeforeToday(k, b);
        return d !== 0 ? d : a - b;
      }).slice(0, count);
    }
    function defaultPairs(K) {
      return K === "G" ? ["G\u2192C", "Em\u2192G"] : ["G\u2192A", "A\u2192Em"];
    }
    function computePairSlots(K) {
      var pl = host.activePlan(), out = [], def = host.defaultPairs(K);
      if (pl && pl.switches && Array.isArray(pl.switches[K])) {
        pl.switches[K].forEach(function(raw) {
          var nm = String(raw).replace(/->/g, "\u2192").replace(/\s+/g, "").toLowerCase(), hit = null;
          Object.keys(host.state.pairs[K] || {}).forEach(function(pn) {
            if (pn.replace(/\s+/g, "").toLowerCase() === nm) hit = pn;
          });
          if (hit && out.indexOf(hit) < 0 && out.length < 2) out.push(hit);
        });
      }
      def.forEach(function(pn) {
        if (out.length < 2 && out.indexOf(pn) < 0) out.push(pn);
      });
      return out;
    }
    function slotCacheObj() {
      var tk0 = host.todayKey(), pk0 = host.state.plan && host.state.plan.weekOf || "";
      if (!host.state.slotCache || host.state.slotCache.day !== tk0 || host.state.slotCache.plan !== pk0)
        host.state.slotCache = { day: tk0, plan: pk0 };
      return host.state.slotCache;
    }
    function pairSlots(K) {
      var c = host.slotCacheObj(), key = "P" + K;
      if (c[key] && c[key].length === 2 && c[key].every(function(pn) {
        return !!(host.state.pairs[K] && host.state.pairs[K][pn]);
      }))
        return c[key].slice();
      var out = host.computePairSlots(K);
      c[key] = out.slice();
      host.save();
      return out;
    }
    function maintTasks() {
      var dow = host.curDow(), isG = dow !== 2 && dow !== 4 && dow !== 6, t = [], K = isG ? "G" : "D";
      host.pairSlots(K).forEach(function(pn) {
        t.push({ kind: "pair", k: K, pn });
      });
      var slots = host.engineSlots(K), seen = {};
      slots.forEach(function(n) {
        seen[n] = (seen[n] || 0) + 1;
        t.push({
          kind: "eng",
          k: K,
          n,
          occ: seen[n],
          of: slots.filter(function(x) {
            return x === n;
          }).length
        });
      });
      return t;
    }
    function weakestA() {
      var tl = host.todayLogs();
      for (var i = 0; i < tl.length; i++) {
        var e = tl[i];
        if (e.type === "pair" && host.isAHead(e.head) && (e.meta || "").indexOf("mostly clean") < 0) {
          var pn = e.head.split(" \xB7 ")[1];
          if (host.A_PAIRS.indexOf(pn) >= 0) return pn;
        }
      }
      var best = host.A_PAIRS[0];
      host.A_PAIRS.forEach(function(pn2) {
        var a = host.state.pairs.A[pn2], b = host.state.pairs.A[best];
        if (a.curBpm < b.curBpm || a.curBpm === b.curBpm && a.curStreak < b.curStreak) best = pn2;
      });
      return best;
    }
    function budget() {
      var w = 0, a = 0, m = 0, s = 0;
      host.todayLogs().forEach(function(e) {
        var sec2 = e.secs || 0;
        if (e.type === "warmup") w += sec2;
        else if (e.type === "pair" && host.isAHead(e.head)) a += sec2;
        else if (e.type === "pair" || e.type === "engine") m += sec2;
        else if (e.type === "song") s += sec2;
      });
      return { w, a, m, s };
    }
    function planStartMs(p) {
      var a = p.weekOf.split("-");
      return new host.Date(+a[0], +a[1] - 1, +a[2]).getTime();
    }
    function activePlan() {
      var p = host.state.plan;
      if (!p || !p.weekOf) return null;
      var s = host.planStartMs(p), n = new host.Date(), tm = new host.Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
      return tm >= s && tm < s + 7 * 864e5 ? p : null;
    }
    function planBpmOverride(key) {
      var p = host.activePlan();
      if (!p || !p.bpm || p.bpm[key] == null) return null;
      var s = host.planStartMs(p), parts = key.split("|"), isEng = /^\d+$/.test(parts[1]);
      var pre = isEng ? "Key of " + parts[0] + " \xB7 Eng " + parts[1] + " " : "Key of " + parts[0] + " \xB7 " + parts[1];
      for (var i = 0; i < host.state.log.length; i++) {
        var e = host.state.log[i];
        if ((e.ts || 0) < s) break;
        if (e.head && (e.type === "pair" || e.type === "engine")) {
          if (isEng ? e.head.indexOf(pre) === 0 : e.head === pre) return null;
        }
      }
      return p.bpm[key];
    }
    function engineSlots(k) {
      host.slotCacheObj();
      if (host.state.slotCache[k]) return host.state.slotCache[k].slice();
      var out = host.computeEngineSlots(k);
      host.state.slotCache[k] = out.slice();
      host.save();
      return out;
    }
    function computeEngineSlots(k) {
      var pl = host.activePlan(), out = [], i;
      if (pl && pl.engines && pl.engines[k] && pl.engines[k].length) out = pl.engines[k].slice(0, 6);
      if (out.length < 6) {
        var eg = host.state.engines[k], all = [1, 2, 3, 4, 5, 6, 7, 8];
        var uncl = all.filter(function(n) {
          return eg[n] && eg[n].bestPassed === 0 && (k === "D" ? n >= 5 : true);
        });
        var fill = [];
        if (!out.length) {
          var focus = host.stalestEng(k, uncl, k === "G" ? 1 : 2);
          focus.forEach(function(n) {
            fill.push(n, n, n);
          });
        }
        var used = fill.concat(out);
        var others = host.stalestEng(
          k,
          all.filter(function(n) {
            return used.indexOf(n) < 0;
          }),
          8
        );
        out = out.concat(fill);
        for (i = 0; i < others.length && out.length < 6; i++) out.push(others[i]);
      }
      return out.slice(0, 6);
    }
    function songRunsToday(sg) {
      var tk = host.todayKey();
      return host.state.log.filter(function(e) {
        return e.type === "song" && e.songId === sg.id && e.dayKey === tk;
      }).length;
    }
    function songLastTsBeforeToday(sg) {
      var tk = host.todayKey();
      for (var i = 0; i < host.state.log.length; i++) {
        var e = host.state.log[i];
        if (e.type === "song" && e.songId === sg.id && e.dayKey !== tk) return e.ts || 0;
      }
      return 0;
    }
    function songPlanToday() {
      var pl = host.activePlan(), dow = host.curDow(), list2 = [], songs = host.state.songs || [];
      var names = pl && pl.songs && pl.songs[String(dow)] || null;
      if (names && names.length) {
        names.forEach(function(nm) {
          var q = String(nm).toLowerCase();
          var s = songs.find(function(x) {
            return (x.name || "").toLowerCase() === q;
          }) || songs.find(function(x) {
            return (x.name || "").toLowerCase().indexOf(q) >= 0;
          });
          if (s && list2.indexOf(s) < 0) list2.push(s);
        });
      }
      if (!list2.length) {
        var cand = songs.filter(function(s) {
          return (s.mins || 0) > 0;
        }).sort(function(a, b) {
          var la = a.status === "learning" ? 0 : 1, lb = b.status === "learning" ? 0 : 1;
          if (la !== lb) return la - lb;
          return host.songLastTsBeforeToday(a) - host.songLastTsBeforeToday(b);
        });
        var tot = 0;
        cand.forEach(function(s) {
          if (tot < host.PLAN.songMin) {
            list2.push(s);
            tot += s.mins;
          }
        });
      }
      return list2.map(function(s) {
        return { song: s, done: host.songRunsToday(s) > 0 };
      });
    }
    function computeNext() {
      var st = host.dayStatus();
      if (st.complete) return { done: true };
      var core = st.core, t = st.t, tl = host.todayLogs();
      if (!core.complete) {
        var cand = [0];
        var nd = core.nIdx.filter(core.done).length, rd = core.rIdx.filter(core.done).length;
        if (core.short) {
          cand = [0];
        } else {
          if (nd < core.needN)
            core.nIdx.forEach(function(i2) {
              cand.push(i2);
            });
          if (rd < core.needR)
            core.rIdx.forEach(function(i2) {
              cand.push(i2);
            });
          cand.push(8, 9);
        }
        for (var i = 0; i < cand.length; i++) {
          var w = cand[i];
          if (!core.done(w)) {
            var bp = host.WU_TARGET[w] || 0;
            return {
              label: host.WARMUPS[w].name,
              sub: host.fmt(host.WARMUPS[w].sec) + (bp ? " \xB7 " + bp + " BPM" : ""),
              go: "wu|" + w
            };
          }
        }
        if (core.sqReq && !core.sqDone)
          return { label: host.SQ_NAME, sub: "2:00 \xB7 no mark", go: "sq" };
        return {
          label: "Finish the warm-up core",
          sub: core.remaining + " left",
          go: "wu|" + core.pool[0]
        };
      }
      if (t.aN > 0 && !st.aMet) {
        var per = {};
        host.A_PAIRS.forEach(function(p) {
          per[p] = host.countToday("pair", "Key of A \xB7 " + p, host.MIN_SEC, false);
        });
        var pn = null;
        if (t.aN >= 4) {
          host.A_PAIRS.forEach(function(p) {
            if (pn === null && per[p] === 0) pn = p;
          });
        }
        if (pn === null) pn = host.weakestA();
        var tg = host.pairTarget("A", pn);
        return {
          label: "Key A \xB7 " + pn,
          sub: tg + " BPM \xB7 L2 \xB7 " + st.a.count + "/" + t.aN + " done",
          go: "pair|A|" + pn + "|" + tg
        };
      }
      if (t.maintSec > 0 && !st.mMet) {
        var tasks = host.maintTasks();
        for (var j = 0; j < tasks.length; j++) {
          var tk = tasks[j];
          if (tk.kind === "pair") {
            var hd = "Key of " + tk.k + " \xB7 " + tk.pn;
            if (!tl.some(function(e) {
              return e.type === "pair" && e.head === hd && (e.secs || 0) >= host.MIN_SEC_MAINT;
            })) {
              var g = host.pairTarget(tk.k, tk.pn);
              return {
                label: tk.k + " \xB7 " + tk.pn,
                sub: g + " BPM \xB7 2:00",
                go: "pair|" + tk.k + "|" + tk.pn + "|" + g
              };
            }
          } else {
            var pre = "Key of " + tk.k + " \xB7 Eng " + tk.n + " ";
            var cnt = tl.filter(function(e) {
              return e.type === "engine" && e.head && e.head.indexOf(pre) === 0 && (e.secs || 0) >= host.MIN_SEC_MAINT;
            }).length;
            if (cnt < tk.occ) {
              var g2 = host.engTarget(tk.k, tk.n);
              return {
                label: tk.k + " engine " + tk.n + (tk.of > 1 ? " (" + tk.occ + " of " + tk.of + ")" : ""),
                sub: g2 + " BPM \xB7 2:00",
                go: "eng|" + tk.k + "|" + tk.n + "|" + g2
              };
            }
          }
        }
      }
      if (t.songSec > 0 && !st.sMet) {
        var sl = host.songPlanToday(), pick = null;
        sl.forEach(function(x) {
          if (!pick && !x.done) pick = x;
        });
        if (!pick && sl.length) pick = sl[0];
        if (pick)
          return {
            label: pick.song.name,
            sub: host.round1(pick.song.mins || 0) + " min",
            go: "song|" + pick.song.id
          };
      }
      return { done: true };
    }
    return {
      curDow,
      dayMode,
      isAHead,
      coreStatus,
      aToday,
      maintToday,
      targets,
      songsToday,
      dayStatus,
      lastEngTsBeforeToday,
      stalestEng,
      defaultPairs,
      computePairSlots,
      slotCacheObj,
      pairSlots,
      maintTasks,
      weakestA,
      budget,
      planStartMs,
      activePlan,
      planBpmOverride,
      engineSlots,
      computeEngineSlots,
      songRunsToday,
      songLastTsBeforeToday,
      songPlanToday,
      computeNext
    };
  }

  // src/practice/legacy-practice-actions.mjs
  function createLegacyPracticeActions(ports) {
    function warmupClick(e) {
      var t;
      if (t = e.target.closest("[data-sqsave]")) {
        var sqt = ports.timers.sq;
        if (!sqt || !sqt.completed) return;
        ports.pushLog({
          type: "warmup",
          head: ports.SQ_NAME,
          meta: ports.fmt(sqt.total) + " \xB7 done",
          secs: sqt.total
        });
        sqt.elapsed = 0;
        sqt.left = sqt.total;
        sqt.completed = false;
        ports.renderWarmup();
        ports.renderLog();
        ports.renderWeek();
        return;
      }
      if (t = e.target.closest("[data-wupf]")) {
        var i = +t.getAttribute("data-wupf"), v = t.getAttribute("data-v");
        ports.wuMark[i] = ports.wuMark[i] === v ? null : v;
        ports.renderWarmup();
        return;
      }
      if (t = e.target.closest("[data-wusave]")) {
        var idx = +t.getAttribute("data-wusave");
        var raw = ports.wuMark[idx];
        if (!raw) return;
        var tm = ports.timers["wu" + idx];
        if (!tm || !tm.completed) return;
        var secs = tm ? tm.total : 0;
        var bpmv = tm && tm.bpmAtStop ? tm.bpmAtStop : ports.metroBpm;
        var wmk = raw === "lost" ? "half" : raw, wkd = idx === 8 || idx === 9 ? "sw" : "wu";
        ports.pushLog({
          type: "warmup",
          head: ports.WARMUPS[idx].name,
          meta: bpmv + " BPM \xB7 " + ports.labelOf(wmk) + (raw === "lost" ? " \xB7 lost count" : ""),
          secs,
          bpmVal: bpmv,
          range: ports.rangeLabel(wkd, bpmv, secs, raw),
          lost: raw === "lost" || void 0
        });
        if (tm) {
          tm.elapsed = 0;
          tm.left = tm.total;
          tm.bpmAtStop = null;
          tm.completed = false;
        }
        ports.wuMark[idx] = null;
        ports.renderWarmup();
        ports.renderLog();
        ports.renderWeek();
        return;
      }
    }
    function saveSprintInputDrafts() {
      ports.document.querySelectorAll("input.sprint-input").forEach(function(inp) {
        if (inp.value !== "") ports.sprintInputDrafts[inp.id] = inp.value;
      });
    }
    function restoreSprintInputDrafts() {
      Object.keys(ports.sprintInputDrafts).forEach(function(id2) {
        var el = ports.document.getElementById(id2);
        if (el) el.value = ports.sprintInputDrafts[id2];
      });
    }
    function keysClick(e) {
      var t;
      if (t = e.target.closest("[data-lvl]")) {
        var lv = t.getAttribute("data-lvl").split("|"), lk = lv[0], lpn = lv[1], ln = +lv[2];
        var ltm = ports.timers["sw-" + lk + "-" + lpn.replace(/[^A-Za-z0-9]/g, "")];
        if (ltm && (ltm.run || ltm.elapsed > 0 || ltm.completed)) {
          ports.flashLockToast(
            "Pattern is locked once the timer starts. Reset the timer to change it."
          );
          return;
        }
        ports.pairLevel[lk + "|" + lpn] = ln;
        ports.state.pairs[lk][lpn].lastLevel = ln;
        ports.save();
        ports.renderKeys();
        return;
      }
      if (t = e.target.closest("[data-keytoggle]")) {
        var kk = t.getAttribute("data-keytoggle");
        ports.openKey[kk] = ports.openKey[kk] === true ? false : true;
        ports.renderKeys();
        return;
      }
      if (t = e.target.closest("[data-chord]")) {
        var parts = t.getAttribute("data-chord").split("|");
        var ki = parts[0], ch = parts[1];
        var was = ports.state.chords[ki][ch];
        ports.state.chords[ki][ch] = !was;
        if (!was) {
          ports.pushLog({
            type: "chord",
            head: "Key of " + ki + " \xB7 " + ch,
            meta: "\u2713 clean"
          });
        }
        ports.save();
        ports.renderKeys();
        ports.renderLog();
        return;
      }
      if (t = e.target.closest("[data-pairtoggle]")) {
        var pv = t.getAttribute("data-pairtoggle").split("|");
        var pk = pv[0], pn = pv[1];
        ports.openPair[pk] = ports.openPair[pk] === pn ? null : pn;
        ports.renderKeys();
        return;
      }
      if (t = e.target.closest("[data-pmark]")) {
        var mv = t.getAttribute("data-pmark");
        var mk = t.getAttribute("data-v");
        ports.honestMark[mv] = ports.honestMark[mv] === mk ? null : mk;
        ports.renderKeys();
        return;
      }
      if (t = e.target.closest("[data-smark]")) {
        var smv = t.getAttribute("data-smark");
        var smk = t.getAttribute("data-v");
        var smKey = "sprint|" + smv;
        ports.honestMark[smKey] = ports.honestMark[smKey] === smk ? null : smk;
        ports.saveSprintInputDrafts();
        ports.renderKeys();
        ports.restoreSprintInputDrafts();
        ports.refreshBandChips();
        ports.refreshStartButtons();
        return;
      }
      if (t = e.target.closest("[data-spsave]")) {
        var spv = t.getAttribute("data-spsave").split("|");
        var spk = spv[0], spn = spv[1];
        var sprintTid = "sp-" + spk + "-" + spn.replace(/[^A-Za-z0-9]/g, "");
        var stm = ports.timers[sprintTid];
        if (!stm || !stm.completed) return;
        var inputEl = ports.document.getElementById("spin-" + sprintTid);
        var countVal = inputEl ? parseInt(inputEl.value, 10) : NaN;
        if (isNaN(countVal) || countVal < 0) {
          if (inputEl) inputEl.focus();
          return;
        }
        var smark = ports.honestMark["sprint|" + spk + "|" + spn] || null;
        var pdSp = ports.state.pairs[spk][spn];
        var isNewBest = countVal > pdSp.sprintBest;
        if (isNewBest) {
          pdSp.sprintBest = countVal;
          var dnow = new ports.Date();
          pdSp.sprintDate = dnow.getDate() + " " + ports.MONTHS[dnow.getMonth()];
          pdSp.sprintMark = smark;
        }
        ports.pushLog({
          type: "sprint",
          head: "Key of " + spk + " \xB7 " + spn,
          meta: countVal + " switches in 1:00" + (smark ? " \xB7 " + ports.labelOf(smark) : "") + (isNewBest ? " \xB7 NEW BEST" : ""),
          secs: 60,
          sprintCount: countVal,
          newBest: isNewBest
        });
        stm.elapsed = 0;
        stm.left = stm.total;
        stm.completed = false;
        ports.honestMark["sprint|" + spk + "|" + spn] = null;
        if (inputEl) inputEl.value = "";
        delete ports.sprintInputDrafts["spin-" + sprintTid];
        ports.save();
        ports.renderKeys();
        ports.renderLog();
        ports.renderWeek();
        ports.renderStreak();
        ports.returnToToday();
        return;
      }
      if (t = e.target.closest("[data-psave]")) {
        var sv = t.getAttribute("data-psave").split("|");
        var sk = sv[0], sn = sv[1];
        var rawMark = ports.honestMark[sk + "|" + sn];
        if (!rawMark) return;
        var mark = rawMark === "lost" ? "half" : rawMark;
        var tid = "sw-" + sk + "-" + sn.replace(/[^A-Za-z0-9]/g, "");
        var tm = ports.timers[tid];
        if (!tm || !tm.completed) return;
        var secs = tm ? tm.total : 0;
        var pd = ports.state.pairs[sk][sn];
        var bpmv = tm && tm.bpmAtStop ? tm.bpmAtStop : ports.metroBpm;
        var maint = ports.enginesUnlocked(sk);
        var minReq = maint ? ports.MIN_SEC_MAINT : ports.MIN_SEC;
        var counts = secs >= minReq;
        var lvl = ports.pairLevel[sk + "|" + sn] || pd.lastLevel || ports.GATE_LEVEL;
        var gainNote = null;
        var advancedTo = null;
        if (mark === "clean" && counts) {
          var lvMatch = pd.curLevel == null || pd.curLevel === lvl;
          if (bpmv !== pd.curBpm || !lvMatch) {
            pd.curBpm = bpmv;
            pd.curLevel = lvl;
            pd.curStreak = 1;
            gainNote = "0\u21921 @ " + bpmv + " L" + lvl;
          } else {
            if (pd.curLevel == null) pd.curLevel = lvl;
            var before = pd.curStreak;
            pd.curStreak = Math.min(ports.UNLOCK_STREAK, pd.curStreak + 1);
            if (pd.curStreak > before)
              gainNote = before + "\u2192" + pd.curStreak + " @ " + bpmv + " L" + lvl;
          }
          if (pd.curStreak >= ports.UNLOCK_STREAK) {
            if (lvl === ports.GATE_LEVEL) {
              if (bpmv > pd.bestPassed) {
                pd.bestPassed = bpmv;
                advancedTo = "passed @ " + bpmv;
              } else if (bpmv === pd.bestPassed) {
                advancedTo = "re-confirmed @ " + bpmv;
              }
            } else {
              if (!pd.bonus || typeof pd.bonus !== "object") pd.bonus = {};
              if (bpmv > (pd.bonus[lvl] || 0)) {
                pd.bonus[lvl] = bpmv;
                advancedTo = "bonus L" + lvl + " @ " + bpmv;
              } else if (bpmv === pd.bonus[lvl]) {
                advancedTo = "re-confirmed bonus L" + lvl + " @ " + bpmv;
              }
            }
          }
        } else if (mark !== "clean") {
          if (pd.curStreak > 0) gainNote = "reset @ " + pd.curBpm;
          pd.curStreak = 0;
          pd.curBpm = bpmv;
          pd.curLevel = lvl;
        }
        pd.lastLevel = lvl;
        var tagTxt = maint ? " \xB7 maintenance" : counts ? "" : " \xB7 <" + Math.round(minReq / 60) + "min";
        ports.pushLog({
          type: "pair",
          head: "Key of " + sk + " \xB7 " + sn,
          pairName: sk + " " + sn,
          meta: bpmv + " BPM \xB7 L" + lvl + " \xB7 " + ports.labelOf(mark) + (rawMark === "lost" ? " \xB7 lost count" : "") + tagTxt,
          secs,
          bpmVal: bpmv,
          level: lvl,
          range: ports.rangeLabel("sw", bpmv, secs, rawMark),
          lost: rawMark === "lost" || void 0,
          streakGain: gainNote,
          advancedTo,
          maint
        });
        if (tm) {
          tm.elapsed = 0;
          tm.left = tm.total;
          tm.bpmAtStop = null;
          tm.lastTick = null;
          tm.completed = false;
        }
        ports.honestMark[sk + "|" + sn] = null;
        ports.save();
        ports.renderKeys();
        ports.renderLog();
        ports.renderWeek();
        ports.renderStreak();
        ports.returnToToday();
        return;
      }
      if (t = e.target.closest("[data-engtoggle]")) {
        var ev = t.getAttribute("data-engtoggle").split("|");
        var ek = ev[0], eno = +ev[1];
        ports.openEng[ek] = ports.openEng[ek] === eno ? null : eno;
        ports.renderKeys();
        var en = ports.ENGINES[eno - 1];
        if (ports.openEng[ek] === eno) {
          ports.setSig(en.sig);
        }
        return;
      }
      if (t = e.target.closest("[data-emark]")) {
        var emv = t.getAttribute("data-emark").split("|");
        var emk = "eng|" + emv[0] + "|" + emv[1];
        var emm = t.getAttribute("data-v");
        ports.honestMark[emk] = ports.honestMark[emk] === emm ? null : emm;
        ports.renderKeys();
        return;
      }
      if (t = e.target.closest("[data-esave]")) {
        var xv = t.getAttribute("data-esave").split("|");
        var xk = xv[0], xn = +xv[1], xname = xv[2];
        var eraw = ports.honestMark["eng|" + xk + "|" + xn];
        if (!eraw) return;
        var emark = eraw === "lost" ? "half" : eraw;
        var tid2 = "eng-" + xk + "-" + xn;
        var tm2 = ports.timers[tid2];
        if (!tm2 || !tm2.completed) return;
        var secs2 = tm2 ? tm2.total : 0;
        var ebpmv = tm2 && tm2.bpmAtStop ? tm2.bpmAtStop : ports.metroBpm;
        var ed = ports.state.engines[xk][xn];
        var ecounts = secs2 >= ports.MIN_SEC_MAINT;
        var eGain = null, eAdv = null;
        if (emark === "clean" && ecounts) {
          if (ebpmv !== ed.curBpm) {
            ed.curBpm = ebpmv;
            ed.curStreak = 1;
            eGain = "0\u21921 @ " + ebpmv;
          } else {
            var eb = ed.curStreak;
            ed.curStreak = Math.min(ports.UNLOCK_STREAK, ed.curStreak + 1);
            if (ed.curStreak > eb) eGain = eb + "\u2192" + ed.curStreak + " @ " + ebpmv;
          }
          if (ed.curStreak >= ports.UNLOCK_STREAK && ebpmv > ed.bestPassed) {
            ed.bestPassed = ebpmv;
            eAdv = "cleared @ " + ebpmv;
          } else if (ed.curStreak >= ports.UNLOCK_STREAK && ebpmv === ed.bestPassed) {
            eAdv = "re-confirmed @ " + ebpmv;
          }
        } else if (emark !== "clean") {
          if (ed.curStreak > 0) eGain = "reset @ " + ed.curBpm;
          ed.curStreak = 0;
          ed.curBpm = ebpmv;
        }
        ports.pushLog({
          type: "engine",
          head: "Key of " + xk + " \xB7 Eng " + xn + " " + xname,
          meta: ebpmv + " BPM \xB7 " + ports.labelOf(emark) + (eraw === "lost" ? " \xB7 lost count" : "") + (ecounts ? "" : " \xB7 <2min"),
          secs: secs2,
          bpmVal: ebpmv,
          range: ports.rangeLabel("sw", ebpmv, secs2, eraw),
          lost: eraw === "lost" || void 0,
          streakGain: eGain,
          advancedTo: eAdv
        });
        if (tm2) {
          tm2.elapsed = 0;
          tm2.left = tm2.total;
          tm2.bpmAtStop = null;
          tm2.completed = false;
        }
        ports.honestMark["eng|" + xk + "|" + xn] = null;
        ports.save();
        ports.renderKeys();
        ports.renderLog();
        ports.renderWeek();
        ports.renderStreak();
        ports.returnToToday();
        return;
      }
    }
    function confirmChord(b) {
      let [k, c] = b.dataset.u73Chord.split("|"), clear = b.dataset.clear === "true";
      if (ports.crMode() === "rest" || ports.crActive()) return false;
      if (clear && !ports.state.chords[k][c])
        ports.pushLog({ type: "chord", head: "Key of " + k + " \xB7 " + c, meta: "\u2713 clean" });
      ports.state.chords[k][c] = clear;
      ports.save();
      ports.crRenderAll();
      return true;
    }
    return { warmupClick, keysClick, saveSprintInputDrafts, restoreSprintInputDrafts, confirmChord };
  }

  // src/practice/legacy-log.mjs
  function createLegacyLog(ports) {
    function markPracticedToday() {
      var tk = ports.todayKey();
      if (ports.state.lastDay === tk) return;
      if (ports.state.lastDay === ports.ydayKey()) ports.state.streak += 1;
      else ports.state.streak = 1;
      ports.state.lastDay = tk;
      ports.save();
    }
    function pushLog(entry) {
      var d = new ports.Date();
      var hh = d.getHours(), mm = d.getMinutes();
      var ap = hh >= 12 ? "pm" : "am";
      var h12 = hh % 12;
      if (h12 === 0) h12 = 12;
      entry.ts = d.getTime();
      entry.dayKey = ports.todayKey();
      entry.date = d.getDate() + " " + ports.MONTHS[d.getMonth()];
      entry.time = h12 + ":" + (mm < 10 ? "0" : "") + mm + ap;
      ports.state.log.unshift(entry);
      ports.bpmManual = false;
      ports.state.total = (ports.state.total || 0) + 1;
      if (ports.timedSecsToday() >= ports.STREAK_SEC) ports.markPracticedToday();
      ports.save();
      ports.renderStreak();
      if (typeof ports.renderDaily === "function") ports.renderDaily();
      ports.setTimeout(function() {
        if (typeof ports.syncPending === "function") ports.syncPending();
      }, 0);
    }
    return { markPracticedToday, pushLog };
  }

  // src/ui/legacy-repertoire-actions.mjs
  function createLegacyRepertoireActions(host) {
    function readSongForm() {
      return {
        name: (host.document.getElementById("sf-name") || {}).value || "",
        key: (host.document.getElementById("sf-key") || {}).value || "",
        chords: (host.document.getElementById("sf-chords") || {}).value || "",
        mins: (host.document.getElementById("sf-min") || {}).value || "",
        strum: (host.document.getElementById("sf-strum") || {}).value || ""
      };
    }
    function restoreSongFormDraft() {
      if (!host.songFormDraft) return;
      const map = {
        "sf-name": "name",
        "sf-key": "key",
        "sf-chords": "chords",
        "sf-min": "mins",
        "sf-strum": "strum"
      };
      Object.keys(map).forEach(function(id2) {
        const el = host.document.getElementById(id2);
        if (el && host.songFormDraft[map[id2]] != null) el.value = host.songFormDraft[map[id2]];
      });
    }
    function openSongForm(idOrNew) {
      host.songFormOpen = idOrNew;
      host.songFormDraft = null;
      host.pendingFormStatus = null;
      host.renderSongs();
    }
    function closeSongForm() {
      host.songFormOpen = false;
      host.songFormDraft = null;
      host.pendingFormStatus = null;
      host.renderSongs();
    }
    function addSongClick() {
      host.openSongForm(true);
      const d = host.document.getElementById("songsDetails");
      if (d && !d.open) d.open = true;
    }
    function renderSongsWithFormStatus(st) {
      host.formStatusOverride = st;
      host.renderSongs();
      host.formStatusOverride = null;
    }
    function songsClick(e) {
      let t;
      if (t = e.target.closest("[data-sfstatus]")) {
        host.pendingFormStatus = t.getAttribute("data-sfstatus");
        host.songFormDraft = host.readSongForm();
        host.renderSongsWithFormStatus(host.pendingFormStatus);
        host.restoreSongFormDraft();
        return;
      }
      if (t = e.target.closest("#sf-save")) {
        const vals = host.readSongForm();
        const nm = (vals.name || "").trim();
        if (!nm) {
          const ne = host.document.getElementById("sf-name");
          if (ne) ne.focus();
          return;
        }
        let minsNum = parseFloat(vals.mins);
        if (isNaN(minsNum) || minsNum < 0) minsNum = 0;
        const chosenStatus = host.pendingFormStatus || (typeof host.songFormOpen === "string" ? (host.state.songs.find((x) => x.id === host.songFormOpen) || {}).status : null) || "learning";
        if (host.songFormOpen === true) {
          const newSong = {
            id: "s" + host.Date.now().toString(36) + host.Math.random().toString(36).slice(2, 5),
            name: nm,
            key: (vals.key || "").trim(),
            chords: (vals.chords || "").trim(),
            mins: minsNum,
            strum: (vals.strum || "").trim(),
            status: chosenStatus,
            todayCount: 0,
            countDay: host.todayKey(),
            totalCount: 0
          };
          host.state.songs.push(newSong);
        } else {
          const ex = host.state.songs.find((x) => x.id === host.songFormOpen);
          if (ex) {
            ex.name = nm;
            ex.key = (vals.key || "").trim();
            ex.chords = (vals.chords || "").trim();
            ex.mins = minsNum;
            ex.strum = (vals.strum || "").trim();
            ex.status = chosenStatus;
          }
        }
        host.songFormOpen = false;
        host.songFormDraft = null;
        host.pendingFormStatus = null;
        host.save();
        host.renderSongs();
        return;
      }
      if (t = e.target.closest("#sf-cancel")) {
        host.closeSongForm();
        return;
      }
      if (t = e.target.closest("[data-smk]")) {
        const smid = t.getAttribute("data-smk"), smv = t.getAttribute("data-v");
        host.songMark[smid] = host.songMark[smid] === smv ? null : smv;
        host.renderSongs();
        return;
      }
      if (t = e.target.closest("[data-songplus]")) {
        if (!host.dayStatus().open123) {
          host.flashLockToast(
            "Songs unlock after the warm-up core, the Key A block and maintenance are done."
          );
          return;
        }
        const pid = t.getAttribute("data-songplus");
        const sraw = host.songMark[pid];
        if (!sraw) {
          host.flashToast(
            "Pick a mark first",
            "Choose how the run went with the chips above + practiced."
          );
          return;
        }
        const smk = sraw === "lost" ? "half" : sraw;
        const sg = host.state.songs.find((x) => x.id === pid);
        if (sg) {
          const tk = host.todayKey();
          if (sg.countDay !== tk) {
            sg.todayCount = 0;
            sg.countDay = tk;
          }
          sg.todayCount = (sg.todayCount || 0) + 1;
          sg.totalCount = (sg.totalCount || 0) + 1;
          host.pushLog({
            type: "song",
            head: "Song \xB7 " + sg.name,
            meta: (sg.key ? sg.key + " \xB7 " : "") + (sg.mins ? host.round1(sg.mins) + " min run" : "run-through") + " \xB7 " + host.labelOf(smk) + (sraw === "lost" ? " \xB7 lost count" : ""),
            secs: host.Math.round((sg.mins || 0) * 60),
            songId: sg.id,
            mark: smk,
            range: host.rangeLabel("song", 0, host.Math.round((sg.mins || 0) * 60), sraw),
            lost: sraw === "lost" || void 0
          });
          host.songMark[pid] = null;
          host.save();
          host.renderSongs();
          host.renderLog();
          host.renderWeek();
          host.renderStreak();
          host.returnToToday();
        }
        return;
      }
      if (t = e.target.closest("[data-songminus]")) {
        const mid = t.getAttribute("data-songminus");
        const msg = host.state.songs.find((x) => x.id === mid);
        const tk2 = host.todayKey();
        let idx = -1;
        for (let i = 0; i < host.state.log.length; i++) {
          if (host.state.log[i].type === "song" && host.state.log[i].songId === mid && host.state.log[i].dayKey === tk2) {
            idx = i;
            break;
          }
        }
        if (!msg || idx < 0) {
          host.flashToast("Nothing to undo", "Only today's last run of this song can be undone.");
          return;
        }
        if (!host.window.confirm('Remove your last run of "' + msg.name + '" from today?')) return;
        msg.todayCount = host.Math.max(0, (msg.todayCount || 0) - 1);
        if (msg.totalCount > 0) msg.totalCount = msg.totalCount - 1;
        if (host.state.log[idx].secs)
          host.state.total = host.Math.max(0, (host.state.total || 0) - 1);
        host.state.log.splice(idx, 1);
        host.save();
        host.renderSongs();
        host.renderLog();
        host.renderWeek();
        host.renderStreak();
        host.renderDaily();
        return;
      }
      if (t = e.target.closest("[data-songstatus]")) {
        const action = host.parseSongStatusAction(t.getAttribute("data-songstatus"));
        if (!action) return;
        const ssg = host.state.songs.find((x) => x.id === action.id);
        if (ssg) {
          ssg.status = action.status;
          host.save();
          host.renderSongs();
        }
        return;
      }
      if (t = e.target.closest("[data-songedit]")) {
        host.openSongForm(t.getAttribute("data-songedit"));
        return;
      }
      if (t = e.target.closest("[data-songdel]")) {
        const did = t.getAttribute("data-songdel");
        const dsg = host.state.songs.find((x) => x.id === did);
        const nm2 = dsg ? dsg.name : "this song";
        if (host.window.confirm(
          'Delete "' + nm2 + '" from your song list? Its logged run-throughs stay in your history.'
        )) {
          host.state.songs = host.state.songs.filter((x) => x.id !== did);
          host.save();
          host.renderSongs();
        }
        return;
      }
    }
    return {
      readSongForm,
      restoreSongFormDraft,
      openSongForm,
      closeSongForm,
      addSongClick,
      songsClick,
      renderSongsWithFormStatus
    };
  }

  // src/ui/legacy-today-actions.mjs
  function createLegacyTodayActions(host) {
    function setDayMode(mode) {
      host.state.dayMode = { day: host.todayKey(), mode };
      host.save();
      host.renderDaily();
    }
    function tickOn(name) {
      return !!(host.state.ticks && host.state.ticks.day === host.todayKey() && host.state.ticks[name]);
    }
    function tickToggle(name) {
      if (!host.state.ticks || host.state.ticks.day !== host.todayKey())
        host.state.ticks = { day: host.todayKey() };
      host.state.ticks[name] = !host.state.ticks[name];
      host.save();
    }
    function gotoTask(s) {
      host.bpmManual = false;
      const p = s.split("|"), kind = p[0], k = p[1];
      if (kind === "wu" || kind === "sq") {
        const wd = host.document.getElementById("warmup"), wdet = wd && wd.closest("details");
        if (wdet) wdet.open = true;
        const wel = host.document.getElementById(kind === "sq" ? "drill-sq" : "drill-wu" + p[1]);
        try {
          (wel || wd).scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (err) {
        }
        return;
      }
      if (kind === "song") {
        const sdet = host.document.getElementById("songsDetails");
        if (sdet) sdet.open = true;
        if (!host.dayStatus().open123)
          host.flashLockToast(
            "Songs unlock after the warm-up core, the Key A block and maintenance are done."
          );
        const sel = host.document.getElementById("songcard-" + s.slice(5));
        const reveal = sel?.querySelector?.('[data-gt-song-open][aria-expanded="false"]');
        if (reveal) reveal.click();
        try {
          (sel || host.document.getElementById("songsBody")).scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        } catch (err) {
        }
        return;
      }
      const kd = host.document.getElementById("keysDetails");
      if (kd) kd.open = true;
      host.openKey[k] = true;
      if (kind === "pair") {
        host.openPair[k] = p[2];
        if (!host.activeTimerId) {
          host.setBpm(+p[3]);
          host.setSig("4/4");
        }
      } else {
        const n = +p[2];
        host.openEng[k] = n;
        if (!host.activeTimerId) {
          host.setBpm(+p[3]);
          host.setSig(host.ENGINES[n - 1].sig);
        }
      }
      host.renderKeys();
      try {
        const q = kind === "pair" ? '[data-pairtoggle="' + k + "|" + p[2] + '"]' : '[data-engtoggle="' + k + "|" + p[2] + '"]';
        const el = host.document.querySelector(q);
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (err) {
      }
    }
    function modeClick(t) {
      const mm = t.getAttribute("data-tmode");
      if (host.dayMode() === mm) {
        host.setDayMode("normal");
        return;
      }
      const msg = mm === "short" ? "Switch to Short day? Today becomes a 10-minute day: 1-2-3-4, the squeeze timer, 1 Key A session and 1 song run-through." : "Switch to Hands rest day? Today's target is the warm-up core without the squeeze walk. Switch and engine sessions stay locked and songs are optional.";
      if (!host.window.confirm(msg)) return;
      host.setDayMode(mm);
    }
    function remainingTodayClick(e) {
      let t;
      if (t = e.target.closest("[data-tbackup]")) {
        host.exportBackup();
        return;
      }
      if (t = e.target.closest("[data-ttick]")) {
        host.tickToggle(t.getAttribute("data-ttick"));
        host.renderToday();
        return;
      }
      if (t = e.target.closest("[data-tgo]")) {
        host.gotoTask(t.getAttribute("data-tgo"));
        return;
      }
    }
    function nextClick(e, receiver) {
      if (e.target.closest("[data-nbgo-btn]")) {
        const g = receiver.getAttribute("data-nbgo");
        if (g) host.gotoTask(g);
      }
    }
    function foldToggle(e) {
      const d = e.target;
      if (d && d.getAttribute) {
        const n = d.getAttribute("data-fold");
        if (n) host.foldOpen[n] = d.open;
      }
    }
    function freeClick() {
      const st = host.dayStatus();
      if (!st.complete) {
        host.flashLockToast("Free practice unlocks after today's target is met.");
        return;
      }
      const mEl = host.document.getElementById("freeMin"), nEl = host.document.getElementById("freeNote");
      const mv = parseInt(mEl.value, 10);
      if (isNaN(mv) || mv < 1 || mv > 300) {
        mEl.focus();
        return;
      }
      const note = host.escapeHtml((nEl.value || "").trim().slice(0, 80));
      host.pushLog({
        type: "free",
        head: "Free practice",
        meta: (note ? note + " \xB7 " : "") + mv + " min \xB7 self-reported",
        secs: mv * 60
      });
      mEl.value = "";
      nEl.value = "";
      host.renderLog();
      host.renderWeek();
      host.renderStreak();
    }
    return {
      setDayMode,
      tickOn,
      tickToggle,
      gotoTask,
      modeClick,
      remainingTodayClick,
      nextClick,
      foldToggle,
      freeClick
    };
  }

  // src/ui/legacy-notifications.mjs
  function createLegacyNotifications(host) {
    function toast(id2, className, markup, owner, duration) {
      let el = host.document.getElementById(id2);
      if (!el) {
        el = host.document.createElement("div");
        el.id = id2;
        el.className = className;
        host.document.body.appendChild(el);
      }
      el.innerHTML = markup();
      el.classList.add("show");
      host.clearTimeout(owner()._t);
      owner()._t = host.setTimeout(function() {
        el.classList.remove("show");
      }, duration);
    }
    function mustLog(pendingId, owner) {
      const name = host.timerHumanName(pendingId);
      let msgEl = host.document.getElementById("mustLogMsg");
      if (!msgEl) {
        msgEl = host.document.createElement("div");
        msgEl.id = "mustLogMsg";
        msgEl.className = "mustlog-toast";
        host.document.body.appendChild(msgEl);
      }
      msgEl.innerHTML = "<b>Log your last session first</b><span>" + name + "</span>";
      msgEl.classList.add("show");
      const sb = host.document.querySelector('[data-savefor="' + pendingId + '"]');
      if (sb) {
        sb.classList.add("pulse");
        try {
          sb.scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (e) {
        }
        host.setTimeout(function() {
          if (sb) sb.classList.remove("pulse");
        }, 2400);
      }
      host.clearTimeout(owner()._t);
      owner()._t = host.setTimeout(function() {
        msgEl.classList.remove("show");
      }, 2600);
    }
    function locked(msg, owner) {
      toast("lockMsg", "mustlog-toast", () => "<b>Locked</b><span>" + msg + "</span>", owner, 3400);
    }
    function starting(bpm, why, owner) {
      toast(
        "startMsg",
        "mustlog-toast starttoast",
        () => "<b>Starting at " + bpm + " BPM</b><span>" + why + "</span>",
        owner,
        3400
      );
    }
    function generic(title, msg, owner) {
      toast(
        "lockMsg",
        "mustlog-toast",
        () => "<b>" + title + "</b><span>" + msg + "</span>",
        owner,
        3400
      );
    }
    return { mustLog, locked, starting, generic };
  }

  // src/ui/legacy-render-coordination.mjs
  function createLegacyRenderCoordination(host) {
    function returnLegacyToday() {
      const d = host.document.getElementById("todayDetails");
      if (d) d.open = true;
      host.renderToday();
      host.setTimeout(function() {
        const row = host.document.querySelector("#today .titem.next") || host.document.getElementById("today");
        try {
          row.scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (err) {
        }
      }, 80);
    }
    function nextBar(nx) {
      const nb = host.document.getElementById("nextBar");
      if (!nb) return;
      if (nx === void 0) nx = host.computeNext();
      if (!nx || nx.done) {
        nb.innerHTML = `<span class="nb-done">Today's list is done. Free choice is open.</span>`;
        nb.removeAttribute("data-nbgo");
        return;
      }
      nb.setAttribute("data-nbgo", nx.go);
      nb.innerHTML = '<span class="nb-l">Next</span><span class="nb-t"><b>' + host.escapeHtml(nx.label) + "</b><small>" + host.escapeHtml(nx.sub || "") + '</small></span><button class="tgo" data-nbgo-btn="1">Go</button>';
    }
    function refreshStarts() {
      const els = host.document.querySelectorAll("[data-tstart]");
      for (let i = 0; i < els.length; i++) {
        const id2 = els[i].getAttribute("data-tstart");
        let why = null;
        try {
          why = host.lockReasonFor(id2);
        } catch (e) {
        }
        const t = host.timers[id2], live = !!(t && (t.run || t.completed));
        els[i].classList.toggle("lockedbtn", !!why && !live);
        if (why && !live) els[i].setAttribute("title", why);
        else els[i].removeAttribute("title");
      }
    }
    function warmSignature() {
      const st = host.dayStatus();
      return (st.complete ? "x" : st.core.complete ? "c" : "p") + "|" + (st.core.complete ? "" : st.core.pool.join(",")) + "|" + (st.core.sqReq ? "s" : "n");
    }
    function daily2() {
      host.renderToday();
      host.renderLocks();
      if (host.warmSignature() !== host.savedWarmSignature) host.renderWarmup();
      host.refreshStartButtons();
    }
    function all() {
      host.renderStreak();
      host.renderWarmup();
      host.renderKeys();
      host.renderSongs();
      host.renderLog();
      host.renderWeek();
      host.renderToday();
      host.renderLocks();
      host.renderPlanBox();
    }
    function guidedAll() {
      host.renderStreak();
      host.crRenderToday();
      host.crRenderLocks();
      host.crRenderWarmup();
      host.crRenderKeys();
      host.renderSongs();
      host.renderLog();
      host.crRenderWeek();
      host.crRenderPlanBox();
      host.refreshStartButtons();
    }
    function legacyNav(target2) {
      const ids = target2 === "skills" ? ["warmupDetails", "keysDetails"] : target2 === "more" ? ["planDetails", "historyDetails"] : target2 === "songs" ? ["songsDetails"] : target2 === "progress" ? ["progressDetails"] : ["todayDetails"];
      if (host.crActive() && target2 !== "today") {
        host.flashToast("Save first", "Save or discard the active exercise before leaving Today.");
        return;
      }
      [
        "warmupDetails",
        "keysDetails",
        "songsDetails",
        "progressDetails",
        "historyDetails",
        "planDetails"
      ].forEach(function(id2) {
        const el2 = host.document.getElementById(id2);
        if (el2) el2.open = ids.includes(id2);
      });
      const el = host.document.getElementById(ids[0]);
      if (el) {
        el.open = true;
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      host.document.querySelectorAll("[data-coach-nav]").forEach(function(x) {
        x.classList.toggle("active", x.dataset.coachNav === target2);
      });
    }
    return {
      returnLegacyToday,
      nextBar,
      refreshStarts,
      warmSignature,
      daily: daily2,
      all,
      guidedAll,
      legacyNav
    };
  }

  // src/main.mjs
  function launchLegacySource(document) {
    const source = document.getElementById("gt-writer-source");
    if (!source) throw Error("Missing gated legacy application source");
    const script = document.createElement("script");
    script.textContent = source.textContent;
    source.remove();
    document.body.append(script);
  }
  function startApplication({ document, window, getLocks, getStorage }) {
    return startWriterGate({
      document,
      window,
      getLocks,
      getStorage,
      launch: () => launchLegacySource(document)
    });
  }
  return __toCommonJS(main_exports);
})();
var gtWriterLease = __GT_V8_REFERENCE_BUNDLE__.startApplication({document, window, getLocks: () => navigator.locks, getStorage: () => localStorage});

} else if (document.documentElement.dataset.gtAssets === "pending") {
  document.documentElement.dataset.gtAssets = "failed";
}
