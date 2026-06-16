import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Sparkles, Copy, RotateCcw, Download, Save, Dice5, ChevronRight, ExternalLink, CheckCircle2, AlertTriangle } from "lucide-react";
import FullSurpriseForm from "./components/FullSurpriseForm";

const options = {
  feelings: ["peaceful", "curious", "protected", "nostalgic", "fascinated", "lonely", "dreamlike", "sacred", "obsessed", "gently uneasy", "wonder-filled", "melancholic"],
  storyEnergy: ["long-term observation", "waiting for something", "forgotten civilization", "hidden luxury", "survival", "ritual", "preservation", "unfinished work", "rediscovery", "quiet daily life", "mystery unfolding"],
  archetypes: [
    "The Sanctuary",
    "The Threshold",
    "The Hidden Paradise",
    "The Last Outpost",
    "The Forgotten Dream",
    "The Observer",
    "The Living World",
    "The Impossible Luxury",
    "The Silent Mystery",
    "The Personal Hideout",
    "The Window Into Infinity",
    "The Sacred Machine",
  ],
  mystery: ["unknown object", "hidden activity", "incomplete evidence", "impossible natural behavior", "ancient traces", "subtle intelligence", "invisible presence", "recurring phenomenon", "unknown purpose", "something enormous implied", "traces of super-strange outer space alien creatures on either posters, books or monitors", "unexplained energy fluctuations", "cryptic messages", "anomalous wildlife behavior", "temporal distortions", "glitches in reality"],
  worlds: ["swamp", "frozen", "overgrown", "luxurious", "fungal", "biological", "cybernetic", "ritualistic", "floating", "industrial", "volcanic", "rocky", "aquatic", "urban", "dreamlike", "desert", "ancient", "mines", "alien plants", "cybercities"],
  atmosphere: ["calm", "meditative", "rainy", "warm", "cold", "dense", "alive", "hazy", "restless", "ceremonial", "spacious", "quiet", "frantic", "overflown", "slow"],
  activity: ["nearly empty", "subtle life", "occasional movement", "active ecosystem", "hidden activity", "busy civilization"],
  presence: ["almost abandoned", "recently occupied", "lived-in for years", "heavily personalized", "solitary resident", "ongoing work", "uncertain presence"],
  signature: ["one strange object", "one impossible event", "one environmental anomaly", "one symbolic detail", "one repeating pattern", "one emotional trace", "unusual light phenomena", "a recurring sound or melody", "an inexplicable structural anomaly", "a constantly shifting shadow"],
  style: ["photorealistic", "cinematic realism", "comic / graphic novel", "painterly", "concept art", "anime-inspired", "minimal", "highly detailed", "simple clean composition", "complex layered composition", "retro sci-fi", "luxury editorial", "glamorous", "elegant"],
  purpose: ["hideout", "research station", "management room", "facility observation point", "watchtower", "control center", "planting facility", "worker wardrobe room", "entrance hall", "maintenance station", "luxury residence", "signal analysis room", "archive", "creature monitoring post"],
  shotMode: ["interior", "exterior", "hybrid interior/exterior", "threshold / entrance view", "maintenance hull view"],
  interiorPerspective: ["behind desk", "entire room view", "close to glass panes", "from entrance looking in", "from workstation side", "low angle from floor", "over-the-shoulder", "wide room panorama", "looking out through a portal", "from a hidden vent", "through a security camera", "from a control panel view"],
  exteriorPerspective: ["shot from distance", "shot from above", "shot from below", "near the building", "from outpost entrance", "maintenance on the outpost hull", "looking up at the windows", "distant establishing shot", "orbital view", "from a nearby alien structure", "through a distorted lens", "night vision view"],
  roomType: ["control center", "management room", "hideout room", "research lab", "entrance hall", "planting facility room", "worker wardrobe room", "observation deck", "archive room", "signal room", "luxury lounge", "maintenance bay"],
  composition: ["wide cinematic 16:9", "centered calm composition", "asymmetric natural composition", "foreground desk elements", "huge glass panes emphasized", "building silhouette emphasized", "tiny human scale", "monumental world scale", "clean readable scene", "dense environmental storytelling"],
  limits: ["no readable text", "no people", "at most one person", "no military aesthetics", "no sterile showroom", "low clutter", "no obvious city", "no drones", "no creature close-up", "no cartoon look", "no horror", "no oversaturation"],
};

