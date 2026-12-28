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
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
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
    delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    onLost = () => {
    }
  }) {
    let status = "idle";
    let release = null;
    function attempt(manager) {
      return new Promise((resolve) => {
        let called = false;
        let granted = false;
        function failed() {
          if (granted && status === "owned") {
            status = "lost";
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
              if (status !== "waiting") {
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
              status = "owned";
              resolve("owned");
              return hold;
            }
          );
          Promise.resolve(request).then(() => {
            if (!called || granted && status === "owned") failed();
          }, failed);
        } catch {
          failed();
        }
      });
    }
    async function acquire() {
      if (status !== "idle") return status;
      status = "waiting";
      let manager;
      try {
        manager = getLocks();
      } catch {
      }
      if (!manager || typeof manager.request !== "function") {
        status = "unavailable";
        return status;
      }
      for (const wait of [0, 100, 250]) {
        if (wait) await delay(wait);
        if (status !== "waiting") return status;
        const result = await attempt(manager);
        if (status !== "waiting") return status;
        if (result !== "busy") {
          status = "failed";
          return status;
        }
      }
      status = "busy";
      return status;
    }
    function retire() {
      status = "retired";
      const done = release;
      release = null;
      if (done) done();
    }
    function assertOwned() {
      if (status !== "owned")
        throw Error("This app no longer owns practice storage. Reopen the app before saving.");
    }
    return {
      acquire,
      retire,
      assertOwned,
      get status() {
        return status;
      },
      get owned() {
        return status === "owned";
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
    function element(tag, text) {
      const el = document.createElement(tag);
      el.textContent = text;
      panel.append(el);
      return el;
    }
    function button(id, label) {
      const el = element("button", label);
      el.id = id;
      el.type = "button";
      el.className = "coach-secondary coach-full";
      el.style.marginTop = "0.75rem";
      return el;
    }
    const title = element("h1", "Opening saved practice");
    title.tabIndex = -1;
    const detail = element("p", "Checking exclusive access to your saved practice\u2026");
    const retry = button("gt-writer-retry", "Retry startup");
    const raw = button("gt-writer-download", "Download emergency copy");
    retry.hidden = true;
    raw.hidden = true;
    retry.disabled = true;
    raw.disabled = true;
    const status = element("p", "");
    status.setAttribute("role", "status");
    status.id = "gt-writer-message";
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
      status.textContent = "Do not clear site data. A raw emergency copy is read-only and may contain different revisions if another app is saving.";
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
        const copy = {
          format: "guitar-trainer-raw-recovery-1",
          captured,
          origin: window.location.origin,
          storage: { gt4: storage.getItem("gt4"), gt4pending: storage.getItem("gt4pending") }
        };
        const url = window.URL.createObjectURL(
          new window.Blob([JSON.stringify(copy, null, 2)], { type: "application/json" })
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
        status.textContent = "Emergency download requested. Verify the file is saved; keep it private. Prefer a normal backup from the owning app.";
      } catch {
        status.textContent = "Emergency download failed or storage is unreadable. Retry without clearing site data.";
      }
    });
    window.addEventListener("pagehide", (event) => {
      if (event.isTrusted && !launched) lease.retire();
    });
    window.addEventListener("pageshow", (event) => {
      if (event.isTrusted && event.persisted) window.location.reload();
    });
    void lease.acquire().then((result) => {
      if (result !== "owned" || !lease.owned) {
        if (lease.status !== "retired") blocked(result);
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
  function bindLegacyState(target, owner) {
    if ("state" in target) throw Error("Legacy state binding already exists");
    Object.defineProperty(target, "state", {
      enumerable: true,
      configurable: false,
      get: owner.get,
      set: owner.replace
    });
  }

  // src/storage/state-loader.mjs
  function createStateLoader({ todayKey, unlockStreak, random = Math.random }) {
    function migratePair(pair) {
      if (pair && typeof pair.curStreak === "number") {
        if (typeof pair.curBpm !== "number") pair.curBpm = 45;
        if (typeof pair.bestPassed !== "number") pair.bestPassed = 0;
        if (typeof pair.sprintBest !== "number") pair.sprintBest = 0;
        if (pair.sprintDate === void 0) pair.sprintDate = null;
        if (pair.sprintMark === void 0) pair.sprintMark = null;
        if (pair.curLevel === void 0) pair.curLevel = null;
        if (typeof pair.lastLevel !== "number") pair.lastLevel = 2;
        if (!pair.bonus || typeof pair.bonus !== "object") pair.bonus = {};
        return pair;
      }
      const next = freshPair();
      if (pair && typeof pair.bpm === "number") next.curBpm = pair.bpm;
      if (pair && typeof pair.streak === "number") next.curStreak = pair.streak;
      if (pair && pair.streak >= unlockStreak && typeof pair.bpm === "number")
        next.bestPassed = pair.bpm;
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
      const day = todayKey();
      if (song.countDay !== day) {
        song.todayCount = 0;
        song.countDay = day;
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
        const id = key.id;
        if (!state.chords[id]) state.chords[id] = {};
        for (const chord of key.loop) {
          if (typeof state.chords[id][chord] !== "boolean") state.chords[id][chord] = false;
        }
        if (!state.pairs[id]) state.pairs[id] = {};
        for (const pair of pairsForKey(key))
          state.pairs[id][pair] = migratePair(state.pairs[id][pair]);
        if (!state.engines[id]) state.engines[id] = {};
        for (const { n } of ENGINES) state.engines[id][n] = migrateEng(state.engines[id][n]);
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
      const result = inspect(read, readPending);
      if (result.status === "blocked")
        throw Error("Saved progress requires recovery: " + result.reason);
      return result.state;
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
        const id = key.id;
        if (!s.chords[id] || typeof s.chords[id] !== "object") s.chords[id] = {};
        for (const chord of key.loop) {
          if (typeof s.chords[id][chord] !== "boolean") s.chords[id][chord] = false;
        }
        if (!s.pairs[id] || typeof s.pairs[id] !== "object") s.pairs[id] = {};
        for (const pair of pairsForKey(key)) s.pairs[id][pair] = migratePair(s.pairs[id][pair]);
        if (!s.engines[id] || typeof s.engines[id] !== "object") s.engines[id] = {};
        for (const { n } of ENGINES) s.engines[id][n] = migrateEng(s.engines[id][n]);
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
    target,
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
    bindLegacyState(target, owner);
    const store = createPracticeStore(getStorage, initial.raw, {
      assertOwner,
      initialPending: initial.pendingRaw
    });
    return { loader, initial, owner, store };
  }

  // src/plans/weekly.mjs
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
    const { blocks, dayMs, crValidDate, crDateOfISO, crISO, crIsPairKey, crClampBpm, crFallback } = runtime;
    function task(x) {
      const t = { id: x.id, block: x.block, type: x.type, seconds: x.seconds };
      switch (x.type) {
        case "warmup":
          if (x.drill !== "barre" && (!Number.isInteger(x.drill) || !WARMUPS[x.drill]))
            throw Error("Unknown warm-up drill.");
          t.drill = x.drill;
          break;
        case "pair": {
          const pair = String(x.pair || "").replace(/->/g, "\u2192");
          if (!crIsPairKey(x.key + "|" + pair)) throw Error("Unknown chord pair.");
          if (![1, 2, 3, 4].includes(x.level)) throw Error("Specify pattern level 1\u20134.");
          if (!["consolidate", "maintenance"].includes(x.purpose))
            throw Error("Pair purpose must be consolidate or maintenance.");
          if (x.purpose === "consolidate" && (x.level !== 2 || x.seconds !== 180))
            throw Error("CRS tests require L2 and 180 seconds.");
          Object.assign(t, { key: x.key, pair, level: x.level, purpose: x.purpose });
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
          if (x.seconds !== 180 || ![1, 2, 3, 4].includes(x.slot))
            throw Error("Corrective drill must be 3 minutes with slot 1\u20134.");
          t.slot = x.slot;
          break;
        case "song":
          if (typeof x.song !== "string" || !x.song.trim()) throw Error("Song name required.");
          t.song = x.song.slice(0, 120);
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
      if (x.focus) t.focus = String(x.focus).slice(0, 1500);
      if (x.bpm != null && ["warmup", "engine"].includes(x.type)) {
        if (!Number.isInteger(x.bpm) || x.bpm < 30 || x.bpm > 250) throw Error("BPM must be 30\u2013250.");
        t.bpm = x.bpm;
      }
      return t;
    }
    function schedule(day, mode, list) {
      if (!Array.isArray(list) || !list.length || list.length > 100)
        throw Error(day + " " + mode + " needs an ordered list.");
      const ids = /* @__PURE__ */ new Set();
      let prev = -1, total = 0;
      const tasks = list.map((x) => {
        if (!x || typeof x.id !== "string" || !/^[\w-]{1,80}$/.test(x.id) || ids.has(x.id))
          throw Error(day + " " + mode + ": invalid or duplicate task id.");
        ids.add(x.id);
        const rank = blocks.findIndex((b) => b[0] === x.block);
        if (rank < 0 || rank < prev) throw Error(day + " " + mode + ": invalid block order.");
        prev = rank;
        if (!Number.isInteger(x.seconds) || x.seconds < 60 || x.seconds > 1800)
          throw Error("Task duration must be 60\u20131800 seconds.");
        total += x.seconds;
        if (mode === "rest" && !["ear", "theory"].includes(x.type))
          throw Error("Recovery mode cannot require physical guitar practice.");
        return task(x);
      });
      const target = mode === "normal" ? 4200 : mode === "short" ? 1800 : 600;
      const extended = mode === "normal" && total === 4560;
      if (total !== target && !extended)
        throw Error(
          day + " " + mode + " must total " + target / 60 + " minutes (received " + total / 60 + ")."
        );
      const slots = tasks.filter((t) => t.type === "corrective").map((t) => t.slot);
      if (new Set(slots).size !== slots.length || slots.length > 4)
        throw Error("Duplicate corrective slot.");
      if (extended && (slots.length !== 4 || slots.some((v, i) => v !== i + 1)))
        throw Error("76-minute routine requires four ordered corrective blocks.");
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
      if (!crValidDate(o.weekOf) || !crValidDate(o.until) || o.until < o.weekOf || crDateOfISO(o.until) - crDateOfISO(o.weekOf) > 30 * dayMs)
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
      if (o.baseline && typeof o.baseline === "object") {
        for (const [key, v] of Object.entries(o.baseline)) {
          const normalized = key.replace(/->/g, "\u2192");
          if (!crIsPairKey(normalized) || !Number.isInteger(v) || v < 30 || v > 250)
            throw Error("Invalid baseline " + key);
          out.baseline[normalized] = v;
        }
      }
      for (const date = crDateOfISO(o.weekOf); crISO(date) <= o.until; date.setDate(date.getDate() + 1)) {
        const day = crISO(date), d = o.days[day];
        if (!d) throw Error("Missing dated schedule " + day);
        const modes = {};
        for (const mode of ["normal", "short", "rest"]) modes[mode] = schedule(day, mode, d[mode]);
        out.days[day] = modes;
      }
      if (o.listening != null) {
        if (typeof o.listening !== "object" || Array.isArray(o.listening))
          throw Error("Listening must be dated assignments");
        out.listening = {};
        for (const [day, x] of Object.entries(o.listening)) {
          if (!out.days[day]) throw Error("Listening date outside plan");
          out.listening[day] = assignment(x);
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
        const day = crISO(d), dow = d.getDay(), modes = crFallback(day);
        const k = [2, 4, 6].includes(dow) ? "D" : "G";
        for (const list of Object.values(modes)) {
          list.filter((t) => t.block === "maintenance" && t.type === "pair").forEach((t, j) => {
            if (p.switches?.[k] && runtime.current().pairs[k][p.switches[k][j]])
              t.pair = p.switches[k][j];
          });
          for (const t of list) {
            if (t.type === "engine" && p.engines?.[k]?.length) {
              t.engine = p.engines[k][0];
              const bpm = p.bpm && p.bpm[k + "|" + t.engine];
              if (bpm) t.bpm = crClampBpm(bpm);
            }
            if (t.type === "song" && p.songs?.[dow]?.length) t.song = p.songs[dow][0];
          }
        }
        out.days[day] = modes;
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
      const result = parse(text);
      if (result.err) {
        runtime.notify("Plan not applied", runtime.escape(result.err));
        return;
      }
      const coach = runtime.ensure(), plan = result.plan, old = coach.plan;
      if (plan.weekOf <= crISO() && plan.until >= crISO() && runtime.current().log.some((e) => e.dayKey === runtime.today() && e.coachTaskId) && (!old || old.id !== plan.id || JSON.stringify(old) !== JSON.stringify(plan))) {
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
          result.legacy ? "Legacy plan converted to the 70 / 30 / 10-minute CRS format." : "Dated coach plan saved. Existing progress is unchanged."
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
      const coach = host.ensure(), day = host.iso(), plans = [coach.plan].concat((coach.planHistory || []).slice().reverse());
      return plans.find(
        (p) => p && p.v === 2 && day >= p.weekOf && day <= p.until && p.days && p.days[day]
      ) || null;
    }
    function fallback(day) {
      const dow = host.dateOfISO(day).getDay(), src = dow === 6 ? "2026-12-05" : dow === 0 ? "2026-12-06" : dow === 2 || dow === 4 ? "2026-12-05" : "2026-12-04";
      const modes = host.copy(host.pilot().days[src]);
      if (dow !== 0) {
        const rot = host.rotation()[dow];
        if (rot)
          Object.keys(modes).forEach((mode) => {
            const list = modes[mode];
            list.forEach((t) => {
              if (t.id === "wu-ninja") t.drill = rot.n[0];
            });
            const stamps = list.filter((t) => /^wu-rub/.test(t.id));
            stamps.forEach((t, i) => {
              t.drill = rot.r[i];
              t.id = "wu-rub" + rot.r[i];
            });
          });
      }
      return modes;
    }
    function roster(mode) {
      const p = plan(), modes = p ? p.days[host.iso()] : fallback(host.iso());
      return modes[mode || host.mode()] || [];
    }
    function mergeSongSlots(list) {
      const active = host.active(), out = [];
      for (let i = 0; i < list.length; i++) {
        const t = list[i], n = list[i + 1];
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

  // src/plans/exercise-resolver.mjs
  function createExerciseResolver(host) {
    function base(raw, now) {
      if (!raw) return null;
      let t = Object.assign({}, raw, {
        rawSignature: host.signature(raw),
        planId: host.plan() ? host.plan().id : "fallback"
      });
      const day = host.iso();
      now = now || host.now();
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
        host.resolvePair(t, c, day, now);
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
        const id = t.drill, w = host.tech(id, t.bpm), day = host.iso();
        t.techId = String(id);
        t.techStage = w.stage;
        t.techPattern = w.pattern;
        t.techStatus = w.status;
        t.techPurpose = "development";
        t.techBpm = w.working;
        t.techMinDays = id === 8 ? 2 : 3;
        if (id === "barre") {
          t.ungraded = false;
          t.noMetro = true;
          delete t.bpm;
          t.focus = "Form your small F shape (xx3211), then check D, G, B and high e individually. Count each unclear required string per check; release pressure between checks. Stop if pain. Full six-string F is a later coach-approved stage.";
          t.techMinDays = 3;
        } else {
          t.bpm = w.working;
          if (id === 8) {
            t.title = "Arpeggio \xB7 Rung " + w.stage + (w.stage === 2 ? w.pattern ? "B" : "A" : "");
            t.focus = w.stage === 1 ? "Hold G. Pick " + host.sequence(w).join("\u2013") + ". One note per beat, alternate picking." : w.stage === 2 ? "Hold G. Repeat " + host.sequence(w).join("\u2013") + ". One note per beat." : w.stage === 3 ? "One bar each: G, C, D, Em. Bass\u20133\u20132\u20131; bass strings 6,5,4,6. Keep the pulse." : "One bar each: G, C, D, Em. Alternate bass\u20133\u20132\u20133 and bass\u20133\u20132\u20131 each bar. One note per beat. Keep tone even.";
          }
        }
        t = host.resolveTechnique(t, w, day, now);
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
          const w = host.fullF(), day = host.iso();
          t2 = host.resolveFullF(t2, w, day, now);
          return t2;
        }
        const t = previous(raw, now);
        if (t.type === "song") {
          const song = host.song(host.state().songs.find((s) => s.id === t.songId) || t.song);
          if (song) {
            t.v7Kind = "song";
            t.libraryIndex = song.index;
            t.title = song.data.title;
            t.v7Stages = host.songStages(song, t.seconds);
            t.focus = "Follow the current stage. Section times are approximate; manually select cues from the recording. Do not practise deferred shapes or target pairs awaiting retention.";
            t.noMetro = true;
            t.ungraded = false;
          }
        }
        if (t.type === "corrective") {
          t.v7Kind = "correction";
          t.v7Stages = host.correctionStages();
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
        if (t?.type === "corrective" && t.seconds !== 180)
          return {
            ...t,
            type: "theory",
            v7Kind: void 0,
            v7Stages: void 0,
            noMetro: true,
            ungraded: true,
            title: "Technique reflection",
            focus: "Invalid corrective duration: use a separate three-minute corrective block in the next valid plan. Reflect hands-free.",
            substitution: "Correction requires a 180-second block."
          };
        return t;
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
        if (!t || host.isListening(t) || host.isSolfege(t)) return t;
        if (t.ungraded && ["ear", "theory"].includes(t.type)) {
          const p = {
            ...t,
            u733Replacement: {
              protected: t.substitution ? "Original technical slot" : "Hands-free activity"
            }
          };
          if (raw?.id === "rest-ear" || raw?.type === "ear") return host.generatedTask(p, "rhythm");
          if (raw?.id === "rest-theory") return host.lesson(t, "sol");
          if (raw?.type === "theory" && !t.substitution) return host.lesson(t, "rhythm");
          return host.generatedTask(p, "rhythm");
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
    const list = runtime.parse(v);
    for (const [i, task] of list.tasks.entries()) {
      const reason = runtime.blocked(task);
      if (reason) throw Error(task.action + ": " + reason);
      runtime.build(task, list, i);
    }
    if (runtime.current().log.some((e) => e.extraSessionId === list.id) || runtime.queue()?.id === list.id)
      throw Error("This session ID is already used. Resume it instead.");
    const old = runtime.ensure().extra734;
    if (old && old.date === runtime.today() && !old.cancelled && runtime.next(old) >= 0 && !runtime.confirm("Replace the unfinished optional list? Saved records remain."))
      return false;
    runtime.ensure().extra734 = list;
    try {
      runtime.save();
    } catch (e) {
      runtime.ensure().extra734 = old;
      throw e;
    }
    runtime.refresh();
    return true;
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
        if (t.purpose === "retention" && !host.ready(host.pair(t.key, t.pair), host.now())) {
          host.renderToday();
          return;
        }
        a = newAttempt(t, "crs-", true);
        host.setActive(a);
      }
      if (a.status === "running" || a.status === "countin") {
        host.pause();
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
        const result = fn(...args);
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
        return result;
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
          const { id, task, day, remainingMs, status, createdAt, started, draft } = next;
          host.setActive({ id, task, day, remainingMs, status, createdAt, started, draft });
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
    return task.pair && task.key && (task.type === "pair" || task.type === "corrective");
  }
  function createPracticeTimer(host) {
    function flags(a) {
      const left = a ? Math.ceil(a.remainingMs / 1e3) : 0;
      return {
        total: a ? a.task.seconds : 0,
        left,
        run: !!a && (a.status === "running" || a.status === "countin"),
        completed: !!a && a.status === "finished",
        elapsed: a ? Math.max(0, a.task.seconds - left) : 0,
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
          const pair = host.pair(t.key, t.pair);
          t.priorTargetedAt = pair.lastTargetedAt || 0;
          pair.lastTargetedAt = host.wallTime();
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
      if (gap > INACTIVE_MS) {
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
      if (t.type === "pair" || t.type === "engine") t.interrupted = true;
      if (tracksPair(t)) {
        const pair = host.pair(t.key, t.pair);
        pair.lastTargetedAt = Math.max(pair.lastTargetedAt || 0, host.wallTime());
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
  function grade(n, hand, lost, seconds, kind) {
    const max = seconds < 180 && kind !== "warmup" ? 2 : 3;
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
  function updateEngine(engine, bpm, seconds, qualifies, threshold) {
    if (seconds >= 120 && qualifies) {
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
  function daily(c, day) {
    if (!c.daily[day])
      c.daily[day] = {
        attempts: [],
        maintenance: [],
        retention: null,
        qualified: false,
        corrected: false
      };
    return c.daily[day];
  }
  function failure(c, day) {
    if (!c.failDays.includes(day)) c.failDays.push(day);
    if (c.failDays.length < 2 || c.pending) return;
    let next = Math.max(30, c.working - 2);
    if (c.stable != null && c.working > c.stable && c.stableStatus === "verified")
      next = Math.max(next, c.stable);
    if (c.stable != null && c.working <= c.stable) c.stableStatus = "revalidate";
    if (next < c.working) {
      c.pending = {
        bpm: next,
        after: day,
        reason: "Corrective reset after difficulty on two practice days"
      };
      c.lastDecision = "Next practice day: " + next + " BPM; diagnose before retesting";
    } else c.lastDecision = "At minimum tempo \u2014 technical review needed";
    c.blockedDay = day;
  }
  function maintenance(c, dr, t, g, n, hand, day) {
    dr.maintenance.push({ bpm: t.bpm, qualified: g.qualifies, mistakes: n, hand });
    if (!g.qualifies) {
      if (!c.maintenanceFailDays.includes(day)) c.maintenanceFailDays.push(day);
      if (c.maintenanceFailDays.length >= 2) {
        if (c.stable != null && c.working <= c.stable) c.stableStatus = "revalidate";
        c.lastDecision = "Maintenance difficulty across days \u2014 coach review";
      }
    } else if (!dr.maintenance.some((a) => !a.qualified)) c.maintenanceFailDays = [];
    return g.qualifies ? "Maintenance clean; no 3-minute consolidation credit" : "Maintenance needs review; no automatic promotion";
  }
  function consolidate(c, pd, dr, t, g, n, hand, ts, day, out) {
    if (t.purpose !== "consolidate" || c.blockedDay === day || c.pending || c.retentionDue || dr.attempts.length >= 2)
      return out;
    dr.attempts.push({ qualified: g.qualifies, mistakes: n, hand, ts });
    if (!g.qualifies) {
      if (g.code === "unstable" || hand === "tense") c.blockedDay = day;
      failure(c, day);
      out.decision = g.code === "unstable" ? "Unstable \u2014 no further timed tests today" : hand === "tense" ? "Tension \u2014 correct movement before more testing" : c.pending ? c.lastDecision : "Hold BPM and diagnose";
    } else {
      out.credit = true;
      out.decision = "Qualifying session " + dr.attempts.filter((a) => a.qualified).length + "/2 today";
    }
    if (dr.attempts.length === 2 && dr.attempts.every((a) => a.qualified) && !c.days.includes(day)) {
      c.days.push(day);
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
    function roll(c, day) {
      if (c.pending && day > c.pending.after) {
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
        c.cycleStart = day;
        c.lastDecision = q.reason;
        c.adjustments.push({ day, bpm: c.working, reason: q.reason });
      }
      const cut = host.iso(new Date(host.fromISO(day).getTime() - 35 * host.dayMs));
      for (const key of Object.keys(c.daily)) if (key < cut) delete c.daily[key];
    }
    function retention(c, pd, dr, t, g, n, ts, day, prior, out) {
      const eligible = c.retentionDue && c.days.length >= 3 && prior > 0 && Number.isFinite(t.testStartedAt) && t.testStartedAt - prior >= host.dayMs && c.retentionDoneDay !== day;
      if (!eligible) {
        out.decision = "Retention interval not verified; no credit";
        return out;
      }
      dr.retention = { passed: g.qualifies, ts, mistakes: n };
      c.retentionDoneDay = day;
      c.retentionDue = false;
      c.retentionHistory.push({
        day,
        bpm: t.bpm,
        passed: g.qualifies,
        mistakes: n,
        ts,
        restMs: t.testStartedAt - prior
      });
      if (g.qualifies) {
        c.stable = c.working;
        c.stableStatus = "verified";
        c.stableHistory.push({ day, bpm: c.stable, ts });
        c.failDays = [];
        c.maintenanceFailDays = [];
        pd.bestPassed = Math.max(pd.bestPassed || 0, c.stable);
        pd.curBpm = t.bpm;
        pd.curLevel = 2;
        pd.lastLevel = 2;
        if (c.working < 250)
          c.pending = { bpm: c.working + 1, after: day, reason: "Retention passed \u2014 +1 BPM trial" };
        out.credit = true;
        out.retention = true;
        out.decision = "Retention passed: " + c.stable + " BPM stable. " + (c.pending ? "Next practice day +1 BPM." : "Maximum BPM reached.");
        c.lastDecision = out.decision;
        host.unlockIfEligible(t.key);
      } else {
        c.days = c.days.slice(0, 2);
        c.blockedDay = day;
        c.lastDecision = "Retention not passed \u2014 rebuild one qualifying day";
        failure(c, day);
        out.decision = c.lastDecision;
      }
      return out;
    }
    function updatePair(t, g, n, hand, ts, day) {
      const c = host.pair(t.key, t.pair);
      if (t.interrupted && t.type === "pair" && !["extra", "reinforcement"].includes(t.purpose)) {
        c.lastTargetedAt = Math.max(c.lastTargetedAt || 0, ts);
        const dr2 = daily(c, day);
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
      roll(c, day);
      if (!c.cycleStart) c.cycleStart = day;
      c.lastTargetedAt = Math.max(c.lastTargetedAt || 0, ts);
      const dr = daily(c, day);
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
        out.decision = maintenance(c, dr, t, g, n, hand, day);
      else if (t.purpose === "retention") return retention(c, pd, dr, t, g, n, ts, day, prior, out);
      else return consolidate(c, pd, dr, t, g, n, hand, ts, day, out);
      return out;
    }
    function technique(t, g, n, hand, ts, day) {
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
      if (!ok) {
        if (!w.failDays.includes(day)) w.failDays.push(day);
        if (w.status === "maintenance") {
          w.status = "development";
          w.days = [];
          w.due = null;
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
        if (!w.days.includes(day)) w.days.push(day);
        return {
          decision: w.days.length >= t.techMinDays ? "Retention test next eligible day" : "Technical consolidation " + w.days.length + "/" + t.techMinDays,
          credit: true
        };
      }
      if (!prior || !t.testStartedAt || t.testStartedAt - prior < host.dayMs)
        return { decision: "Retention interval not met", credit: false };
      w.stable = t.drill === "barre" ? null : w.working;
      w.history.push({ day, bpm: w.stable, stage: w.stage, pattern: w.pattern });
      w.days = [];
      if (t.techPurpose === "maintenance-test") {
        w.checks.push(day);
        w.due = host.datePlus(day, w.checks.length === 1 ? 7 : w.checks.length === 2 ? 16 : 30);
        decision = "Maintenance retained";
      } else if (day <= "2026-12-06") {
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
        w.due = host.datePlus(day, 7);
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
    "chord-drill"
  ]);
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
      t.title || ""
    ].join("|");
  }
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
      const day = host.today(), key = signature(t);
      return host.state().log.some(
        (e) => e.dayKey === day && e.coachTaskId === t.id && (!e.coachTaskKey || e.coachTaskKey === key) && e.secs >= t.seconds && e.coachCompleted === true
      );
    }
    function guide() {
      const roster = host.roster();
      const completed = roster.filter(host.done);
      const sum = (n, t) => n + t.seconds;
      return {
        roster,
        done: completed,
        total: roster.reduce(sum, 0),
        seconds: completed.reduce(sum, 0),
        complete: completed.length === roster.length,
        next: roster.find((t) => !host.done(t)) || null
      };
    }
    function timedSecs(day) {
      return host.state().log.reduce(
        (n, e) => n + (e.dayKey === day && timedTypes.has(e.type) ? Number(e.secs) || 0 : 0),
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
      const day = host.dateKey(new Date(ts));
      if (song.countDay !== day) {
        song.countDay = day;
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
      const day = host.iso(new Date(ts));
      const n = t.ungraded || draft.lost ? null : draft.count;
      const hand = t.ungraded ? draft.hand || "relaxed" : draft.hand;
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
      if (t.bpm) e.bpmVal = t.bpm;
      let outcome = { decision: t.ungraded ? "Completed" : "Logged \u2014 " + grade2.label, credit: false };
      if (t.type === "pair" || t.type === "corrective" && t.key && t.pair) {
        e.head = (t.type === "pair" ? "Key of " : "Corrective \xB7 Key ") + t.key + " \xB7 " + t.pair;
        e.pairName = t.key + " " + t.pair;
        e.level = t.level || 2;
        if (t.type === "pair") e.maint = t.purpose === "maintenance";
        outcome = host.updatePair(t, grade2, n, hand, ts, day);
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
      e.meta = (t.bpm ? t.bpm + " BPM \xB7 " : "") + (t.level ? "L" + t.level + " \xB7 " : "") + (t.ungraded ? "completed" : host.label(grade2.legacy) + " \xB7 " + (n == null ? "count unknown" : n + " mistakes") + " \xB7 " + hand) + (outcome.decision ? " \xB7 " + outcome.decision : "") + (t.substitution ? " \xB7 " + t.substitution : "");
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
        const result = host.commit(a.task, draft, a.finishedAt, a.id);
        host.clearPending();
        host.save();
        host.saved(result);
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
      return c.retentionDue || c.retentionDoneDay === host.iso() && c.stableStatus === "verified";
    }
    function resolvePair(t, c, day, now) {
      if (t.purpose !== "consolidate") return;
      if (c.blockedDay === day) {
        t.type = "corrective";
        t.title = "Corrective practice \xB7 " + t.pair;
        t.bpm = Math.max(30, c.working - 2);
        t.purpose = "corrective";
        t.focus = host.cue(t.pair);
      } else if (c.pending || c.retentionDoneDay === day) {
        t.purpose = "reinforcement";
        t.focus += " No new test credit today.";
      } else if (c.retentionDue) {
        if (day > c.days[c.days.length - 1] && ready(c, now)) {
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
    function correction(t) {
      const key = "A", today = host.today();
      const ranked = host.pairs(key).map((p) => {
        const c = host.pair(key, p);
        const entries = host.log().filter(
          (e) => e.dayKey === today && e.type === "pair" && e.head === "Key of A \xB7 " + p && e.coachTaskId
        );
        const score = entries.reduce(
          (sum, e) => sum + (e.mistakes ?? 8) + (e.hand === "tense" ? 5 : 0),
          0
        );
        return { p, c, score };
      }).filter((x) => !protectedPair(x.c));
      ranked.sort((a, b) => b.score - a.score || a.c.working - b.c.working || a.p.localeCompare(b.p));
      const v = ranked[(t.slot || 1) - 1];
      if (!v || v.score === 0)
        return {
          ...t,
          type: "theory",
          title: "Technique review (no targeted rehearsal)",
          focus: "Review your hand motion mentally, then listen to a familiar rhythm. Rest your fretting hand. No chord-pair rehearsal while retention is pending.",
          substitution: "No correction needed or all target pairs are awaiting retention"
        };
      return {
        ...t,
        key,
        pair: v.p,
        level: 2,
        bpm: Math.max(30, v.c.working - 2),
        purpose: "corrective",
        focus: host.cue(v.p),
        title: "Corrective practice \xB7 " + v.p
      };
    }
    function technique(t, w, day, now) {
      let due = w.days.length >= t.techMinDays;
      if (w.status === "maintenance") {
        if (!w.due || day < w.due)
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
    function fullF(t, w, day, now) {
      const due = w.days.length >= 3 || w.status === "maintenance" && w.due && day >= w.due;
      t.fPurpose = w.status === "maintenance" ? "maintenance" : "development";
      if (due) {
        t.fPurpose = "retention";
        if (t.seconds === 120) t.v7Stages = host.retentionStages();
      }
      if (w.status === "maintenance" && !due || due && (!w.lastAt || now - w.lastAt < host.dayMs))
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
      const id = host.unlogged() || host.running();
      return id && id !== "coach" ? id : null;
    }
    function free() {
      return host.complete() && mode() !== "rest" && !host.active() && !pending();
    }
    function isRetention(t) {
      return !!t && [t.purpose, t.techPurpose, t.fPurpose].some(
        (x) => x === "retention" || x === "maintenance-test"
      );
    }
    function ordinary(id) {
      if (!host.enabled()) return host.legacyLock(id);
      if (mode() === "rest") return "Recovery day: physical extra practice is locked.";
      if (host.active() || !host.complete())
        return "Complete the assigned exercise in Today before optional extras.";
      const p = host.parse(id);
      if (p) {
        if (p.kind === "eng" && !host.engines(p.k)) return "This rhythm engine gate is locked.";
        if (p.kind !== "eng" && !host.chords(p.k) && !host.engines(p.k))
          return "Confirm chord shapes first.";
        if (p.pn && host.pair(p.k, p.pn).retentionDue)
          return "Retention pending: avoid targeted practice of this pair until the test.";
      }
      return null;
    }
    function lockReason(id) {
      if (id === "sq") {
        const w = host.barre();
        if (w.days.length >= 3 || w.status === "maintenance")
          return "Full F retention/maintenance pending; avoid targeted barre rehearsal.";
      }
      return ordinary(id);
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
        if (w && (w.status === "maintenance" || w.days.length >= (+k === 8 ? 2 : 3)))
          return "Technique retention / maintenance protected";
      }
      if (kind === "barre") {
        const w = host.barre();
        if (w.status === "maintenance" || w.days.length >= 3)
          return "Full F retention / maintenance protected";
      }
      return "";
    }
    return {
      ready,
      resolvePair,
      correction,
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
      if (doc.getElementById("coachNav")) return;
      const nav = doc.createElement("nav");
      nav.id = "coachNav";
      nav.className = "coach-nav";
      nav.setAttribute("aria-label", "Application navigation");
      nav.innerHTML = screens.map(
        ([id, title, path], i) => '<button class="' + (i === 0 ? "active" : "") + '" data-coach-nav="' + id + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>' + title + "</button>"
      ).join("");
      doc.body.append(nav);
    }
    function showSections() {
      const doc = host.document(), sections = host.sections(), view = host.view();
      const ids = sections[view] || sections.today;
      Object.values(sections).flat().forEach((id) => {
        const el = doc.getElementById(id);
        if (el) {
          el.hidden = !ids.includes(id);
          if (!el.hidden) el.open = true;
        }
      });
      doc.querySelectorAll("[data-coach-nav]").forEach((button) => {
        const current = button.dataset.coachNav === view;
        button.classList.toggle("active", current);
        if (current) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      });
      doc.body.classList.toggle("v61-focus", view === "today" && (host.focus() || !!host.active()));
    }
    function navigate(target) {
      if (host.active() && target !== "today") {
        host.notify("Save first", "Finish or discard the current attempt before leaving practice.");
        return;
      }
      if (!host.sections()[target]) return;
      host.setView(target);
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
        const element = root.querySelector("[" + marker + "]");
        if (!element) throw Error("Missing literal attribute target.");
        element.setAttribute(name, raw);
        element.removeAttribute(marker);
      }
      pending.length = 0;
    }
    return { attribute, apply };
  }
  function parseSongStatusAction(value) {
    if (typeof value !== "string") return null;
    const split = value.lastIndexOf("|");
    const status = value.slice(split + 1);
    if (split < 0 || !["learning", "comfortable", "ready"].includes(status)) return null;
    return { id: value.slice(0, split), status };
  }
  function findGoButton(root, value) {
    for (const element of root.querySelectorAll(".tgo[data-tgo]")) {
      if (element.getAttribute("data-tgo") === value) return element;
    }
    return null;
  }

  // src/ui/progress-screen.mjs
  function createProgressScreen(host) {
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
        host.openDays()[dk] = !cur;
        host.renderLog();
      }
    }
    function renderHistory() {
      const document = host.document(), state = host.state(), logFilter = host.logFilter(), openDays = host.openDays(), isToday = host.isToday, dayHeading = host.dayHeading, escapeHtml = host.escapeHtml, TYPE_LABEL = host.typeLabels();
      var b = document.getElementById("logBody");
      var list = state.log.filter(function(e) {
        return logFilter === "all" ? true : isToday(e.ts);
      });
      if (!list.length) {
        b.innerHTML = '<div class="empty">' + (logFilter === "today" ? "Nothing logged today yet." : "No sessions logged yet.") + "</div>";
        return;
      }
      var groups = [], idx = /* @__PURE__ */ Object.create(null);
      const literals = createLiteralAttributes();
      list.forEach(function(e) {
        var dk = String(e.dayKey || "unknown");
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
          isOpen = isToday(g.items[0].ts);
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
            h += '<div class="logrow"><span class="k"><span class="type">' + escapeHtml(String(e.time || "")) + " \xB7 " + (Object.hasOwn(TYPE_LABEL, e.type) ? escapeMarkup(TYPE_LABEL[e.type]) : "") + "</span>" + head + '</span><span class="m">' + meta + "</span></div>";
          });
          h += "</div>";
        }
        h += "</div>";
      });
      b.innerHTML = h;
      literals.apply(b);
    }
    function renderLegacyWeek() {
      const document = host.document(), state = host.state(), KEYS2 = host.keys(), pairsForKey2 = host.pairsForKey, UNLOCK_STREAK = host.unlockStreak();
      var b = document.getElementById("weekBody");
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
      var measured = r.filter(function(e) {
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
      var h = '<div class="coach-section"><div class="coach-overline">Last 14 days \xB7 new protocol only</div><div class="coach-metrics"><div class="coach-metric"><span>Timed minutes</span><b>' + minutes + '</b></div><div class="coach-metric"><span>Exact switch logs</span><b>' + measured.length + '</b></div><div class="coach-metric"><span>Retention</span><b>' + ret.filter(function(e) {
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
      var tech = crEnsure().tech || {}, keys = Object.keys(tech);
      if (!keys.length) return;
      var box = document.createElement("div");
      box.className = "coach-section";
      box.innerHTML = '<h2 class="coach-title">Technique curriculum</h2>' + keys.map(function(k) {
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
        return '<div class="coach-block"><div><b>' + crEsc(x.title) + "</b><br><small>" + (e ? e.songReviewVersion === 1 ? e.stageReviews.length + " stage reviews \xB7 " + e.stageReviews.filter((r) => r.rating === "comfortable").length + " comfortable \xB7 " + crEsc(e.arrangementScope) : e.ratings.filter((r) => r === "good").length + "/6 good \xB7 " + e.ratings.filter((r) => r === "untested").length + " untested \xB7 " + crEsc(e.arrangementScope) : "Not yet assessed in v7") + "</small></div></div>";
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
          (r) => '<p class="coach-small"><b>' + crEsc(r.name) + "</b> \xB7 " + crEsc(r.rating) + " \xB7 " + crEsc(r.issues.join(", ") || "No issue selected") + "<br>" + crEsc(r.note) + "</p>"
        ).join("") + "</details>" : "";
      }).join("");
      box.prepend(panel);
    }
    function renderListening() {
      const document = host.document(), state = host.state(), p72El = host.listeningElement, L72_HINTS = host.listeningHints(), crEsc = host.coachEscape;
      let entries = state.log.filter((e) => e.listeningVersion === 1).slice(0, 7);
      if (entries.length) {
        let p = document.createElement("div");
        p.className = "coach-section";
        p.innerHTML = '<h2 class="coach-title">Listening assessments</h2>' + entries.map(
          (e) => "<details><summary>" + crEsc(e.listeningTitle) + " \xB7 " + crEsc(e.meta) + "</summary>" + e.stageReviews.map(
            (r) => '<p class="coach-small">' + crEsc(L72_HINTS[r.index][0]) + ": " + crEsc(JSON.stringify(r.answers)) + "</p>"
          ).join("") + "</details>"
        ).join("");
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
      if (all.length) {
        let d = document.createElement("details");
        d.className = "u73-group";
        d.innerHTML = "<summary>Detailed reports and historical evidence</summary>";
        all.forEach((x) => d.append(x));
        b.append(d);
      }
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
    function renderBase() {
      const document = host.document(), state = host.state(), songFormOpen = host.formOpen(), formStatusOverride = host.formStatusOverride(), pendingFormStatus = host.pendingFormStatus(), songMark = host.marks(), STATUS_LABEL = host.statusLabels(), escapeHtml = host.escapeHtml, round1 = host.round1, chipsHTML = host.chipsHTML, refreshBandChips = host.refreshBandChips;
      var b = document.getElementById("songsBody");
      if (!b) return;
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
    }
    return { renderBase, arrangement, songInfo, renderGuidedPanels, renderSummaryCards };
  }

  // src/ui/skills-screen.mjs
  function idleSwitch(timer) {
    return !!timer && !timer.run && !timer.completed && timer.elapsed === 0 && timer.left === timer.total && timer.lastTick == null && timer.bpmAtStop == null;
  }
  function createSkillsScreen(host) {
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
          var group = old.closest(".honest") || old.parentElement;
          var form = document.createElement("div");
          form.innerHTML = crExtraFormFor({ type: "pair", seconds: timers[tid].total }, tid);
          group.replaceWith(form.firstElementChild);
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
          var group = old.closest(".honest") || old.parentElement, form = document.createElement("div");
          form.innerHTML = crExtraFormFor({ type: "engine", seconds: timers[tid].total }, tid);
          group.replaceWith(form.firstElementChild);
        }
        var sb = el.querySelector("[data-esave]");
        if (sb) sb.disabled = !timers[tid].completed;
      });
      root.querySelectorAll("[data-cr-extra]").forEach(function(f) {
        crPreview(f, false);
      });
    }
    function button(label, action, detail, disabled = false) {
      const crEsc = host.coachEscape;
      return '<button type="button" class="u73-row" data-u73-open="' + crEsc(action) + '" ' + (disabled ? "disabled" : "") + "><span><strong>" + crEsc(label) + "</strong><small>" + crEsc(detail || "") + '</small></span><span aria-hidden="true">\u203A</span></button>';
    }
    function renderLibrary() {
      const document = host.document(), state = host.state(), crEnabled = host.guidedEnabled, u73Free = host.free, u73Pending = host.pending, parseTid = host.parseTimerId, openKey = host.openKey(), openPair = host.openPair(), openEng = host.openEngine(), crRenderKeys = host.renderKeys, U73_REINFORCE = host.reinforce(), u73Category = host.category(), KEYS2 = host.keys(), ENGINES2 = host.engines(), WARMUPS2 = host.warmups(), chordsAllClean = host.chordsAllClean, enginesUnlocked = host.enginesUnlocked, pairsForKey2 = host.pairsForKey, crEsc = host.coachEscape, crMode = host.mode, crActive = host.active, crPair = host.coachPair, u73Button = host.button, crEnsure = host.coach, u731Initial = host.techInitial, fmt = host.formatTime, v7F = host.fullF;
      let root = document.getElementById("u73Library");
      if (!root || !crEnabled()) return;
      let free = u73Free(), pending = u73Pending();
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
        ([id, n]) => '<button class="coach-secondary" data-u73-cat="' + id + '" aria-pressed="' + (id === u73Category) + '">' + n + "</button>"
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
              let c = crPair(k.id, p), s = u73Category === "sprint";
              return u73Button(
                p,
                (s ? "sprint" : "pair") + "|" + k.id + "|" + p,
                c.retentionDue ? "Retention pending" : s ? "1:00 \xB7 no metronome" : c.working + " BPM \xB7 " + (eng ? "2:00" : "3:00"),
                !free || !gate || c.retentionDue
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
          }, blocked = a.days.length >= (i === 8 ? 2 : 3) || a.status === "maintenance";
          return u73Button(
            w.name,
            "warmup|" + i,
            blocked ? "Retention / maintenance scheduled" : fmt(w.sec) + " \xB7 " + a.working + " BPM",
            !free || blocked
          );
        }).join("");
      } else if (u73Category === "barre") {
        let w = v7F(), blocked = w.days.length >= 3 || w.status === "maintenance";
        h += u73Button(
          "Full F major \xB7 133211",
          "barre",
          blocked ? "Retention / maintenance scheduled" : "2:00 \xB7 clarity, not speed",
          !free || blocked
        );
      } else
        h += u73Button("Listening and pulse", "ear", "2:00 \xB7 no metronome", !free) + u73Button("Theory reflection", "theory", "2:00 \xB7 hands-free", !free);
      root.innerHTML = h;
    }
    function renderOptionalPanel() {
      const document = host.document(), x734Queue = host.queue, u73Free = host.free, x734Next = host.next, x734Done = host.done, x734Catalog = host.catalog, x734Draft = host.draft(), fmt = host.formatTime, crEsc = host.coachEscape;
      let root = document.getElementById("u73Library");
      if (!root || root.hidden) return;
      let q = x734Queue(), free = u73Free(), next = q ? x734Next(q) : -1, done = q ? q.tasks.reduce((n, t, i) => n + (x734Done(q, i) ? t.seconds : 0), 0) : 0, cat = new Map(x734Catalog());
      let h = '<details class="u73-group" ' + (q && next >= 0 ? "open" : "") + '><summary>Custom extra practice</summary><p class="coach-small">Optional technical and corrective cards, separate from Today. Maximum 20 minutes; full F up to 3 minutes per list. No progression credit; protected skills remain locked.</p>';
      if (q) {
        h += "<p><b>" + fmt(done) + " / " + fmt(q.tasks.reduce((n, t) => n + t.seconds, 0)) + "</b> \xB7 " + (next < 0 ? "Complete" : "Next card " + (next + 1) + " / " + q.tasks.length) + "</p>" + q.tasks.map(
          (t, i) => '<p class="coach-small">' + (x734Done(q, i) ? "\u2713 " : i === next ? "\u2192 " : "") + crEsc(cat.get(t.action) || t.action) + " \xB7 " + fmt(t.seconds) + "</p>"
        ).join("") + '<button class="coach-primary coach-full" id="x734Next" ' + (!free || next < 0 ? "disabled" : "") + '>Open next extra card</button><button class="coach-secondary coach-full" id="x734Cancel" ' + (!free ? "disabled" : "") + ">Close optional list</button>";
      }
      h += '<label class="coach-label">Import coach extra-practice JSON<input id="x734File" type="file" accept=".json,application/json" ' + (!free ? "disabled" : "") + '></label><details class="coach-details"><summary>Build manually</summary><label class="coach-label">Exercise<select id="x734Action">' + [...cat].map(([a, n]) => '<option value="' + crEsc(a) + '">' + crEsc(n) + "</option>").join("") + '</select></label><label class="coach-label">Minutes (0.5 steps)<input id="x734Minutes" type="number" min="1" max="10" step="0.5" value="3"></label><label class="coach-label">BPM (blank = current)<input id="x734Bpm" type="number" min="30" max="250" inputmode="numeric"></label><label class="coach-label">Rhythm level<select id="x734Level">' + [1, 2, 3, 4].map((n) => "<option " + (n === 2 ? "selected" : "") + ">" + n + "</option>").join("") + '</select></label><label><input id="x734Quiet" type="checkbox"> Quiet / no metronome</label><label class="coach-label">Instructions<textarea id="x734Note" maxlength="600"></textarea></label><button class="coach-secondary coach-full" id="x734Add" ' + (!free ? "disabled" : "") + '>Add card to list</button><div id="x734Draft">' + x734Draft.map(
        (t, i) => "<p>" + crEsc(cat.get(t.action)) + " \xB7 " + fmt(t.seconds) + ' <button class="coach-secondary" data-x734-remove="' + i + '">Remove</button></p>'
      ).join("") + '</div><button class="coach-primary coach-full" id="x734Create" ' + (!free || !x734Draft.length ? "disabled" : "") + ">Save " + fmt(x734Draft.reduce((n, t) => n + t.seconds, 0)) + ' optional list</button></details><p class="coach-error" id="x734Error"></p></details>';
      let box = document.createElement("div");
      box.id = "x734Panel";
      box.innerHTML = h;
      root.querySelector("#x734Panel")?.remove();
      root.querySelector(".u73-tabs")?.before(box);
    }
    return { renderLegacyKeys, renderGuidedKeys, button, renderLibrary, renderOptionalPanel };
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
        var id = "wu" + i;
        makeTimer(id, w.sec, { sig: "4/4" });
        if (wuMark[i] === void 0) wuMark[i] = null;
        var mk = wuMark[i];
        var lastW = lastBpmFor("warmup", w.name);
        h += '<div class="drill" id="drill-wu' + i + '"><div class="drill-top"><div><div class="drill-name">' + w.name + '</div><div class="drill-desc">' + w.desc + "</div></div>" + timerHTML(id, w.sec) + '</div><div class="lastbox">' + (lastW ? "Last session: <b>" + lastW + " BPM</b>" : "No sessions logged yet") + "</div>" + chipsHTML(
          "data-wupf",
          i,
          mk,
          'data-bkind="' + (i === 8 || i === 9 ? "sw" : "wu") + '" data-bandfor="' + id + '"'
        ) + '<div style="text-align:right;margin-top:8px"><button class="savebtn" data-savefor="' + id + '" data-wusave="' + i + '"' + (mk && timers[id] && timers[id].completed ? "" : " disabled") + ">Log</button></div></div>";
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
      var g = crGuide(), p = crPlan(), mode = crMode(), tk = todayKey(), mins = Math.round(g.seconds / 60), total = Math.round(g.total / 60), t = a ? a.task : crResolve(g.next), todaySec = crTimedSecs(tk);
      var h = '<div class="coach-shell"><div class="coach-hero"><div class="coach-row"><div><div class="coach-overline">Guided practice</div><h2 class="coach-title">' + crEsc(
        host.date().toLocaleDateString(void 0, { weekday: "long", month: "short", day: "numeric" })
      ) + '</h2></div><div class="coach-sub">' + (p ? "Coach plan" : "Default schedule") + '</div></div><div class="coach-row"><span class="coach-small">Practice target</span><strong>' + mins + " / " + total + ' min</strong></div><div class="coach-meter"><span style="width:' + Math.min(100, total ? mins / total * 100 : 0) + '%"></span></div><div class="coach-row coach-small"><span>' + g.done.length + " / " + g.roster.length + " exercises</span><span>" + Math.round(todaySec / 60) + ' min timed today</span></div><div class="coach-row" style="margin-top:14px"><span class="coach-small">365-day streak goal</span><strong style="color:var(--amber)">' + Math.min(365, host.state().streak || 0) + ' / 365</strong></div><div class="coach-meter gold"><span style="width:' + Math.min(100, (host.state().streak || 0) / 365 * 100) + '%"></span></div><div class="coach-small">' + (todaySec >= 600 ? "Streak day counted \u2713" : Math.ceil(Math.max(0, 600 - todaySec) / 60) + " timed minutes to count today") + "</div></div>";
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
      CRS_BLOCKS.forEach(function(b) {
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
      let id = u73Pending(), m = /^wu(\d+)$/.exec(id || ""), tm = id && timers[id];
      if (tm?.completed && (m || id === "sq")) {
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
          ) + '<label class="coach-label">Observation<textarea id="u73LegacyNote" maxlength="280"></textarea></label><button class="coach-primary coach-full" data-u73-legacy-save="' + crEsc(id) + '">Save recovered result</button><p id="u73LegacyError" class="coach-error"></p><button class="coach-danger coach-full" data-coach-pain="1">Stop for pain</button></div>';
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

  // src/ui/settings-screen.mjs
  function createSettingsScreen(host) {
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
      ["freeMin", "freeNote", "freeLog"].forEach(function(id) {
        var x = document.getElementById(id);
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
      ["keysLock", "songsLock"].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) {
          el.className = "lockbanner" + (free ? " open" : "");
          el.textContent = rest ? "Recovery: physical extras are locked." : free ? "Optional extra practice is open. No extra CRS promotion credit." : "Guided practice is in Today. Extra sessions unlock after the assigned routine.";
        }
      });
      ["freeMin", "freeNote", "freeLog"].forEach(function(id) {
        var e = document.getElementById(id);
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
        el.textContent = "Active \xB7 " + active.weekOf + " to " + active.until + " \xB7 " + active.note + (p && p.id !== active.id ? " \xB7 Next plan " + p.weekOf : "");
      } else {
        el.className = "lockbanner";
        el.textContent = p ? "Plan " + p.weekOf + " to " + p.until + " \xB7 " + (p.weekOf > crISO() ? "upcoming" : "expired \u2014 default routine in use") : "No dated plan; default routine in use.";
      }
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
      const actual = { gt4: storage.getItem(KEY2), gt4pending: storage.getItem(PENDING2) };
      if (!sameSnapshot(captured, actual)) {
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
    function element(tag, text, parent = panel) {
      const el = document.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    }
    function button(id, label2) {
      const el = element("button", label2);
      el.type = "button";
      el.id = id;
      el.className = "coach-secondary coach-full";
      el.style.marginTop = "0.75rem";
      return el;
    }
    const heading = element("h1", "Saved progress needs recovery");
    heading.tabIndex = -1;
    element(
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
    element("p", reasons[initial.reason] || "Saved progress could not be opened safely.");
    const raw = button("gt-recovery-download", "Download emergency copy");
    const retry = button("gt-recovery-retry", "Retry startup");
    const status = element("p", "Keep the emergency copy private.");
    status.id = "gt-recovery-status";
    status.setAttribute("role", "status");
    const label = element("label", "");
    const verified = element("input", "", label);
    verified.id = "gt-recovery-verified";
    verified.type = "checkbox";
    verified.disabled = true;
    element("span", " I verified that the emergency file is saved.", label);
    const fileLabel = element("label", "Choose a known-good standard backup");
    fileLabel.htmlFor = "gt-recovery-file";
    const file = element("input", "");
    file.id = "gt-recovery-file";
    file.type = "file";
    file.accept = "application/json,.json";
    file.disabled = true;
    file.style.cssText = "display:block;max-width:100%;margin:0.5rem 0;";
    const restore = button("gt-recovery-restore", "Restore selected backup");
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
        const result = recovery.exportRaw(download);
        eligible = result.canRestore;
        status.textContent = result.pending ? "Emergency download requested. Pending practice data also needs review; automatic restore is blocked." : eligible ? "Emergency download requested. Verify the saved file before restoring a known-good backup." : "Emergency download requested. Retry startup before attempting a restore.";
      } catch {
        status.textContent = "Emergency download failed or storage is unreadable. Retry without clearing data.";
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
          status.textContent = "Backup restored. Reopening the app.";
          window.location.reload();
        } else {
          status.textContent = "Restore canceled. Saved data was not changed.";
        }
      } catch {
        status.textContent = saved ? "Backup restored. Retry startup to reopen the app." : "Restore failed. No replacement was confirmed as saved. Keep your emergency copy and retry startup.";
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
    const button = document.createElement("button");
    button.type = "button";
    button.className = "coach-primary coach-full";
    button.id = "gt-restore-reopen";
    button.textContent = "Reopen saved app";
    button.addEventListener("click", () => window.location.reload());
    card.append(heading, detail, button);
    panel.append(card);
    for (const child of document.body.children) child.inert = true;
    document.body.append(panel);
    button.focus();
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
  function backupStatusContents(status) {
    return status.message + (status.canConfirm ? ' <button type="button" class="coach-secondary" data-backup-confirm="1">I saved the backup file</button><span class="coach-small"> Confirm only after checking your saved JSON file.</span>' : "");
  }
  function backupStatusMarkup(status) {
    return '<div data-gt-backup-status="1" class="coach-notice' + (status.due ? " warn" : "") + '">' + backupStatusContents(status) + "</div>";
  }
  function createBackupExport(host) {
    let pending = null;
    function activeRequest() {
      return pending?.owner === host.state() && validTime(pending.at, host.now()) ? pending : null;
    }
    function status() {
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
    return { request, confirm, status };
  }

  // src/ui/guided-task-renderer.mjs
  function createGuidedTaskRenderer(host) {
    function subtitle(t) {
      const fmt = host.formatTime;
      if (!t) return "";
      return (t.bpm ? t.bpm + " BPM \xB7 " : "") + (t.level ? "L" + t.level + " \xB7 " : "") + fmt(t.seconds) + (t.purpose === "retention" ? " \xB7 Retention" : t.purpose === "maintenance" ? " \xB7 Maintenance" : t.purpose === "consolidate" ? " \xB7 Consolidation" : "");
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
      if (t.type === "corrective") {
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
        host.setFingering(false);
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
        card2.querySelectorAll(".coach-guide,.v61-pattern,.coach-pattern,.v61-beat,.u73-correction-hand").forEach((e) => {
          if (intent !== "quiet" || !e.matches(".v61-pattern,.coach-pattern")) e.remove();
        });
        for (let e of card2.querySelectorAll(".coach-small"))
          if (/one note per beat|follow the assigned strokes|change on every numbered beat|0–2 errors|zero errors|qualifying days|no new test credit/i.test(
            e.textContent
          ))
            e.remove();
        if (intent === "silent") {
          card2.querySelector("#u73Level")?.closest("label")?.remove();
          card2.querySelectorAll(".v61-pattern,.coach-pattern").forEach((e) => e.remove());
        }
        let notice = card2.querySelector(".coach-title")?.nextElementSibling;
        if (t.x734Instruction && notice?.classList.contains("coach-notice") && notice.textContent === t.x734Instruction)
          notice.remove();
        if (!review && t737Stages(t)) {
          let clock = card2.querySelector(".u73-clockbar") || card2.querySelector("#coachClock");
          clock?.after(document.createRange().createContextualFragment(t737StagePanel(t, a)));
        }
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
    function base(t, id, draft, extra) {
      const crEsc = host.escape, CRS_CAUSES = host.causes();
      var d = draft || {}, n = d.count == null ? "" : String(d.count), lost = !!d.lost, hand = d.hand || "", cause = d.cause || "", kind = t.type;
      if (t.ungraded) {
        return '<div id="' + id + '" class="coach-form"><div class="coach-grade good"><strong>Activity completed</strong>Log the time. No BPM progression credit.</div><label class="coach-label" for="cr-note">Observation (optional)</label><textarea id="cr-note" maxlength="280" placeholder="What did you notice?">' + crEsc(d.note || "") + '</textarea><button class="coach-primary coach-full" data-coach-save="1" style="margin-top:12px">Save and continue</button><p class="coach-error" id="coachError"></p></div>';
      }
      var h = '<div class="coach-form" id="' + id + '" data-cr-kind="' + kind + '" data-cr-seconds="' + t.seconds + '"' + (extra ? ' data-cr-extra="' + crEsc(extra) + '"' : "") + '><div class="coach-overline" style="margin-top:15px">Session completed \xB7 record your result</div><label class="coach-label" for="' + id + '-count">Exact mistakes</label><div class="coach-count"><button class="coach-secondary" type="button" data-cr-count="-1" aria-label="Subtract mistake">\u2212</button><input id="' + id + '-count" class="cr-count" type="number" inputmode="numeric" min="0" max="10000" step="1" placeholder="Enter count" value="' + crEsc(n) + '"' + (lost ? " disabled" : "") + '><button class="coach-secondary" type="button" data-cr-count="1" aria-label="Add mistake">+</button></div><div class="coach-actions" style="margin-top:6px"><button type="button" class="coach-secondary" data-cr-count="zero">0 mistakes</button><label class="coach-check"><input type="checkbox" class="cr-lost"' + (lost ? " checked" : "") + "> Lost count</label></div>";
      h += '<label class="coach-label" for="' + id + '-cause">Main difficulty</label><select id="' + id + '-cause" class="cr-cause">' + CRS_CAUSES.map(function(x) {
        return '<option value="' + x[0] + '"' + (cause === x[0] ? " selected" : "") + ">" + crEsc(x[1]) + "</option>";
      }).join("") + '</select><div class="coach-label">Hand condition</div><div class="coach-radio">' + [
        ["relaxed", "Relaxed"],
        ["tense", "Tense"],
        ["pain", "Pain"]
      ].map(function(x) {
        return '<label><input type="radio" name="' + id + '-hand" value="' + x[0] + '"' + (hand === x[0] ? " checked" : "") + ">" + x[1] + "</label>";
      }).join("") + "</div>";
      if (kind === "song")
        h += '<label class="coach-check"><input class="cr-fullrun" type="checkbox"' + (d.fullRun ? " checked" : "") + "> Completed a full uninterrupted song run (otherwise log timed section practice)</label>";
      h += '<details class="coach-details"><summary>Optional coach note</summary><textarea class="cr-note" maxlength="280" placeholder="Timing, finger movement, fatigue\u2026">' + crEsc(d.note || "") + '</textarea></details><div class="coach-grade" data-cr-grade aria-live="polite"><strong>Enter result</strong>Grade and credit are calculated automatically.</div>';
      if (!extra)
        h += '<button class="coach-primary coach-full" data-coach-save="1" style="margin-top:12px">Save and continue</button><p class="coach-error" id="coachError"></p>';
      return h + "</div>";
    }
    function repertoire(v7ResultBase) {
      return function(t, id, draft, extra) {
        const crEsc = host.escape, v7Select = host.select, V7_CRITERIA = host.criteria(), V7_SONGS = host.songs();
        let d = draft || {};
        if (t.v7Kind === "fullF" || t.v7Kind === "song") {
          let f = t.v7Kind === "fullF", h2 = '<div class="coach-form v7-form" id="' + id + '" data-v7-kind="' + t.v7Kind + '"><h3 class="coach-title">' + (f ? "Six-string clarity" : "Musical performance") + '</h3><p class="coach-small">Self-assessment. Untested is not a pass. Completion and mastery are separate.</p>';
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
        let h = v7ResultBase(t, id, draft, extra);
        if (t.type === "pair" && t.level === 2)
          h = h.replace(
            '<div class="coach-grade" data-cr-grade',
            '<label class="coach-check"><input type="checkbox" class="v7-l2" ' + (d.l2 ? "checked" : "") + '> I used two downstrokes each beat and changed chord on every numbered beat.</label><div class="coach-grade" data-cr-grade'
          );
        return h;
      };
    }
    function sprint(u73Result) {
      return function(t, id, d, extra) {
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
        let h = u73Result(t, id, d, extra);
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
      return function(t, id, d, extra) {
        const crActive = host.active, crEsc = host.escape;
        let h = u731Result(t, id, d, extra);
        if (t.type !== "corrective" || extra) return h;
        let a = crActive(), v = a?.correctionNotes || [];
        let fields = '<details class="coach-details" open><summary>Review each correction stage</summary>' + ["Silent movement", "Single downstroke", "L2 integration"].map(
          (x, i) => '<label class="coach-label">' + x + '<select data-u731-stage="' + i + '"><option value="">Not assessed</option>' + ["comfortable", "some difficulty", "very difficult"].map(
            (k) => "<option " + (v[i]?.rating === k ? "selected" : "") + ">" + k + "</option>"
          ).join("") + '</select><textarea maxlength="280" data-u731-stage-note="' + i + '" placeholder="What happened?">' + crEsc(v[i]?.note || "") + "</textarea></label>"
        ).join("") + "</details>";
        return h.replace(
          '<button class="coach-primary coach-full" data-coach-save',
          fields + '<button class="coach-primary coach-full" data-coach-save'
        );
      };
    }
    function solfege(u732Result) {
      return function(t, id, d, extra) {
        const u732IsSol = host.isSolfege, crActive = host.active, u732SolStages = host.solfegeStages(), crEsc = host.escape;
        let h = u732Result(t, id, d, extra);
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
      return function(t, id, d, extra) {
        const t737Intent = host.intent, t737Option = host.option, T737_QUALITY = host.quality(), T737_HAND = host.handOptions(), u732SolStages = host.solfegeStages(), t737Note = host.note;
        d = d || {};
        let k = t737Intent(t), h;
        if (["silent", "quiet", "solfege", "reflection"].includes(k)) {
          h = '<div class="coach-form t737-form" id="' + id + '" data-intent="' + k + '"><h3 class="coach-title">' + (k === "solfege" ? "Pitch and sequence self-assessment" : k === "reflection" ? "Learning check" : "Correction result") + "</h3>";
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
        h = t737Result(t, id, d, extra);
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
        if (w.days.length >= (i === 8 ? 2 : 3) || w.status === "maintenance")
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
      const id = "x734-" + q.id + "-" + i;
      let t, raw;
      if (["pair", "silent", "corrective"].includes(kind)) {
        raw = host.task(id, "maintenance", "pair", a.seconds, {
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
        t = host.resolve(host.task(id, "warmup", "warmup", a.seconds, { drill: "barre" }));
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
        t = host.resolve(host.task(id, "warmup", "warmup", a.seconds, { drill: +k }));
        if (t.type !== "warmup" || host.retention(t)) throw Error("Technique protected");
      } else if (kind === "engine") {
        t = host.resolve(
          host.task(id, "maintenance", "engine", a.seconds, { key: k, engine: +p, purpose: "extra" })
        );
        if (t.type !== "engine") throw Error("Engine unavailable");
      } else {
        t = host.resolve(
          host.task(id, "ear", kind, a.seconds, {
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
  function solfegeStage(t, ms) {
    let n = t.seconds >= 360 ? 3 : 1, span = t.seconds / n, elapsed = Math.max(0, t.seconds - ms / 1e3), i = Math.min(n - 1, Math.floor(elapsed / span));
    return { i, n, left: Math.max(0, Math.ceil((i + 1) * span - elapsed)), s: SOLFEGE_STAGES[i] };
  }
  function splitStages(seconds, steps) {
    let total = steps.reduce((s, x) => s + x[0], 0), left = seconds;
    return steps.map(([weight, action], i) => {
      let n = i === steps.length - 1 ? left : Math.floor(seconds * weight / total);
      left -= n;
      return { seconds: n, action };
    }).filter((s) => s.seconds > 0);
  }
  function createTechnique(ports) {
    function profile(id, initial) {
      var c = ports.ensure();
      if (!c.tech) c.tech = {};
      var k = String(id);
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
    function beatCells(groups, labels, chords) {
      return '<div class="coach-pattern v61-pattern"><div class="v61-grid" style="grid-template-columns:repeat(' + groups.length + ',minmax(0,1fr))">' + groups.map(function(g, i) {
        return '<div class="v61-beat" data-v61-beat="' + i + '">' + (chords ? "<strong>" + ports.escape(chords[i]) + "</strong>" : "") + "<small>" + ports.escape(labels[i]) + '</small><div class="v61-strokes">' + g.split("").map(function(x, j) {
          return '<b data-v61-sub="' + j + '">' + ports.escape(x) + "</b>";
        }).join("") + "</div></div>";
      }).join("") + "</div></div>";
    }
    function baseGuide(t, full) {
      var h = "";
      if (t.type === "pair") {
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
      ).join("") + '</div><div class="coach-notice" id="v7StageCue"><b>' + ports.escape(q.s.name) + '</b> \xB7 <span id="v7StageLeft">' + ports.formatTime(q.left) + "</span><p>" + ports.escape(q.s.task) + '</p></div><div id="v7StageDetails">' + (x ? ports.songSection(x, a?.v7Section || 0, q.s.ear, a?.v7Pattern) : t.v7Kind === "correction" ? correctionPattern(t, q.i) : "") + "</div>" + (x && !q.s.ear ? ports.songArrangement(x) : "");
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
        if (t.v7Kind === "correction")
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
      return {
        count: v && v.value.trim() !== "" ? Number(v.value) : null,
        lost: !!(l && l.checked),
        cause: c ? c.value : "",
        hand: h ? h.value : "",
        note: n ? n.value.trim().slice(0, 280) : "",
        fullRun: !!(f && f.checked)
      };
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
      var result = ports.crGrade(
        d.count,
        d.hand,
        d.lost,
        +form.dataset.crSeconds,
        form.dataset.crKind
      ), g = form.querySelector("[data-cr-grade]");
      g.className = "coach-grade " + (result.qualifies ? "good" : result.code === "unstable" || result.code === "pain" ? "bad" : result.code === "pending" ? "" : "warn");
      var msg = result.code === "pending" ? "Enter count and hand condition." : d.hand === "pain" ? "Physical practice stops; recovery mode opens." : d.hand === "tense" ? "No consolidation credit. Correct tension first." : result.qualifies ? "Accuracy qualifies, subject to the exercise and retention rules." : result.code === "unknown" ? "Unknown count never qualifies." : result.code === "unstable" ? "Stop speed testing for this pair today." : "Hold BPM and diagnose.";
      g.innerHTML = "<strong>" + ports.crEsc(result.label) + "</strong>" + ports.crEsc(msg);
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
    function fullFResult(t, d, ts, day, hand, e) {
      let qualified = false, retained = false, decision = "Completed \u2014 self-assessment only";
      let w = ports.v7F(), str = Array.from(
        { length: 6 },
        (_, i) => ["clear", "unclear", "untested"].includes(d.strings?.[i]) ? d.strings[i] : "untested"
      );
      let ok = t.seconds === 120 && str.every((s) => s === "clear") && d.fresh && hand === "relaxed" && !t.interrupted;
      let rest = t.testStartedAt - (t.fPriorAt || 0);
      w.lastAt = Math.max(w.lastAt, ts);
      e.barreShape = "133211";
      e.stringClarity = str;
      e.freshFormations = !!d.fresh;
      e.clearStrings = str.filter((s) => s === "clear").length;
      e.testedStrings = str.filter((s) => s !== "untested").length;
      if (ok && t.fPurpose === "retention" && t.fPriorAt > 0 && rest >= ports.CRS_DAY_MS) {
        retained = qualified = true;
        w.status = "maintenance";
        w.due = ports.v61DatePlus(day, 7);
        w.days = [];
        w.history.push({ day, ts, retained: true });
        decision = "Full F retained; next review " + w.due;
      } else if (ok && t.fPurpose === "development") {
        if (!w.days.includes(day)) w.days.push(day);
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
    function intentCommit(previous, t, d, ts, id, opts) {
      let intent = ports.t737Intent(t), r = previous(t, d, ts, id, opts);
      if (!r.entry) return r;
      let e = r.entry, a = ports.crActive();
      e.assessmentVersion = 737;
      e.trainingIntent = intent;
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
            a.task.interrupted ? "Interrupted: no qualification." : a.task.v7Extra || a.task.u73Assisted ? "Reinforcement / assisted: no independent credit." : "Observed accuracy only. Final credit depends on pattern, exercise and retention rules."
          );
        }
      }
    }
    function interruptionCommit(previous, t, d, ts, id, opts) {
      let a = ports.crActive(), f = t.v7Kind === "fullF" && t.interrupted, engine = t.type === "engine" && t.interrupted, old = f ? ports.crCopy(ports.v7F()) : engine ? ports.crCopy(ports.state.engines[t.key][t.engine]) : null;
      if (a) ports.t737UITick(a);
      let r = previous(t, d, ts, id, opts);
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
    function crExtraPendingPayload(id, t) {
      var p = {
        id,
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
        var id = ports.pendingUnloggedTimerId();
        if (id) {
          var t = ports.timers[id];
          ports.t737Store.writePending(crExtraPendingPayload(id, t));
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
        var result = ports.crCommit(t, d, token.ts, token.id, { extra: true });
        if (pain && !result?.duplicate) {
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
    function u73SaveLegacyWarm(id) {
      let tm = ports.timers[id], m = /^wu(\d+)$/.exec(id), hand = ports.document.querySelector(".u73-legacy-hand")?.value, v = ports.document.getElementById("u73LegacyCount")?.value, count = v === "" || v == null ? null : Number(v);
      if (!tm?.completed || !m && id !== "sq") return;
      if (!hand || count !== null && (!Number.isInteger(count) || count < 0 || count > 1e4)) {
        ports.document.getElementById("u73LegacyError").textContent = "Select hand condition and a valid count or leave the count blank.";
        return;
      }
      if (hand === "pain") return ports.crPain(true);
      let old = ports.crCopy(ports.state);
      try {
        let t = {
          id: "legacy-" + id,
          block: "warmup",
          type: "warmup",
          drill: m ? +m[1] : "barre",
          seconds: tm.total,
          bpm: tm.bpmAtStop || void 0,
          title: ports.timerHumanName(id),
          purpose: "extra",
          ungraded: id === "sq",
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
          "u73-legacy-" + id + "-" + ports.now(),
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
      if (ports.countInOn) {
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
    function makeTimer(id, total, opt) {
      if (!ports.timers[id])
        ports.timers[id] = {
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
        if (opt && opt.sig) ports.timers[id].sig = opt.sig;
        if (opt && opt.bpm != null) ports.timers[id].bpm = opt.bpm;
        if (opt && opt.onDone) ports.timers[id].onDone = opt.onDone;
        if (opt && opt.noMetro != null) ports.timers[id].noMetro = opt.noMetro;
      }
      return ports.timers[id];
    }
    function markReady(id) {
      var sb = ports.document.querySelector('[data-savefor="' + id + '"]');
      if (sb) {
        sb.classList.add("ready");
        sb.disabled = false;
      }
    }
    function markNotReady(id) {
      var t = ports.timers[id];
      if (t) t.completed = false;
      var sb = ports.document.querySelector('[data-savefor="' + id + '"]');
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
      var id = ports.runningTimerId();
      return !!(id && ports.timers[id] && !ports.timers[id].noMetro);
    }
    function setAdjDim(id, on) {
      var els = ports.document.querySelectorAll('[data-tadj="' + id + '"]');
      for (var i = 0; i < els.length; i++) {
        els[i].classList.toggle("dim", !!on);
      }
    }
    function crSetMetroLock() {
      var a = ports.crActive(), lock = !!a;
      ["metroInput", "bpmDown", "bpmUp", "metroPlay"].forEach(function(id) {
        var el = ports.document.getElementById(id);
        if (el) el.disabled = lock;
      });
    }
    function tickTimer(id) {
      var t = ports.timers[id];
      if (!t) return;
      var now = ports.now(), gap = t.lastTick ? now - t.lastTick : 1e3;
      if (t.run && gap > ports.GAP_PAUSE_MS) {
        t.lastTick = now;
        ports.pauseTimer(
          id,
          "The screen locked or the app was in the background, so the timer paused. Tap play to resume."
        );
        return;
      }
      var step = Math.max(1, Math.round(gap / 1e3));
      t.lastTick = now;
      t.left -= step;
      t.elapsed += step;
      var el = ports.document.getElementById("tv-" + id);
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
        ports.activeTimerId = ports.activeTimerId === id ? null : ports.activeTimerId;
        if (el) {
          el.classList.remove("running");
          el.classList.add("done");
          el.textContent = "done";
        }
        var btn = ports.document.querySelector('[data-tstart="' + id + '"]');
        if (btn) {
          btn.innerHTML = "&#9654;";
          btn.classList.remove("on");
        }
        if (!t.noMetro) ports.stopMetro();
        ports.markReady(id);
        ports.syncPending();
        ports.setAdjDim(id, false);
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
    function startTimerById(id) {
      if (ports.gtPainIntent) {
        ports.gtPainNotice();
        return false;
      }
      var t = ports.timers[id];
      if (!t) return;
      var el = ports.document.getElementById("tv-" + id);
      var btn = ports.document.querySelector('[data-tstart="' + id + '"]');
      if (t.run) {
        ports.pauseTimer(id);
        return;
      }
      var pending = ports.pendingUnloggedTimerId();
      if (pending) {
        ports.flashMustLogReminder(pending);
        return;
      }
      var lockWhy = ports.lockReasonFor(id);
      if (lockWhy) {
        ports.flashLockToast(lockWhy);
        return;
      }
      var otherRun = ports.runningTimerId();
      if (otherRun && otherRun !== id) {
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
      ports.markNotReady(id);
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
        ports.activeTimerId = id;
        if (t.sig) ports.setSig(t.sig);
        if (t.elapsed === 0) {
          var tgt = ports.timerTarget(id);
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
      ports.setAdjDim(id, true);
      ports.wakeAcquire();
      ports.updateWakeLine();
      t.iv = ports.setInterval(function() {
        ports.tickTimer(id);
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
    function pauseTimer(id, why) {
      var t = ports.timers[id];
      if (!t || !t.run) return false;
      ports.clearInterval(t.iv);
      t.run = false;
      if (ports.activeTimerId === id) ports.activeTimerId = null;
      if (!t.noMetro) t.bpmAtStop = ports.metroBpm;
      var btn = ports.document.querySelector('[data-tstart="' + id + '"]'), el = ports.document.getElementById("tv-" + id);
      if (btn) {
        btn.innerHTML = "&#9654;";
        btn.classList.remove("on");
      }
      if (el) el.classList.remove("running");
      if (!t.noMetro) ports.stopMetro();
      if (!t.completed) ports.markNotReady(id);
      ports.setAdjDim(id, false);
      ports.wakeReleaseIfIdle();
      if (why) ports.flashToast("Timer paused", why);
      return true;
    }
    function timerTarget(id) {
      if (id.indexOf("sw-") === 0) {
        var rest = id.slice(3), dash = rest.indexOf("-"), kid = rest.slice(0, dash), sl = rest.slice(dash + 1);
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
      if (id.indexOf("eng-") === 0) {
        var er = id.slice(4).split("-"), ek = er[0], en = +er[1];
        if (!ports.state.engines[ek] || !ports.state.engines[ek][en]) return null;
        var ove = ports.planBpmOverride(ek + "|" + en);
        if (ove != null) return { bpm: ove, why: "weekly plan: start here this week" };
        var ed = ports.state.engines[ek][en], le = ports.lastEngEntry(ek, en);
        return {
          bpm: ports.targetBpm(ed.curBpm, ed.curStreak, le),
          why: ports.targetWhy(ed.curBpm, ed.curStreak, le)
        };
      }
      if (id.indexOf("wu") === 0) {
        var wi = parseInt(id.slice(2), 10);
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
        var id = ports.runningTimerId();
        if (id) {
          ports.pauseTimer(id);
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
    function coachTimerTarget(base, id) {
      if (ports.crEnabled() && id.startsWith("sw-")) {
        var p = ports.parseTid(id);
        if (p && p.pn)
          return {
            bpm: ports.crPair(p.k, p.pn).working,
            why: "CRS working tempo \u2014 optional practice"
          };
      }
      return base(id);
    }
    function coachStart(base, id) {
      if (ports.crEnabled()) {
        var why = ports.lockReasonFor(id);
        if (why && !(ports.timers[id] && ports.timers[id].run)) {
          ports.flashLockToast(why);
          return;
        }
        if (ports.crActive()) {
          ports.flashToast("Guided session pending", "Use the Today screen.");
          return;
        }
        var p = ports.parseTid(id);
        if (p && p.pn && !(ports.timers[id] && ports.timers[id].run)) {
          ports.crPair(p.k, p.pn).lastTargetedAt = ports.now();
          ports.save();
        }
      }
      return base(id);
    }
    function coachPause(base, id, why) {
      if (id === "coach") return ports.crPause(why);
      var res = base(id, why);
      if (res && ports.crEnabled()) {
        var p = ports.parseTid(id);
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
    function techLegacyStart(base, id) {
      var m = /^wu([0-9]+)$/.exec(id), k = m ? m[1] : id === "sq" ? "barre" : null;
      if (k !== null && ports.crEnabled()) {
        var w = ports.v61Tech(k, 60);
        if (w.days.length >= (k === "8" ? 2 : 3) || w.status === "maintenance") {
          ports.flashLockToast(
            "Retention pending or maintenance scheduled. Use the assigned guided test."
          );
          return;
        }
        if (!ports.lockReasonFor(id)) {
          w.lastAt = ports.now();
          ports.save();
        }
      }
      return base(id);
    }
    function techLegacyPause(base, id, why) {
      var r = base(id, why), m = /^wu([0-9]+)$/.exec(id), k = m ? m[1] : id === "sq" ? "barre" : null;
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
    function fullFTick(base) {
      let a = ports.crActive(), before = a?.status;
      base();
      a = ports.crActive();
      if (a?.task.v7Kind === "fullF" && before === "countin" && a.status === "running") {
        ports.v7F().lastAt = ports.now();
        ports.save();
      }
    }
    function fullFPause(base, why) {
      ports.v7MediaPause();
      let a = ports.crActive();
      if (a?.status === "running" && a.task.v7Kind) {
        a.task.interrupted = true;
        if (a.task.v7Kind === "fullF") ports.v7F().lastAt = ports.now();
      }
      return base(why);
    }
    function fullFRestore(base) {
      let a = ports.crActive();
      if (a?.status === "running" && a.task.v7Kind) {
        a.task.interrupted = true;
        if (a.task.v7Kind === "fullF") ports.v7F().lastAt = ports.now();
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
        ports.pause();
        ports.player.source = s;
        ports.player.error = "";
        ports.player.matched = false;
        ports.element("p72Confirm").checked = false;
      }
      ports.render();
    }
    function loadYouTube(id) {
      if (!id) {
        ports.player.error = "Enter a valid YouTube video link.";
        ports.status();
        return;
      }
      ports.destroy();
      ports.player.matched = false;
      ports.player.source = "youtube";
      ports.player.videoId = id;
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
            videoId: id,
            playerVars: { playsinline: 1, origin: ports.location.origin, autoplay: 0 },
            events: {
              onReady: (e) => {
                if (g !== ports.player.generation) return;
                ports.player.yt = e.target;
                ports.player.ready = true;
                ports.player.error = "";
                ports.rememberSource(id);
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
    function status() {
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
          let hash = await ports.crypto.subtle.digest("SHA-256", await f.arrayBuffer());
          if (key === ports.player.key && ports.file.files?.[0] === f)
            ports.player.hash = Array.from(
              new Uint8Array(hash),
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
      status,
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
      section(x, sec) {
        let i = x.sections.findIndex((z) => sec >= z.start && sec < z.end);
        if (i < 0) i = sec < x.sections[0].start ? 0 : x.sections.length - 1;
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
        let x = ports.V7_SONGS[t.libraryIndex], orig = q.loop.slice(), chord = orig[0], k = "A", loop = [chord], bpm = ports.Math.min(q.bpm, 50), holds = [4], note = "One chord; keep a steady pulse and use gentle strokes.";
        if (issue === "Sixteenth-note rhythm" && t.libraryIndex !== 5 && (0, ports.s71Pattern)(x, "C")) {
          k = "C";
          bpm = ports.Math.min(q.bpm, 40);
          note = "Muted strings or one familiar chord. Count 1 e & a, keep your hand moving through silent subdivisions. Repeat one beat at a time, then the full bar.";
        } else if (issue === "Pattern changes") {
          note = "One chord or muted strings. Alternate gentle and steady every two bars; no chord changes.";
        } else if (issue === "Chord changes") {
          if (orig.length > 1) {
            loop = [orig[0], orig[1]];
            holds = [4, 4];
          }
          note = "Gentle downstrokes only. Isolate the two displayed chords, release pressure, land accurately. Keep the pulse.";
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
          bpm,
          keys: [k],
          correction733: { issue: issue || "None reported", note }
        };
      },
      priorSixteenth(t) {
        let id = ports.V7_SONGS[t.libraryIndex]?.id, e = ports.state.log.find((x) => x.libraryId === id && x.songReviewVersion === 1);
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
        return (0, ports.u733CorrectionSchedule)(t, q, (0, ports.l72Issue)({ reviews }));
      },
      ensureCorrection(t, u) {
        if ((0, ports.s71Mode)(t, u.index) === "correct" && !u.schedule.correction733 && !u.stageStarted)
          u.schedule = (0, ports.u733CorrectionSchedule)(t, u.schedule, (0, ports.l72Issue)(u));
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
        let u = a.s71, c = u.coverage737;
        return !!(a.task.v7Stages[u.index]?.run && u.endReason === "recording-ended" && c && c.index === u.index && c.valid && c.started <= 0.3 && c.last >= c.duration - 0.4 && (0, ports.u733Match)(a.task, u.recordingIdentity, c.duration) && !a.task.interrupted);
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
          let target = u.mediaPos;
          u.u733LastLocalPos = target;
          try {
            v.currentTime = target;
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
        if (a.status === "running") a.task.interrupted = true;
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
        if (!u || !e.target.matches("[data-u731-mode]")) return;
        let m = e.target.value;
        if (m === "auto" && !u.timingMatched) return;
        u.guidanceMode = m;
        (0, ports.s71Clock)(a);
        (0, ports.s71Save)();
      },
      guidanceAction(e) {
        let a = (0, ports.crActive)(), b = e.target.closest("[data-u731-pattern],[data-u731-mark],[data-u731-prep]");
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
          }
        }
        return u733Start(mode);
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
        return {
          rating: f.querySelector("[name=s71rating]:checked")?.value || "",
          issues: [...f.querySelectorAll("[name=s71issue]:checked")].map(
            (e) => ports.S71_ISSUES[+e.value]
          ),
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
        let snapshot = (0, ports.crCopy)(ports.state), t = a.task, stage = t.v7Stages[u.index], rec = {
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
          recordingPass: !!d.run,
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
            (r) => r.issues.includes(ports.S71_ISSUES[[1, 2, 0, 3, 4, 5][i]]) || i === 2 && r.issues.includes("Sixteenth-note rhythm")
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
          if (!r.entry) throw Error("Duplicate session");
          Object.assign(r.entry, {
            songReviewVersion: 1,
            plannedSecs: t.seconds,
            stageReviews: (0, ports.crCopy)(u.reviews),
            legacyUnreviewedMs: u.legacyElapsedMs || 0,
            arrangementScope: [3, 4].includes(t.libraryIndex) ? "playable" : "full",
            deferredSections: [3, 4].includes(t.libraryIndex),
            fullRun: r.entry.recordingPasses > 0 && !t.interrupted && ![3, 4].includes(t.libraryIndex),
            legacyReviewDraft: u.legacyDraft || void 0
          });
          r.entry.meta = u.reviews.length + " stage reviews \xB7 " + r.entry.recordingPasses + " reported recording passes \xB7 " + (0, ports.fmt)(r.entry.secs) + " actual / " + (0, ports.fmt)(t.seconds) + " planned";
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
        return s71DoneBase(t) || ports.state.log.some(
          (e) => e.songReviewVersion === 1 && e.coachCompleted && e.dayKey === (0, ports.todayKey)() && e.coachTaskId === t.id && e.coachTaskKey === (0, ports.crSignature)(t) && e.plannedSecs === t.seconds
        );
      },
      archive(a, why, deferSave = false) {
        let u = a?.s71;
        if (!u || !u.reviews.length && !u.draft?.rating && !u.draft?.hand && !u.actualMs && !u.difficultyMarks?.length)
          return;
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
            else if (["Cue too early", "Cue too late"].includes(z.reason))
              scores["Entrances / stops"] = (scores["Entrances / stops"] || 0) + 1;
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

  // src/media/song-view.mjs
  function createSongView(ports) {
    return {
      grid(x, k) {
        let p = (0, ports.s71Pattern)(x, k);
        if (!p) return "";
        let n = p.strokes.length, labels = n === 16 ? ["1", "e", "&", "a", "2", "e", "&", "a", "3", "e", "&", "a", "4", "e", "&", "a"] : ["1", "&", "2", "&", "3", "&", "4", "&"];
        return '<div class="s71-strokes">' + p.strokes.map(
          (v, i) => '<span data-s71-beat="' + ports.Math.floor(i / (n / 4)) + '"><small>' + labels[i] + '</small><b class="' + (v === "-" ? "silent" : "") + '">' + (v === "D" ? "\u2193" : v === "U" ? "\u2191" : "\u2013") + "</b></span>"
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
        ).join("") + '</div><label class="coach-label">What needs work? (select any)</label><div class="s71-options">' + ports.S71_ISSUES.map(
          (n, i) => '<label><input type="checkbox" name="s71issue" value="' + i + '" ' + (d.issues?.includes(n) ? "checked" : "") + ">" + (0, ports.crEsc)(n) + "</label>"
        ).join("") + '</div><label class="coach-label">Hand condition<select name="s71hand"><option value="">Select</option>' + [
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
        if (review) return h + (0, ports.s71ReviewHTML)(a);
        h += '<div class="s71-clock" id="s71Clock">' + (0, ports.fmt)(ports.Math.ceil(u.left / 1e3)) + '</div><div class="coach-small s71-center" id="s71Time">' + (needs ? "Recording " + (0, ports.fmt)(ports.Math.floor(u.mediaPos || 0)) : "Stage time remaining") + '</div><div class="s71-progress">' + t.v7Stages.map(
          (_, i) => '<span class="' + (i < u.index ? "done" : i === u.index ? "current" : "") + '"></span>'
        ).join("") + '</div><div class="s71-cue" id="s71Cue" data-cue="">' + (0, ports.s71CueHTML)(t, u).html + "</div>";
        if (!running)
          h += '<p class="s71-instruction">' + (0, ports.crEsc)(
            m === "correct" ? (0, ports.s71Correction)(t, u) : (0, ports.s71ShortTask)(t, u.index)
          ) + "</p>";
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
        let keys = t.libraryIndex === 5 ? ["A", "B"] : ["A", "B", "C"];
        return '<div class="u731-tools"><label class="coach-label">Rhythm guidance<select data-u731-mode><option value="auto" ' + (mode === "auto" ? "selected" : "") + (!u.timingMatched ? " disabled" : "") + '>Automatic \xB7 approximate section map</option><option value="manual" ' + (mode === "manual" ? "selected" : "") + '>Manual rhythm reference</option><option value="independent" ' + (mode === "independent" ? "selected" : "") + ">Independent listening</option></select></label>" + (mode === "manual" ? '<div class="coach-actions">' + keys.map(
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
        return {
          key: "correct733:" + k + ":" + idx + ":" + intensity,
          pattern: k,
          html: '<p class="coach-small">Target: ' + (0, ports.crEsc)(c.issue) + " \xB7 " + q.bpm + " BPM</p><h3>" + ports.S71_NAMES[k] + '</h3><p class="s71-intensity">Intensity ' + intensity + "/5</p>" + (0, ports.s71Grid)(ports.V7_SONGS[t.libraryIndex], k) + '<p class="s71-phrase">' + (0, ports.crEsc)(q.loop[idx]) + (q.loop.length > 1 ? " \u2192 " + (0, ports.crEsc)(q.loop[(idx + 1) % 2]) : " \xB7 one chord or muted strings") + "</p><p>" + (0, ports.crEsc)(c.note) + "</p>"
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
  function createListeningWorkflow(ports) {
    return {
      stages(t) {
        return t.seconds >= 360 ? [120, 120, t.seconds - 240] : t.seconds >= 300 ? [120, 120, t.seconds - 240] : [t.seconds];
      },
      initialize(a) {
        return a.l72 || (a.l72 = {
          index: 0,
          left: (0, ports.l72Stages)(a.task)[0] * 1e3,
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
        if (!(0, ports.l72Is)(t) || !(0, ports.p72Ready)())
          return (0, ports.flashToast)(
            "Recording not ready",
            "Load YouTube or choose a local file first."
          );
        if (a && (a.day !== (0, ports.crISO)() || a.status === "running" || ["review", "result"].includes(a.l72?.phase)))
          return;
        if (!a) {
          if ((0, ports.runningTimerId)() || (0, ports.pendingUnloggedTimerId)()) return;
          let id = "l72-" + ports.Date.now() + "-" + ports.Math.random().toString(36).slice(2);
          a = ports.state.coach.active = {
            id,
            task: t,
            day: (0, ports.crISO)(),
            status: "paused",
            remainingMs: t.seconds * 1e3,
            createdAt: ports.Date.now(),
            started: false
          };
        }
        let u = (0, ports.l72Init)(a), ident = (0, ports.p72Identity)();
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
        (0, ports.p72Play)(u.mediaPos).catch(() => (0, ports.l72Pause)("Playback failed."));
        (0, ports.crTimerFlags)(a);
        (0, ports.crSetMetroLock)();
        (0, ports.l72Save)();
        (0, ports.wakeAcquire)();
        (0, ports.crRenderToday)();
        (0, ports.clearInterval)(ports.coachRunInterval);
        ports.coachRunInterval = (0, ports.setInterval)(ports.crTick, 100);
      },
      pause(why) {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || ["review", "result"].includes(a.l72?.phase)) return false;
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
        if (a.l72.left <= 1) return (0, ports.l72Finish)("recording-ended");
        a.l72.mediaPos = a.task.listening.start || 0;
        return (0, ports.l72Pause)(
          "Recording ended before stage completion. Resume to replay the recording and finish the remaining time."
        );
      },
      finish(reason) {
        let a = (0, ports.crActive)();
        if (!(0, ports.l72Is)(a?.task) || a.l72.phase === "review") return;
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
        l72RestoreBase();
        let a = (0, ports.crActive)();
        if ((0, ports.l72Is)(a?.task)) {
          let u = (0, ports.l72Init)(a);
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
        if (b.dataset.l72 === "start") (0, ports.l72Start)();
        if (b.dataset.l72 === "pause") (0, ports.l72Pause)();
        if (b.dataset.l72 === "review") (0, ports.l72Review)();
        if (b.dataset.l72 === "complete") (0, ports.l72Complete)();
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
        if ((0, ports.l72Is)(a?.task) && ports.p72.source === "local" && a.status === "running")
          (0, ports.l72Pause)("Recording could not be decoded.");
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
        let u = a.l72, d = (0, ports.l72Read)(), st = (0, ports.l72Stages)(a.task);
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
          actualSecs: ports.Math.round(st[u.index] - u.left / 1e3),
          source: u.source,
          answers: d,
          hintShown: !!u.hintUsed,
          reason: u.reason,
          mediaPosition: u.mediaPos
        });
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
          let t = a.task, grade2 = u.grade || (0, ports.l72Grade)(t, u.reviews), r = (0, ports.crCommit)(
            Object.assign({}, t, { seconds: ports.Math.round(u.actualMs / 1e3) }),
            {
              note: u.reviews.map((z) => z.answers.note).filter(Boolean).join(" | "),
              hand: "unknown"
            },
            u.finishedAt || ports.Date.now(),
            a.id
          );
          if (!r.entry) throw Error("Duplicate session");
          Object.assign(r.entry, {
            listeningVersion: 1,
            listeningId: t.listening.id,
            listeningTitle: t.listening.title,
            plannedSecs: t.seconds,
            stageReviews: (0, ports.crCopy)(u.reviews),
            listeningGrade: grade2,
            meta: grade2.status === "pending-reference" ? "Listening reviewed \xB7 answer key pending" : "Listening reviewed \xB7 provisional " + (grade2.score ?? "\u2014") + "/" + grade2.max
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
        return l72DoneBase(t) || ports.state.log.some(
          (e) => e.listeningVersion === 1 && e.coachCompleted && e.dayKey === (0, ports.todayKey)() && e.coachTaskId === t.id && e.coachTaskKey === (0, ports.crSignature)(t) && e.plannedSecs === t.seconds
        );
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
            actualMs: a.l72.actualMs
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
  function createMediaClock(ports) {
    return {
      mediaTickWrapper(l72TickBase) {
        let a = (0, ports.crActive)(), isL = (0, ports.l72Is)(a?.task), isY = (0, ports.s71song)(a?.task) && a.s71?.mediaMode === "youtube";
        if (!isL && !isY) return l72TickBase();
        if (a.status !== "running") return;
        let u = isL ? a.l72 : a.s71, now = ports.performance.now(), gap = now - ports.coachTickAt;
        ports.coachTickAt = now;
        if (a.day !== (0, ports.crISO)() || gap > 3500 || ports.document.hidden)
          return (0, ports.crPause)("App inactive or new day.");
        let status = (0, ports.p72State)(), pos = (0, ports.p72Position)();
        if (status === "changed")
          return (0, ports.crPause)(
            "The embedded recording changed. Reload the intended video before resuming."
          );
        if (status === "ended")
          return isL ? (0, ports.l72End)() : (0, ports.s71FinishStage)("recording-ended");
        if (status === "playing") {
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
    return {
      ...createListeningWorkflow(ports),
      ...createListeningReview(ports),
      ...createListeningView(ports),
      ...createMediaClock(ports)
    };
  }

  // src/media/lesson-curriculum.mjs
  function createLessonCurriculum(ports) {
    return {
      records() {
        return ports.state.log.filter((e) => e.module735 && e.coachCompleted && !e.interrupted);
      },
      level(track) {
        let lessons = ports.M735_LESSONS[track] || [], logs = (0, ports.m735Records)(), last = [];
        for (let i = 0; i < lessons.length; i++) {
          let all = logs.filter((e) => e.module735.track === track && e.module735.lesson === i).sort((a, b) => a.ts - b.ts), failed = ports.Math.max(
            0,
            ...all.filter((e) => e.module735.correct === false).map((e) => e.ts)
          ), rows = all.filter((e) => e.module735.correct === true && e.ts > failed);
          last.push(all.at(-1)?.ts || 0);
          if (!rows.some(
            (e, j) => rows.slice(0, j).some((p) => p.dayKey !== e.dayKey && e.ts - p.ts >= ports.CRS_DAY_MS)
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
          cfg.name = ports.M735_LESSONS[track][lesson].name;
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
        let z = (0, ports.m735Task)(t, "rhythm"), old = (0, ports.crCopy)(ports.state);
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
          (0, ports.l72Init)((0, ports.crActive)());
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
        let records = (0, ports.m735Records)(), rh = records.filter(
          (e) => e.module735.track === "rhythm" && e.module735.lesson === 0 && e.module735.correct === true
        );
        let checkpoint = rh.some(
          (e) => rh.some((p) => p.dayKey !== e.dayKey && e.ts - p.ts >= ports.CRS_DAY_MS)
        );
        let tracks = checkpoint ? ["rhythm", "song", "pitch", "fretboard"] : ["rhythm", "pitch", "fretboard"];
        if (Object.hasOwn((0, ports.crPlan)()?.approvedLessons737 || {}, "harmony"))
          tracks.push("harmony");
        let last = (k) => ports.Math.max(0, ...records.filter((e) => e.module735.track === k).map((e) => e.ts || 0));
        return (0, ports.m735Task)(t, tracks.sort((a, b) => last(a) - last(b))[0]);
      },
      introLevelWrapper(previous, track) {
        return ["rhythm", "pitch", "fretboard", "harmony"].includes(track) ? 0 : previous(track);
      },
      fallbackAction() {
        let a = (0, ports.crActive)(), t = a?.task || (0, ports.crCurrent)();
        if (a?.started || !(0, ports.l72Is)(t)) return;
        let z = (0, ports.m735Task)(
          { ...t, u733Replacement: { protected: "Assigned listening slot" } },
          "rhythm"
        );
        let old = (0, ports.crCopy)(ports.state);
        try {
          ports.state.coach.active = {
            id: a?.id || "fallback-" + ports.Date.now(),
            task: z,
            day: (0, ports.crISO)(),
            remainingMs: z.seconds * 1e3,
            status: "paused",
            createdAt: ports.Date.now(),
            started: false
          };
          (0, ports.l72Init)((0, ports.crActive)());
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
  }

  // src/media/lesson-audio.mjs
  function createLessonAudio(ports) {
    return {
      parts(t) {
        let first = ports.Math.floor(t.seconds / 4);
        return [first, 2 * first];
      },
      rhythm(t, pos) {
        let m = t.module735, b = (0, ports.m735Parts)(t), end = m.audioRevision === 736 ? ports.Math.floor(t.seconds * 3 / 4) : b[1], stage = pos < b[0] ? 0 : pos < b[1] ? 1 : pos < end ? 2 : 3;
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
      wave(t) {
        const math = ports.Math;
        const rate = 16e3, len = (t.seconds + 2) * rate, buf = new ports.ArrayBuffer(44 + len * 2), v = new ports.DataView(buf), out = new ports.Int16Array(buf, 44);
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
        let tone = (start, hz, dur, amp) => {
          let a = math.round(start * rate), n = math.round(dur * rate);
          for (let i = 0; i < n && a + i < len; i++) {
            let x = i / rate, env = math.min(1, x / 8e-3) * math.min(1, (dur - x) / 0.025);
            out[a + i] = math.max(
              -32767,
              math.min(
                32767,
                out[a + i] + math.round(amp * 32767 * env * math.sin(2 * math.PI * hz * x))
              )
            );
          }
        };
        let m = t.module735, l = ports.M735_LESSONS[m.track][m.lesson], b = (0, ports.m735Parts)(t), section = (x) => x < b[0] ? 0 : x < b[1] ? 1 : m.answer;
        if (m.track === "rhythm") {
          const metroClick = (start, accent, amp) => {
            let a = math.round(start * rate), n = math.round(0.07 * rate);
            for (let j = 0; j < n && a + j < len; j++) {
              let x = j / rate, env = x < 1e-3 ? 1e-4 * math.pow(amp / 1e-4, x / 1e-3) : amp * math.pow(1e-4 / amp, math.min(1, (x - 1e-3) / 0.059));
              out[a + j] = math.round(
                32767 * env * math.sin(2 * math.PI * (accent ? 1320 : 880) * x)
              );
            }
          };
          for (let i = 0; i < t.seconds + 2; i++) {
            let p = (0, ports.m736Rhythm)(t, i), q = p.q;
            if (m.lesson === 3) {
              let loud = p.local % 2 === q;
              metroClick(i, loud, loud ? 0.5 : 0.22);
            } else {
              let n = l.counts[q];
              metroClick(i, true, 0.5);
              for (let j = 1; j < n; j++) metroClick(i + j / n, false, 0.22);
            }
          }
        } else {
          for (let i = 0; i < t.seconds + 2; i += 4) {
            let q = section(i);
            if (m.track === "pitch") {
              let notes = m.lesson === 0 ? q === 0 ? [55, 59] : [59, 55] : q === 0 ? [55, 59] : [55, 62];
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
        previous(t, a);
        if (!t?.module735 || t.module735.track === "song" || ports.p72Panel.hidden) return;
        let key = "listen:" + t.listening.id;
        if (ports.p72.key !== key) return;
        if (!ports.v7MediaURL || ports.p72.hash !== "module-" + t.module735.token) {
          ports.p72.source = "local";
          ports.p72.hash = "module-" + t.module735.token;
          ports.v7MediaURL = ports.URL.createObjectURL((0, ports.m735Audio)(t));
          ports.p72V.src = ports.v7MediaURL;
          ports.p72V.load();
        }
        ports.p72.source = "local";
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
        (0, ports.p72El)("v7MediaNote").textContent = "Low-volume examples generated on your device. Adjust device volume to comfort.";
      },
      metadata() {
        let t = (0, ports.crActive)()?.task || (ports.v61Focus ? (0, ports.crCurrent)() : null);
        if (t?.module735 && t.module735.track !== "song" && ports.p72.key === "listen:" + t.listening.id)
          (0, ports.p72El)("p72Status").textContent = "Built-in audio ready \xB7 starts with lesson \xB7 no internet needed";
      },
      stopDemo() {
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
        if (!["running", "countin"].includes((0, ports.crActive)()?.status))
          (0, ports.t737DemoPlay)(b.dataset.t737Demo);
        return;
      }
    };
  }

  // src/media/lesson-view.mjs
  function createLessonView(ports) {
    return {
      rhythmMarkup(t, pos, running) {
        let m = t.module735, l = ports.M735_LESSONS.rhythm[m.lesson], p = (0, ports.m736Rhythm)(t, pos);
        if (p.stage === 3)
          return '<p class="coach-small">Listening test: keep tapping the beat. No pattern is shown. Choose your answer when the timer ends.</p>';
        let accent = m.lesson === 3, n = accent ? 1 : l.counts[p.q], labels = n === 1 ? [""] : n === 2 ? ["", "&"] : n === 3 ? ["", "la", "li"] : ["", "e", "&", "a"], beat = p.local, sub = ports.Math.min(n - 1, ports.Math.floor(pos % 1 * n));
        return "<p><b>" + (0, ports.crEsc)(l.choices[p.q]) + '</b> \xB7 60 BPM</p><div class="m736-beats" aria-hidden="true">' + Array.from(
          { length: 4 },
          (_, i) => '<div class="m736-cell ' + (running && beat === i ? "current" : "") + '"><div class="m736-dots">' + labels.map(
            (x, j) => '<span class="m736-dot ' + (j === 0 && (!accent || i % 2 === p.q) ? "main " : "") + (running && beat === i && sub === j ? "lit" : "") + '"></span>'
          ).join("") + '</div><div class="m736-count">' + [i + 1, ...labels.slice(1)].join(" ") + "</div></div>"
        ).join("") + '</div><p class="coach-small">' + (accent ? "Tap every numbered beat. Larger dots = emphasized clicks." : "Tap only the numbered beats. Smaller dots = softer clicks between taps.") + "</p>";
      },
      step(t, pos) {
        let m = t.module735, b = (0, ports.m735Parts)(t);
        if (m.track === "song")
          return "Keep the main pulse; focus on a single repeated instrumental rhythm. No guitar.";
        if (m.track === "rhythm") {
          let p = (0, ports.m736Rhythm)(t, pos), l2 = ports.M735_LESSONS.rhythm[m.lesson];
          return p.stage === 3 ? "Listening test: identify the final pattern by ear." : (p.stage === 0 ? "Example A: " : p.stage === 1 ? "Example B: " : "Guided comparison: ") + l2.choices[p.q];
        }
        let l = ports.M735_LESSONS[m.track][m.lesson];
        if (m.track === "fretboard" && pos >= b[1]) {
          let frets = m.lesson === 0 ? [3, 5] : [2, 5];
          return "Recall: " + (m.lesson === 0 ? "low E" : "A") + " string, fret " + frets[m.answer] + ". Which note is it?";
        }
        return pos < b[0] ? "Example A: " + l.choices[0] : pos < b[1] ? "Example B: " + l.choices[1] : "Blind practice: identify the example without looking at an answer.";
      },
      cardWrapper(previous, t, a) {
        if (!t.module735) return previous(t, a);
        let m = t.module735, u = a ? (0, ports.l72Init)(a) : { left: t.seconds * 1e3, phase: "ready", mediaPos: 0, draft: {} }, running = a?.status === "running", l = ports.M735_LESSONS[m.track]?.[m.lesson], song = m.track === "song", protection = m.maintenanceDue ? "Scheduled maintenance \xB7 " + m.maintenanceDue : "Retention rest" + (m.eligibleAt ? " \xB7 eligible " + (0, ports.u733Eligible)(m.eligibleAt - ports.CRS_DAY_MS) : "");
        let h = '<div class="coach-overline">Guided replacement \xB7 ' + (0, ports.crEsc)(m.track) + (song ? " \xB7 application" : " \xB7 lesson " + (m.lesson + 1) + " / " + ports.M735_LESSONS[m.track].length) + '</div><h2 class="coach-title">' + (0, ports.crEsc)(m.name) + '</h2><p class="coach-small">' + (0, ports.crEsc)(protection) + " \xB7 Protected: " + (0, ports.crEsc)(m.protected) + '</p><p class="coach-notice">Hands-free. Do not rehearse the protected exercise. No technical qualification.</p>';
        if (u.phase === "result") {
          let g = u.grade;
          return h + "<h3>" + (song ? "Saved for coach review" : g.correct == null ? "Not assessed" : g.correct ? "Correct" : "Not yet correct") + "</h3><p>" + (0, ports.crEsc)(
            song ? "Song reference is unverified; no automatic score." : g.expected ? "Correct answer: " + g.expected : "No confident answer recorded."
          ) + '</p><p class="coach-small">' + (song ? "Transfer practice only." : "Two correct full lessons on separate days, at least 24 hours apart, establish a learning checkpoint. New lesson levels need coach approval.") + '</p><button class="coach-primary coach-full" data-l72="complete">Save and continue</button>';
        }
        if (u.phase === "review") {
          let d = u.draft || {}, opts = song ? [
            "One sound per beat",
            "Two sounds per beat",
            "Three sounds per beat",
            "Four sounds per beat"
          ] : l.choices;
          return h + "<h3>" + (song ? "What did you hear?" : m.track === "fretboard" ? "Name the requested fretboard note" : "Identify the final blind example") + "</h3>" + (m.track === "fretboard" ? "<p>" + (0, ports.crEsc)((0, ports.m735Step)(t, t.seconds)) + "</p>" : "") + '<div id="l72Review"><label class="coach-label">Answer<select name="answer"><option value="">Choose / unsure</option>' + opts.map(
            (x, i) => '<option value="' + i + '" ' + (d.answer === String(i) ? "selected" : "") + ">" + (0, ports.crEsc)(x) + "</option>"
          ).join("") + '</select></label><label class="coach-label">Observation (optional)<textarea name="note" maxlength="280">' + (0, ports.crEsc)(d.note || "") + '</textarea></label><p id="l72Error" class="coach-small"></p><button class="coach-primary coach-full" data-l72="review">Check answer</button></div>';
        }
        return h + (song ? "<p><b>" + (0, ports.crEsc)(t.listening.title) + "</b> \xB7 assigned recording. Load the prefilled video above or choose your private copy. No need to search for a song.</p>" : "<p>" + (0, ports.crEsc)(l.tip) + "</p>") + '<div id="l72Clock" class="s71-clock">' + (0, ports.fmt)(ports.Math.ceil(u.left / 1e3)) + '</div><p id="m735Step" class="coach-notice">' + (0, ports.crEsc)((0, ports.m735Step)(t, u.mediaPos)) + "</p>" + (m.track === "rhythm" ? '<div id="m736Demo" class="m736-demo">' + (0, ports.m736DemoHTML)(t, u.mediaPos, running) + "</div>" : "") + '<p id="l72Status" class="coach-small">' + (running ? "Listening" : "Ready \xB7 timer follows audio") + '</p><button class="coach-primary coach-full" data-l72="' + (running ? "pause" : "start") + '">' + (running ? "Pause" : "Start / resume lesson") + "</button>" + (!running && song && !a ? '<button class="coach-secondary coach-full" data-m735-offline>Use built-in rhythm lesson instead</button>' : "") + '<button class="coach-danger coach-full" data-coach-pain="1">Stop for pain</button>';
      },
      tickWrapper(previous) {
        previous();
        let a = (0, ports.crActive)(), el = ports.document.getElementById("m735Step");
        if (el && a?.task.module735) {
          let pos = a.status === "running" ? (0, ports.p72Position)() : a.l72?.mediaPos || 0;
          el.textContent = (0, ports.m735Step)(a.task, pos);
          let demo = ports.document.getElementById("m736Demo");
          if (demo && a.task.module735.track === "rhythm") {
            let html = (0, ports.m736DemoHTML)(a.task, pos, a.status === "running");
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
        if (!t.module735 && (!a || !a.started) && !["review", "result"].includes(a?.l72?.phase))
          h += '<button class="coach-secondary coach-full" data-t737-fallback>Use built-in subdivision lesson (no recording needed)</button>';
        if (t.module735?.track === "fretboard" && a?.l72?.phase !== "review" && a?.l72?.phase !== "result")
          h += '<p class="coach-small">' + (0, ports.crEsc)(ports.M735_LESSONS.fretboard[t.module735.lesson].tip) + "</p>";
        return h;
      },
      fretboardCardWrapper(previous, t, a) {
        let h = previous(t, a);
        if (t.module735?.track === "fretboard" && a?.l72?.phase !== "result" && a?.l72?.phase !== "review") {
          let p = a?.l72?.mediaPos || 0, b = (0, ports.m735Parts)(t);
          if (p < b[1])
            h += '<p class="coach-small">' + (t.module735.lesson === 0 ? "Low E string: fret 3 = G \xB7 fret 5 = A" : "A string: fret 2 = B \xB7 fret 5 = D") + "</p>";
        }
        return h;
      }
    };
  }

  // src/media/lesson-review.mjs
  function createLessonReview(ports) {
    return {
      gradeWrapper(previous, t, reviews) {
        if (!t.module735) return previous(t, reviews);
        let m = t.module735, a = reviews[0]?.answers || {}, song = m.track === "song", correct = !song && a.answer !== "" && a.answer != null && Number(a.answer) === m.answer && (reviews[0]?.actualSecs || 0) >= t.seconds - 1;
        return {
          status: song ? "pending-reference" : "module-review",
          score: song ? null : correct ? 1 : 0,
          max: song ? 0 : 1,
          correct: song ? null : correct,
          expected: song ? null : ports.M735_LESSONS[m.track][m.lesson].choices[m.answer]
        };
      },
      commitWrapper(previous, t, d, ts, id, opts) {
        let r = previous(t, d, ts, id, opts);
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
        if (t.module735 && t.module735.track !== "song" && !reviews[0]?.answers?.answer && reviews[0]?.answers?.answer !== "0")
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
    return {
      ...createLessonCurriculum(ports),
      ...createLessonAudio(ports),
      ...createLessonView(ports),
      ...createLessonReview(ports)
    };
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

  // src/practice/progress-statistics.mjs
  function createProgressStatistics(host) {
    function timedSecsToday() {
      var tk = host.today(), sec = 0;
      host.state().log.forEach(function(e) {
        if (e.dayKey === tk && (e.type === "warmup" || e.type === "pair" || e.type === "engine" || e.type === "sprint" || e.type === "song" || e.type === "ear" || e.type === "theory" || e.type === "corrective" || e.type === "chord-drill"))
          sec += e.secs || 0;
      });
      return sec;
    }
    function minutesToday() {
      var sec = 0, tk = host.today();
      host.state().log.forEach(function(e) {
        if (e.secs && e.dayKey === tk) sec += e.secs;
      });
      return Math.round(sec / 60);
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
      for (var i = 0; i < 3; i++)
        h += '<span class="' + (c.days.length > i ? "on" : "") + '">Day ' + (i + 1) + (c.days.length > i ? " \u2713" : "") + "</span>";
      h += '<span class="' + (c.retentionDoneDay === host.iso() && c.stableStatus === "verified" ? "on" : c.retentionDue ? "due" : "") + '">Retention' + (c.retentionDue ? " \xB7 due" : "") + "</span></div>";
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
      if (c.retentionDue)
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
        var sec = 0;
        items.forEach(function(e) {
          if (e.secs) sec += e.secs;
        });
        L.push("");
        L.push("  --- " + host.dayHeading(dk) + "  |  " + Math.round(sec / 60) + " min total ---");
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
    const element = (id) => host.document().getElementById(id);
    function legacyApply() {
      const r = host.legacyParse(element("planText").value);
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
      element("planText").value = "";
      host.renderPlan();
      host.renderDaily();
    }
    function load() {
      element("planFile").click();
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
        element("planText").value = txt;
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
      host.applyWeekly(element("planText").value);
    }
    function guidedClear() {
      if (host.active() || host.running() || host.pending()) {
        host.notify("Finish first", "Save the active session before clearing a plan.");
        return;
      }
      if (!host.confirm(
        "Restore the default schedule? Your data and consolidation progress are preserved."
      ))
        return;
      const c = host.coach();
      if (c.plan) c.planHistory.push(c.plan);
      c.plan = host.copy(host.pilot());
      element("planText").value = "";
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
      const el = element("x734Error");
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
      host.document().querySelector("#x734Panel details")?.setAttribute("open", "");
      host.document().querySelector("#x734Panel details details")?.setAttribute("open", "");
    }
    function optionalDraft(b) {
      if (b.id === "x734Add" && host.free()) {
        const a = {
          action: element("x734Action").value,
          seconds: Number(element("x734Minutes").value) * 60,
          bpm: element("x734Bpm").value ? Number(element("x734Bpm").value) : null,
          level: Number(element("x734Level").value),
          quiet: element("x734Quiet").checked,
          instructions: element("x734Note").value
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

  // src/ui/backup-controls.mjs
  function legacyAssign(target, key, value) {
    if (target === null || target === void 0) target[key] = value;
    else Reflect.set(Object(target), key, value, target);
  }
  function createBackupControls(host) {
    function refreshStatus() {
      const status = host.exporter().status();
      for (const element of host.document().querySelectorAll("[data-gt-backup-status]")) {
        element.classList.toggle("warn", status.due);
        element.innerHTML = host.statusContents(status);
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
                  for (const id of Object.keys(host.timers())) {
                    host.clearInterval(host.timers()[id].iv);
                    delete host.timers()[id];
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
    function parseTid(id) {
      if (id.indexOf("sw-") === 0 || id.indexOf("sp-") === 0) {
        var rest = id.slice(3), d = rest.indexOf("-"), k = rest.slice(0, d), slug = rest.slice(d + 1), pn = null;
        if (host.state.pairs[k])
          Object.keys(host.state.pairs[k]).forEach(function(x) {
            if (x.replace(/[^A-Za-z0-9]/g, "") === slug) pn = x;
          });
        return { kind: id.slice(0, 2), k, pn };
      }
      if (id.indexOf("eng-") === 0) {
        var p = id.slice(4).split("-");
        return { kind: "eng", k: p[0], n: +p[1] };
      }
      return null;
    }
    function countToday(type, head, minSecs, prefix) {
      return host.todayLogs().filter(function(e) {
        return e.type === type && (prefix ? e.head && e.head.indexOf(head) === 0 : e.head === head) && (e.secs || 0) >= minSecs;
      }).length;
    }
    function listStatus(id, st) {
      var pt = host.parseTid(id);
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
    function onTodaysList(id, st) {
      return host.listStatus(id, st) === "ok";
    }
    function lockReasonFor(id) {
      var st = host.dayStatus(), m = host.dayMode();
      if (id.indexOf("wu") === 0 || id === "sq") {
        var i = parseInt(id.slice(2), 10);
        if (st.complete) return null;
        if (id === "sq" && !st.core.sqReq)
          return "Skipped on a Hands rest day: the squeeze walk loads the index.";
        if (st.core.complete)
          return "Warm-up core is done and locked. Extra drills open when today's target is met.";
        if (id !== "sq" && st.core.pool.indexOf(i) < 0)
          return "Not in today's core. It opens as an extra drill after today's target.";
        if (id === "sq" && st.core.sqDone)
          return "Done today. The squeeze walk is finished. Extras open after the whole list.";
        if (id !== "sq" && st.core.done(i))
          return "Done today. This drill is finished. Extra drills open after the whole list.";
        return null;
      }
      var kid = null;
      if (id.indexOf("sw-") === 0 || id.indexOf("sp-") === 0) kid = id.slice(3).split("-")[0];
      else if (id.indexOf("eng-") === 0) kid = id.slice(4).split("-")[0];
      if (kid === null) return null;
      if (m === "rest") return "Hands rest day: no switch or engine sessions today.";
      if (!st.core.complete) return "Finish the warm-up core first (" + st.core.remaining + " left).";
      if (kid !== "A" && !st.aMet)
        return "Finish today's Key A block first (" + st.a.count + "/" + st.t.aN + " sessions).";
      if (!st.complete) {
        var ls = host.listStatus(id, st);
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
      var cnt = 0, sec = 0;
      host.todayLogs().forEach(function(e) {
        if (e.type === "pair" && host.isAHead(e.head)) {
          sec += e.secs || 0;
          if ((e.secs || 0) >= host.MIN_SEC) cnt++;
        }
      });
      return { count: cnt, sec };
    }
    function maintToday() {
      var sec = 0;
      host.todayLogs().forEach(function(e) {
        if ((e.type === "pair" && !host.isAHead(e.head) || e.type === "engine") && (e.secs || 0) >= host.MIN_SEC_MAINT)
          sec += e.secs;
      });
      return { sec };
    }
    function targets() {
      var m = host.dayMode(), dow = host.curDow();
      if (m === "rest") return { aN: 0, maintSec: 0, songSec: 0 };
      if (m === "short") return { aN: 1, maintSec: 0, songSec: 1 };
      if (dow === 0) return { aN: 0, maintSec: host.PLAN.maintSec, songSec: host.PLAN.songMin * 60 };
      return { aN: host.PLAN.aN, maintSec: host.PLAN.maintSec, songSec: host.PLAN.songMin * 60 };
    }
    function songsToday() {
      var sec = 0;
      host.todayLogs().forEach(function(e) {
        if (e.type === "song") sec += e.secs || 0;
      });
      return { sec };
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
    function stalestEng(k, list, count) {
      return list.slice().sort(function(a, b) {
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
        var sec = e.secs || 0;
        if (e.type === "warmup") w += sec;
        else if (e.type === "pair" && host.isAHead(e.head)) a += sec;
        else if (e.type === "pair" || e.type === "engine") m += sec;
        else if (e.type === "song") s += sec;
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
      var pl = host.activePlan(), dow = host.curDow(), list = [], songs = host.state.songs || [];
      var names = pl && pl.songs && pl.songs[String(dow)] || null;
      if (names && names.length) {
        names.forEach(function(nm) {
          var q = String(nm).toLowerCase();
          var s = songs.find(function(x) {
            return (x.name || "").toLowerCase() === q;
          }) || songs.find(function(x) {
            return (x.name || "").toLowerCase().indexOf(q) >= 0;
          });
          if (s && list.indexOf(s) < 0) list.push(s);
        });
      }
      if (!list.length) {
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
            list.push(s);
            tot += s.mins;
          }
        });
      }
      return list.map(function(s) {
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
      Object.keys(ports.sprintInputDrafts).forEach(function(id) {
        var el = ports.document.getElementById(id);
        if (el) el.value = ports.sprintInputDrafts[id];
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
      Object.keys(map).forEach(function(id) {
        const el = host.document.getElementById(id);
        if (el && host.songFormDraft[map[id]] != null) el.value = host.songFormDraft[map[id]];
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
    function toast(id, className, markup, owner, duration) {
      let el = host.document.getElementById(id);
      if (!el) {
        el = host.document.createElement("div");
        el.id = id;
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
        const id = els[i].getAttribute("data-tstart");
        let why = null;
        try {
          why = host.lockReasonFor(id);
        } catch (e) {
        }
        const t = host.timers[id], live = !!(t && (t.run || t.completed));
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
    function legacyNav(target) {
      const ids = target === "skills" ? ["warmupDetails", "keysDetails"] : target === "more" ? ["planDetails", "historyDetails"] : target === "songs" ? ["songsDetails"] : target === "progress" ? ["progressDetails"] : ["todayDetails"];
      if (host.crActive() && target !== "today") {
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
      ].forEach(function(id) {
        const el2 = host.document.getElementById(id);
        if (el2) el2.open = ids.includes(id);
      });
      const el = host.document.getElementById(ids[0]);
      if (el) {
        el.open = true;
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      host.document.querySelectorAll("[data-coach-nav]").forEach(function(x) {
        x.classList.toggle("active", x.dataset.coachNav === target);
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