const defaultState = {
  feelings: [],
  customFeeling: "",
  storyEnergy: [],
  customStory: "",
  archetypes: [],
  mystery: [],
  customMystery: "",
  worldTendencies: [],
  customWorld: "",
  atmosphere: [],
  customAtmosphere: "",
  worldActivity: "subtle life",
  creatureAmount: 2,
  humanPresence: "lived-in for years",
  signatureNote: "",
  customSignature: "",
  soul: "",
  style: [],
  customStyle: "",
  outpostPurpose: "",
  customPurpose: "",
  shotMode: "interior",
  interiorPerspective: "behind desk",
  exteriorPerspective: "shot from distance",
  roomType: "control center",
  composition: [],
  customComposition: "",
  limits: [],
  customLimits: "",
  intensity: {
    mystery: 4,
    naturalism: 4,
    psychedelia: 3,
    coziness: 5,
    alienness: 4,
    scientificDetail: 3,
    luxury: 2,
    visualClutter: 2,
    scale: 4,
    illogicalStructures: 3,
    remoteness: 4,
    analogDigital: 3,
    ancientnessModernity: 3,
  },
};

function toggleMulti(arr, value, max = 99) {
  if (arr.includes(value)) return arr.filter((x) => x !== value);
  if (arr.length >= max) return arr;
  return [...arr, value];
}

function randomPick(arr, count) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, count);
}

function joinWithCustom(selected = [], custom = "") {
  const all = [...selected];
  if (custom.trim()) all.push(custom.trim());
  return all.length ? all.join(" + ") : "not set";
}

function buildDNA(state) {
  const signature = state.customSignature.trim() || state.signatureNote || "not set";
  return `PSYFI SCENE DNA

Viewer feeling:
${joinWithCustom(state.feelings, state.customFeeling)}

Story energy:
${joinWithCustom(state.storyEnergy, state.customStory)}

Image archetype:
${state.archetype || "not set"}

Mystery factor:
${joinWithCustom(state.mystery, state.customMystery)}
Mystery level: ${state.intensity.mystery}/5

World tendencies:
${joinWithCustom(state.worldTendencies, state.customWorld)}

Atmospheric vibe:
${joinWithCustom(state.atmosphere, state.customAtmosphere)}

World activity:
${state.worldActivity}
Creature amount: ${state.creatureAmount}/5

Human presence:
${state.humanPresence}

Signature note:
${signature}

Style guardrail:
${joinWithCustom(state.style, state.customStyle)}

Outpost purpose:
${state.customPurpose.trim() || state.outpostPurpose || "not set"}

Shot perspective:
Shot mode: ${state.shotMode}
Interior perspective: ${state.interiorPerspective}
Exterior perspective: ${state.exteriorPerspective}
Room / location type: ${state.roomType}

Composition guardrail:
${joinWithCustom(state.composition, state.customComposition)}

Negative / limit guardrails:
${joinWithCustom(state.limits, state.customLimits)}

PSYFI intensity:
Naturalism ${state.intensity.naturalism}/5
Psychedelia ${state.intensity.psychedelia}/5
Coziness ${state.intensity.coziness}/5
Alienness ${state.intensity.alienness}/5
Scientific detail ${state.intensity.scientificDetail}/5
Luxury ${state.intensity.luxury}/5
Visual clutter ${state.intensity.visualClutter}/5
Scale ${state.intensity.scale}/5

Human soul:
${state.soul.trim() || "not set — must come from the human"}`;
}

function buildInstruction(state) {
  return `${buildDNA(state)}

TASK FOR AI:
Use this Scene DNA to create a coherent PSYFI Outpost image prompt. Do not merely list the DNA. Translate it into one complete visual scene. The guardrails define style, outpost purpose, shot perspective, room/location type, composition, and limits. Respect them more strongly than invented details. The final scene should feel emotionally specific, not generic. Respect the human soul detail exactly and make it subtle but visible. Invent concrete visual details only where needed, but do not overload the scene.`;
}

function buildPrompt(state) {
  const signature = state.customSignature.trim() || state.signatureNote || "one subtle unforgettable detail";
  const purpose = state.customPurpose.trim() || state.outpostPurpose || "outpost";
  return `Create a ${joinWithCustom(state.style, state.customStyle)} PSYFI outpost image. Outpost purpose: ${purpose}. Shot mode: ${state.shotMode}. Interior perspective: ${state.interiorPerspective}. Exterior perspective: ${state.exteriorPerspective}. Room or location type: ${state.roomType}. Viewer feeling: ${joinWithCustom(state.feelings, state.customFeeling)}. Story energy: ${joinWithCustom(state.storyEnergy, state.customStory)}. Image archetype: ${state.archetype || "not set"}. World tendencies: ${joinWithCustom(state.worldTendencies, state.customWorld)}. Atmospheric vibe: ${joinWithCustom(state.atmosphere, state.customAtmosphere)}. Mystery factor: ${joinWithCustom(state.mystery, state.customMystery)}, mystery level ${state.intensity.mystery}/5. World activity: ${state.worldActivity}, creature amount ${state.creatureAmount}/5. Human presence: ${state.humanPresence}. Signature note: ${signature}. Human soul detail: ${state.soul.trim() || "one small imperfect personal trace"}. Composition: ${joinWithCustom(state.composition, state.customComposition)}. Limits / avoid: ${joinWithCustom(state.limits, state.customLimits)}. Tuning: naturalism ${state.intensity.naturalism}/5, psychedelia ${state.intensity.psychedelia}/5, coziness ${state.intensity.coziness}/5, alienness ${state.intensity.alienness}/5, scientific detail ${state.intensity.scientificDetail}/5, luxury ${state.intensity.luxury}/5, visual clutter ${state.intensity.visualClutter}/5, scale ${state.intensity.scale}/5.`;
}

function runSelfTests() {
  const testState = {
    ...defaultState,
    feelings: ["curious"],
    customFeeling: "protected",
    style: ["photorealistic"],
    customStyle: "editorial",
    customPurpose: "swamp research hideout",
    soul: "a tiny scratched toy spaceship beneath the window",
  };

  console.assert(toggleMulti(["a"], "a").length === 0, "toggleMulti removes an existing value");
  console.assert(toggleMulti(["a"], "b", 1).join("+") === "a", "toggleMulti respects max selection count");
  console.assert(joinWithCustom(["curious"], "protected") === "curious + protected", "joinWithCustom merges selected and custom values");
  console.assert(buildDNA(testState).includes("Human soul:"), "buildDNA includes Human soul section");
  console.assert(buildPrompt(testState).includes("swamp research hideout"), "buildPrompt uses custom purpose");
  console.assert(buildInstruction(testState).includes("TASK FOR AI"), "buildInstruction includes AI task block");
}

if (typeof window !== "undefined" && !window.__psyfiStudioSelfTestsDone) {
  window.__psyfiStudioSelfTestsDone = true;
  runSelfTests();
}

async function safeWriteClipboard(text) {
  if (!text) return { ok: false, reason: "Nothing to copy." };

  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return { ok: true, method: "clipboard" };
    }
  } catch (error) {
    return {
      ok: false,
      reason: "Clipboard access is blocked by this browser or sandbox. The text is selected below so you can copy it manually.",
      error,
    };
  }

  return {
    ok: false,
    reason: "Clipboard API is unavailable. The text is selected below so you can copy it manually.",
  };
}

function Chip({ label, selected, onClick }) {
  return <button type="button" onClick={onClick} className={`rounded-2xl px-4 py-3 text-left border transition ${selected ? "border-emerald-300 bg-emerald-300/10 text-emerald-100" : "border-neutral-800 bg-neutral-950 hover:border-neutral-600 text-neutral-300"}`}>{label}</button>;
}

function Section({ title, subtitle, children }) {
  return <Card className="bg-neutral-900 border-neutral-800 rounded-2xl shadow-xl"><CardContent className="p-5 space-y-4"><div><h2 className="text-xl font-semibold">{title}</h2>{subtitle && <p className="text-sm text-neutral-400 mt-1">{subtitle}</p>}</div>{children}</CardContent></Card>;
}

function CopyStatus({ status }) {
  if (!status.message) return null;
  const isError = status.type === "error";
  return (
    <div className={`rounded-2xl border px-4 py-3 text-sm flex gap-2 items-start ${isError ? "border-amber-500/40 bg-amber-500/10 text-amber-100" : "border-emerald-400/40 bg-emerald-400/10 text-emerald-100"}`}>
      {isError ? <AlertTriangle size={18} className="mt-0.5 shrink-0"/> : <CheckCircle2 size={18} className="mt-0.5 shrink-0"/>}
      <span>{status.message}</span>
    </div>
  );
}

export default function PsyfiOutpostStudioV2() {
  const [step, setStep] = useState(0);
  const [state, setState] = useState(defaultState);
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState("");
  const [copyStatus, setCopyStatus] = useState({ type: "", message: "" });
  const [outputMode, setOutputMode] = useState("dna");
  const [showFullSurpriseForm, setShowFullSurpriseForm] = useState(false);
  const outputRef = useRef(null);

  const pages = ["Emotional foundation", "World personality", "Mystery & presence", "Guardrails", "PSYFI tuning", "Output lab"];
  const dna = useMemo(() => buildDNA(state), [state]);
  const instruction = useMemo(() => buildInstruction(state), [state]);
  const prompt = useMemo(() => buildPrompt(state), [state]);
  const activeOutput = outputMode === "prompt" ? prompt : outputMode === "instruction" ? instruction : dna;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("psyfi-studio-v2-history");
      if (saved) setHistory(JSON.parse(saved));
    } catch {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("psyfi-studio-v2-history", JSON.stringify(history));
    } catch {
      // localStorage may be blocked in some preview environments. Ignore safely.
    }
  }, [history]);

  function update(patch) { setState((s) => ({ ...s, ...patch })); }
  function updateIntensity(key, value) { setState((s) => ({ ...s, intensity: { ...s.intensity, [key]: value } })); }
  function reset() { setStep(0); setState(defaultState); setOutputMode("dna"); setCopyStatus({ type: "", message: "" }); }

  function surpriseCurrentPage() {
    if (step === 0) update({ feelings: randomPick(options.feelings, 2), storyEnergy: randomPick(options.storyEnergy, 1), archetype: randomPick(options.archetypes, 1)[0] });
    if (step === 1) update({ worldTendencies: randomPick(options.worlds, 3), atmosphere: randomPick(options.atmosphere, 3), worldActivity: randomPick(options.activity, 1)[0], creatureAmount: Math.floor(Math.random() * 6) });
    if (step === 2) update({ mystery: randomPick(options.mystery, 2), humanPresence: randomPick(options.presence, 1)[0], signatureNote: randomPick(options.signature, 1)[0] });
    if (step === 3) update({ style: randomPick(options.style, 1), outpostPurpose: randomPick(options.purpose, 1)[0], shotMode: randomPick(options.shotMode, 1)[0], interiorPerspective: randomPick(options.interiorPerspective, 1)[0], exteriorPerspective: randomPick(options.exteriorPerspective, 1)[0], roomType: randomPick(options.roomType, 1)[0], composition: randomPick(options.composition, 2), limits: randomPick(options.limits, 2) });
    if (step === 4) setState((s) => ({ ...s, intensity: { mystery: s.intensity.mystery, naturalism: 4, psychedelia: 3 + Math.floor(Math.random() * 3), coziness: 3 + Math.floor(Math.random() * 3), alienness: 3 + Math.floor(Math.random() * 3), scientificDetail: 2 + Math.floor(Math.random() * 4), luxury: 1 + Math.floor(Math.random() * 5), visualClutter: 1 + Math.floor(Math.random() * 3), scale: 3 + Math.floor(Math.random() * 3), illogicalStructures: 3 + Math.floor(Math.random() * 3), remoteness: 3 + Math.floor(Math.random() * 3), analogDigital: 3 + Math.floor(Math.random() * 3), ancientnessModernity: 3 + Math.floor(Math.random() * 3) } }));
  }

  function selectOutputText() {
    if (outputRef.current) {
      outputRef.current.focus();
      outputRef.current.select();
    }
  }

  async function copy(text, label) {
    const result = await safeWriteClipboard(text);
    setCopied(label);

    if (result.ok) {
      setCopyStatus({ type: "success", message: "Copied to clipboard." });
    } else {
      selectOutputText();
      setCopyStatus({ type: "error", message: result.reason });
    }

    setTimeout(() => setCopied(""), 1400);
  }

  async function launchGenerator(url, label) {
    const result = await safeWriteClipboard(prompt);
    setCopied(label);

    if (result.ok) {
      setCopyStatus({ type: "success", message: "Prompt copied. Opening generator now." });
    } else {
      setOutputMode("prompt");
      setTimeout(selectOutputText, 0);
      setCopyStatus({ type: "error", message: `${result.reason} The generator still opens in a new tab.` });
    }

    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => setCopied(""), 1600);
  }

  function save() {
    setHistory([{ date: new Date().toISOString(), outputMode, dna, instruction, prompt }, ...history].slice(0, 30));
  }

  function exportHistory() {
    const blob = new Blob([JSON.stringify({ state, history }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "psyfi-scene-dna.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  const surpriseFull = ({ overallIdea, guardrails, signatureNotes, humanSoul }) => {
    // Automatically pick random options for fields 1-5
    const randFeelings = randomPick(options.feelings, 2);
    const randStoryEnergy = randomPick(options.storyEnergy, 1);
    const randArchetype = randomPick(options.archetypes, 1)[0];
    const randMystery = randomPick(options.mystery, 2);
    const randWorlds = randomPick(options.worlds, 3);
    const randAtmosphere = randomPick(options.atmosphere, 3);
    const randActivity = randomPick(options.activity, 1)[0];
    const randPresence = randomPick(options.presence, 1)[0];
    const randSignature = randomPick(options.signature, 1)[0];
    const randStyle = randomPick(options.style, 1);
    const randPurpose = randomPick(options.purpose, 1)[0];
    const randShotMode = randomPick(options.shotMode, 1)[0];
    const randInterior = randomPick(options.interiorPerspective, 1)[0];
    const randExterior = randomPick(options.exteriorPerspective, 1)[0];
    const randRoomType = randomPick(options.roomType, 1)[0];
    const randComposition = randomPick(options.composition, 2);
    const randLimits = randomPick(options.limits, 2);

    setState((s) => ({
      ...s,
      feelings: randFeelings,
      customFeeling: overallIdea.trim() || "",
      storyEnergy: randStoryEnergy,
      customStory: "",
      archetype: randArchetype,
      mystery: randMystery,
      customMystery: "",
      worldTendencies: randWorlds,
      customWorld: "",
      atmosphere: randAtmosphere,
      customAtmosphere: "",
      worldActivity: randActivity,
      creatureAmount: Math.floor(Math.random() * 6),
      humanPresence: randPresence,
      signatureNote: randSignature,
      customSignature: signatureNotes.trim() || "",
      soul: humanSoul.trim() || "",
      style: randStyle,
      customStyle: "",
      outpostPurpose: randPurpose,
      customPurpose: "",
      shotMode: randShotMode,
      interiorPerspective: randInterior,
      exteriorPerspective: randExterior,
      roomType: randRoomType,
      composition: randComposition,
      customComposition: "",
      limits: randLimits,
      customLimits: guardrails.trim() || "",
      intensity: {
        mystery: s.intensity.mystery,
        naturalism: 4,
        psychedelia: 3 + Math.floor(Math.random() * 3),
        coziness: 3 + Math.floor(Math.random() * 3),
        alienness: 3 + Math.floor(Math.random() * 3),
        scientificDetail: 2 + Math.floor(Math.random() * 4),
        luxury: 1 + Math.floor(Math.random() * 5),
        visualClutter: 1 + Math.floor(Math.random() * 3),
        scale: 3 + Math.floor(Math.random() * 3),
        illogicalStructures: 3 + Math.floor(Math.random() * 3),
        remoteness: 3 + Math.floor(Math.random() * 3),
        analogDigital: 3 + Math.floor(Math.random() * 3),
        ancientnessModernity: 3 + Math.floor(Math.random() * 3),
      },
    }));
    // Set step to 5 (Output lab)
    setStep(5);
    setOutputMode("prompt"); // Immediately show the prompt
    setShowFullSurpriseForm(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-300 mb-2"><Sparkles size={18}/><span className="text-sm tracking-wide">PSYFI Outpost Studio V2</span></div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Scene Psychology Engine</h1>
            <p className="text-neutral-400 mt-3 max-w-3xl">Build emotional Scene DNA first, then add guardrails for style, purpose, shot perspective, room type, composition, and limits.</p>
          </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={reset}><RotateCcw size={16} className="mr-2"/>Reset</Button>
              <Button variant="secondary" onClick={exportHistory}><Download size={16} className="mr-2"/>Export</Button>
              <Button variant="secondary" onClick={() => setShowFullSurpriseForm(true)}>FULL SURPRISE OUTPUT</Button>
            </div>
        </div>

        {showFullSurpriseForm && (
          <FullSurpriseForm
            onSubmit={surpriseFull}
            onCancel={() => setShowFullSurpriseForm(false)}
          />
        )}

        <CopyStatus status={copyStatus}/>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {pages.map((p, i) => <button type="button" key={p} onClick={() => setStep(i)} className={`rounded-full px-3 py-2 text-center text-sm transition ${i === step ? "bg-emerald-400 text-neutral-950" : i < step ? "bg-neutral-700 hover:bg-neutral-600" : "bg-neutral-900 text-neutral-500 hover:text-neutral-300"}`}>{i + 1}. {p}</button>)}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-5">
            <AnimatePresence mode="wait">
              {step === 0 && <motion.div key="page1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                <Section title="Viewer feeling" subtitle="What should the viewer emotionally experience? Choose 1–3.">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.feelings.map((x) => <Chip key={x} label={x} selected={state.feelings.includes(x)} onClick={() => update({ feelings: toggleMulti(state.feelings, x, 3) })}/>)}</div>
                  <Input value={state.customFeeling} onChange={(e) => update({ customFeeling: e.target.value })} placeholder="custom feeling, e.g. damp luxury mixed with loneliness" className="bg-neutral-950 border-neutral-800"/>
                </Section>
                <Section title="Story energy" subtitle="What invisible story exists here? Choose 1–2.">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.storyEnergy.map((x) => <Chip key={x} label={x} selected={state.storyEnergy.includes(x)} onClick={() => update({ storyEnergy: toggleMulti(state.storyEnergy, x, 2) })}/>)}</div>
                  <Input value={state.customStory} onChange={(e) => update({ customStory: e.target.value })} placeholder="custom story energy" className="bg-neutral-950 border-neutral-800"/>
                </Section>
                <Section title="Image archetype" subtitle="What is this image at its deepest level? Choose one.">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.archetypes.map((x) => <Chip key={x} label={x} selected={state.archetype === x} onClick={() => update({ archetype: x })}/>)}</div>
                </Section>
              </motion.div>}

              {step === 1 && <motion.div key="page2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                <Section title="World tendencies" subtitle="Broad creative forces, not fixed objects. Multi-select.">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{options.worlds.map((x) => <Chip key={x} label={x} selected={state.worldTendencies.includes(x)} onClick={() => update({ worldTendencies: toggleMulti(state.worldTendencies, x, 6) })}/>)}</div>
                  <Input value={state.customWorld} onChange={(e) => update({ customWorld: e.target.value })} placeholder="custom world tendency" className="bg-neutral-950 border-neutral-800"/>
                </Section>
                <Section title="Atmospheric vibe" subtitle="How does reality behave? Choose 2–4.">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{options.atmosphere.map((x) => <Chip key={x} label={x} selected={state.atmosphere.includes(x)} onClick={() => update({ atmosphere: toggleMulti(state.atmosphere, x, 4) })}/>)}</div>
                  <Input value={state.customAtmosphere} onChange={(e) => update({ customAtmosphere: e.target.value })} placeholder="custom atmosphere" className="bg-neutral-950 border-neutral-800"/>
                </Section>
                <Section title="World activity" subtitle="How much life and motion exists?">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.activity.map((x) => <Chip key={x} label={x} selected={state.worldActivity === x} onClick={() => update({ worldActivity: x })}/>)}</div>
                  <div className="space-y-2"><div className="flex justify-between text-sm"><span>Creature amount</span><span className="text-neutral-500">{state.creatureAmount}/5</span></div><Slider value={[state.creatureAmount]} min={0} max={5} step={1} onValueChange={(v) => update({ creatureAmount: v[0] })}/></div>
                </Section>
              </motion.div>}

              {step === 2 && <motion.div key="page3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                <Section title="Signature note" subtitle="What becomes memorable? One primary idea only.">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.signature.map((x) => <Chip key={x} label={x} selected={state.signatureNote === x && !state.customSignature} onClick={() => update({ signatureNote: x, customSignature: "" })}/>)}</div>
                  <Textarea value={state.customSignature} onChange={(e) => update({ customSignature: e.target.value })} placeholder="or write one signature idea, e.g. rain condensation revealing hidden symbols" className="bg-neutral-950 border-neutral-800 min-h-24"/>
                </Section>
                <Section title="Mystery factor" subtitle="What creates unanswered questions? Choose 1–3.">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.mystery.map((x) => <Chip key={x} label={x} selected={state.mystery.includes(x)} onClick={() => update({ mystery: toggleMulti(state.mystery, x, 3) })}/>)}</div>
                  <Input value={state.customMystery} onChange={(e) => update({ customMystery: e.target.value })} placeholder="custom mystery factor" className="bg-neutral-950 border-neutral-800"/>
                  <div className="space-y-2"><div className="flex justify-between text-sm"><span>Mystery level</span><span className="text-neutral-500">{state.intensity.mystery}/5</span></div><Slider value={[state.intensity.mystery]} min={1} max={5} step={1} onValueChange={(v) => updateIntensity("mystery", v[0])}/></div>
                </Section>
                <Section title="Human presence" subtitle="What evidence of people exists?">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.presence.map((x) => <Chip key={x} label={x} selected={state.humanPresence === x} onClick={() => update({ humanPresence: x })}/>)}</div>
                </Section>
              </motion.div>}

              {step === 3 && <motion.div key="page4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                <Section title="Style guardrail" subtitle="What visual language should the output obey? Choose 1–3.">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.style.map((x) => <Chip key={x} label={x} selected={state.style.includes(x)} onClick={() => update({ style: toggleMulti(state.style, x, 3) })}/>)}</div>
                  <Input value={state.customStyle} onChange={(e) => update({ customStyle: e.target.value })} placeholder="custom style guardrail" className="bg-neutral-950 border-neutral-800"/>
                </Section>
                <Section title="Outpost purpose" subtitle="Why does this outpost exist? Choose one or write your own.">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.purpose.map((x) => <Chip key={x} label={x} selected={state.outpostPurpose === x && !state.customPurpose} onClick={() => update({ outpostPurpose: x, customPurpose: "" })}/>)}</div>
                  <Input value={state.customPurpose} onChange={(e) => update({ customPurpose: e.target.value })} placeholder="custom purpose" className="bg-neutral-950 border-neutral-800"/>
                </Section>
                <Section title="Shot perspective" subtitle="Control camera logic, room/location type, and composition.">
                  <div className="space-y-4">
                    <div><p className="text-sm text-neutral-400 mb-2">Shot mode</p><div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.shotMode.map((x) => <Chip key={x} label={x} selected={state.shotMode === x} onClick={() => update({ shotMode: x })}/>)}</div></div>
                    <div><p className="text-sm text-neutral-400 mb-2">Interior perspective</p><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{options.interiorPerspective.map((x) => <Chip key={x} label={x} selected={state.interiorPerspective === x} onClick={() => update({ interiorPerspective: x })}/>)}</div></div>
                    <div><p className="text-sm text-neutral-400 mb-2">Exterior perspective</p><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{options.exteriorPerspective.map((x) => <Chip key={x} label={x} selected={state.exteriorPerspective === x} onClick={() => update({ exteriorPerspective: x })}/>)}</div></div>
                    <div><p className="text-sm text-neutral-400 mb-2">Room / location type</p><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{options.roomType.map((x) => <Chip key={x} label={x} selected={state.roomType === x} onClick={() => update({ roomType: x })}/>)}</div></div>
                    <div><p className="text-sm text-neutral-400 mb-2">Composition guardrails</p><div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.composition.map((x) => <Chip key={x} label={x} selected={state.composition.includes(x)} onClick={() => update({ composition: toggleMulti(state.composition, x, 3) })}/>)}</div></div>
                    <Input value={state.customComposition} onChange={(e) => update({ customComposition: e.target.value })} placeholder="custom composition guardrail" className="bg-neutral-950 border-neutral-800"/>
                    <div><p className="text-sm text-neutral-400 mb-2">Negative / limit guardrails</p><div className="grid grid-cols-2 md:grid-cols-3 gap-3">{options.limits.map((x) => <Chip key={x} label={x} selected={state.limits.includes(x)} onClick={() => update({ limits: toggleMulti(state.limits, x, 6) })}/>)}</div></div>
                    <Input value={state.customLimits} onChange={(e) => update({ customLimits: e.target.value })} placeholder="custom limits, e.g. no readable signs, no centered character" className="bg-neutral-950 border-neutral-800"/>
                  </div>
                </Section>
              </motion.div>}

              {step === 4 && <motion.div key="page5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                <Section title="PSYFI intensity" subtitle="How far should reality bend?">
                  <div className="grid md:grid-cols-2 gap-5">{Object.entries(state.intensity).filter(([k]) => !["mystery", "illogicalStructures", "remoteness", "analogDigital", "ancientnessModernity"].includes(k)).map(([key, value]) => <div key={key} className="space-y-2"><div className="flex justify-between text-sm"><span className="capitalize text-neutral-300">{key.replace(/([A-Z])/g, " $1")}</span><span className="text-neutral-500">{value}/5</span></div><Slider value={[value]} min={1} max={5} step={1} onValueChange={(v) => updateIntensity(key, v[0])}/></div>)}
                  <div className="space-y-2"><div className="flex justify-between text-sm"><span className="capitalize text-neutral-300">illogical structures and elements</span><span className="text-neutral-500">{state.intensity.illogicalStructures}/5</span></div><Slider value={[state.intensity.illogicalStructures]} min={1} max={5} step={1} onValueChange={(v) => updateIntensity("illogicalStructures", v[0])}/></div>
                  <div className="space-y-2"><div className="flex justify-between text-sm"><span className="capitalize text-neutral-300">remoteness</span><span className="text-neutral-500">{state.intensity.remoteness}/5</span></div><Slider value={[state.intensity.remoteness]} min={1} max={5} step={1} onValueChange={(v) => updateIntensity("remoteness", v[0])}/></div>
                  <div className="space-y-2"><div className="flex justify-between text-sm"><span className="capitalize text-neutral-300">analog / digital</span><span className="text-neutral-500">{state.intensity.analogDigital}/5</span></div><Slider value={[state.intensity.analogDigital]} min={1} max={5} step={1} onValueChange={(v) => updateIntensity("analogDigital", v[0])}/></div>
                  <div className="space-y-2"><div className="flex justify-between text-sm"><span className="capitalize text-neutral-300">ancientness / modernity</span><span className="text-neutral-500">{state.intensity.ancientnessModernity}/5</span></div><Slider value={[state.intensity.ancientnessModernity]} min={1} max={5} step={1} onValueChange={(v) => updateIntensity("ancientnessModernity", v[0])}/></div>
                  </div>
                </Section>
                <Section title="Human soul" subtitle="What comes from YOU and nowhere else? One small, strange, personal detail.">
                  <Textarea value={state.soul} onChange={(e) => update({ soul: e.target.value })} placeholder="e.g. a cheap toy spaceship beneath the window; one chair is always slightly rotated; the owner secretly loves this place" className="bg-neutral-950 border-neutral-800 min-h-40"/>
                  <p className="text-xs text-neutral-500">Rule: this should not be generated automatically. It is your fingerprint.</p>
                </Section>
              </motion.div>}

              {step === 5 && <motion.div key="page6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                <Section title="Output lab" subtitle="Scene DNA first. Prompt only when you want it.">
                  <div className="flex flex-wrap gap-2">
                    <Button variant={outputMode === "dna" ? "default" : "secondary"} onClick={() => setOutputMode("dna")}>Scene DNA</Button>
                    <Button variant={outputMode === "instruction" ? "default" : "secondary"} onClick={() => setOutputMode("instruction")}>AI instruction</Button>
                    <Button variant={outputMode === "prompt" ? "default" : "secondary"} onClick={() => setOutputMode("prompt")}>Image prompt</Button>
                  </div>
                  <Textarea ref={outputRef} value={activeOutput} readOnly className="bg-neutral-950 border-neutral-800 min-h-96 text-neutral-200 font-mono text-sm"/>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => copy(activeOutput, outputMode)}><Copy size={16} className="mr-2"/>{copied === outputMode ? "Copied / selected" : "Copy current output"}</Button>
                    <Button variant="secondary" onClick={() => copy(dna, "dna")}>Copy DNA</Button>
                    <Button variant="secondary" onClick={() => copy(instruction, "instruction")}>Copy instruction</Button>
                    <Button variant="secondary" onClick={() => copy(prompt, "prompt")}>Copy prompt</Button>
                    <Button variant="secondary" onClick={save}><Save size={16} className="mr-2"/>Save</Button>
                  </div>
                  <div className="mt-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-4 space-y-3">
                    <div>
                      <h3 className="text-lg font-semibold">Launch image generator</h3>
                      <p className="text-sm text-neutral-400 mt-1">These buttons try to copy the image prompt first, then open the generator. If your browser blocks clipboard access, the prompt is selected for manual copying.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="secondary" onClick={() => launchGenerator("https://chatgpt.com/", "chatgpt") }><ExternalLink size={16} className="mr-2"/>{copied === "chatgpt" ? "Prompt ready" : "Open ChatGPT Images"}</Button>
                      <Button variant="secondary" onClick={() => launchGenerator("https://gemini.google.com/app", "gemini") }><ExternalLink size={16} className="mr-2"/>{copied === "gemini" ? "Prompt ready" : "Open Gemini"}</Button>
                      <Button variant="secondary" onClick={() => launchGenerator("https://grok.com/", "grok") }><ExternalLink size={16} className="mr-2"/>{copied === "grok" ? "Prompt ready" : "Open Grok"}</Button>
                      <Button variant="secondary" onClick={() => launchGenerator("https://ideogram.ai/", "ideogram") }><ExternalLink size={16} className="mr-2"/>{copied === "ideogram" ? "Prompt ready" : "Open Ideogram"}</Button>
                    </div>
                  </div>
                </Section>
              </motion.div>}
            </AnimatePresence>
          </div>

          <div className="space-y-5 lg:sticky lg:top-6">
            <Card className="bg-neutral-900/95 border-neutral-800 rounded-2xl shadow-xl"><CardContent className="p-5 space-y-4">
              <h2 className="text-xl font-semibold">Live Scene DNA</h2>
              <div className="bg-neutral-950 rounded-2xl border border-neutral-800 p-4 max-h-[520px] overflow-auto whitespace-pre-wrap text-xs text-neutral-300 font-mono">{dna}</div>
              <div className="flex gap-2"><Button size="sm" onClick={() => copy(dna, "sidebar")}>{copied === "sidebar" ? "Copied / selected" : "Copy DNA"}</Button></div>
            </CardContent></Card>
            <Card className="bg-neutral-900 border-neutral-800 rounded-2xl"><CardContent className="p-5 space-y-3"><h3 className="text-lg font-semibold">Control layers</h3><ul className="text-xs text-neutral-500 space-y-1"><li>• Psychology: feeling, story, archetype</li><li>• World: tendencies, atmosphere, activity</li><li>• Mystery: factor, presence, signature</li><li>• Guardrails: style, purpose, camera, room, limits</li><li>• Human soul: your non-generic detail</li></ul></CardContent></Card>
          </div>
        </div>

        <Card className="sticky bottom-4 z-20 bg-neutral-900/95 backdrop-blur border-neutral-800 rounded-2xl shadow-2xl">
          <CardContent className="p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="text-sm text-neutral-400">Page: <span className="text-emerald-300">{pages[step]}</span></div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}>Back</Button>
              <Button variant="secondary" onClick={surpriseCurrentPage}><Dice5 size={16} className="mr-2"/>Surprise page</Button>
              {step < pages.length - 1 ? <Button onClick={() => setStep(Math.min(pages.length - 1, step + 1))}>Next <ChevronRight size={16} className="ml-2"/></Button> : <Button onClick={() => copy(activeOutput, "bottom") }><Copy size={16} className="mr-2"/>{copied === "bottom" ? "Copied / selected" : "Copy Output"}</Button>}
            </div>
          </CardContent>
        </Card>

        {history.length > 0 && <Card className="bg-neutral-900 border-neutral-800 rounded-2xl"><CardContent className="p-6 space-y-3"><h2 className="text-xl font-semibold">Saved outputs</h2><div className="space-y-3 max-h-72 overflow-auto">{history.map((h, i) => <div key={i} className="bg-neutral-950 border border-neutral-800 rounded-xl p-3"><div className="text-sm text-emerald-300">{new Date(h.date).toLocaleString()} · {h.outputMode}</div><p className="text-sm text-neutral-400 line-clamp-2">{h.dna}</p></div>)}</div></CardContent></Card>}
      </div>
    </div>
  );
}
