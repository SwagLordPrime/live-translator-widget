// LIVE TRANSLATOR: one tap opens a new Claude chat that starts translating between you and someone else.

// ---- CHANGE THESE ----
const I_SPEAK = "English"; // your language. If it isn't English, put "English" in the list below and take your own out
// One line per language: name, hello, "an AI translates for us". Add true at the end if Claude's voice mode can't speak it: that chat is typed.
// The languages it speaks: https://support.claude.com/en/articles/11101966-use-voice-mode
const LANGS = [
  ["Spanish", "Hola", "Una IA traduce para nosotros"],
  ["Any language", "Hello", "Claude asks which one"], // keep this name as it is
  ["French", "Bonjour", "Une IA traduit pour nous"],
  ["Arabic", "مرحبا", "الذكاء الاصطناعي يترجم لنا"],
  ["Chinese", "你好", "AI 正在为我们翻译"],
  ["Portuguese", "Olá", "Uma IA traduz para nós"],
  ["Korean", "안녕하세요", "AI가 통역해 드립니다"],
  ["Russian", "Добрый день", "Нам переводит ИИ"],
  ["Japanese", "こんにちは", "AIが通訳します"],
  ["German", "Hallo", "Eine KI übersetzt für uns"],
  ["Hindi", "नमस्ते", "AI हमारे लिए अनुवाद कर रहा है"],
  ["Vietnamese", "Xin chào", "AI đang dịch cho chúng ta", true],
];
const TOP = "#0B2B5C", BOTTOM = "#071B3D", BUBBLE = "#FFD166", BUTTON = "#FFFFFF", DARK = "#071B3D"; // colors
// ---- END ----

const ASK = l => l[0] === "Any language" ? "Help me talk with someone who speaks a different language. Start live translation: ask me which language they speak. I speak " + I_SPEAK + "."
  : l[3] ? `Be my interpreter with someone who speaks ${l[0]}. I speak ${I_SPEAK}. When I write ${I_SPEAK}, answer with only the ${l[0]}. When they write ${l[0]}, answer with only the ${I_SPEAK}. Start with one short line in ${l[0]} that says an AI is translating for us.`
  : `Help me talk with someone who speaks ${l[0]}. I speak ${I_SPEAK}.`;
const urlOf = l => "https://claude.ai/new?q=" + encodeURIComponent(ASK(l));
const INK = "#FFFFFF", GRAY = "#FFFFFFC2";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight, o = {}) => Text(s, { font, weight, color: INK, lineLimit: 1, ...o });
const mode = (l, o) => Icon(l[3] ? "keyboard" : "microphone", { font: 17, style: "fill", label: l[3] ? "Typed" : "Spoken", ...o });

// Their speech bubble. A tap turns to the next language.
const bubble = (l, height, font) => Button({ action: "next", style: "plain", label: "Next language, now " + l[0], maxWidth: "infinity" },
  ZStack({ align: "bottomTrailing", maxWidth: "infinity", height },
    Path({ d: [["M", 0, 0], ["L", 1, 0], ["L", 1, 1], ["Z"]], fill: BUBBLE, width: 24, height: 16, padding: { trailing: 16 } }),
    VStack({ align: "leading", spacing: 0, maxWidth: "infinity", height: height - 12, padding: { horizontal: 12 }, background: BUBBLE, cornerRadius: "concentric", margin: { bottom: 12 } },
      t(l[1], font, "bold", { ...LEFT, color: DARK, accentable: true, minScale: 0.45, contentTransition: "interpolate" }),
      t(l[0], 13, "medium", { ...LEFT, color: DARK, minScale: 0.8 }))));
const start = (l, small) => Link(urlOf(l), HStack({ spacing: 8, height: 40, maxWidth: "infinity", background: BUTTON, clip: "capsule" },
  small ? null : mode(l, { color: DARK }), t("Translate", 17, "semibold", { color: DARK })));
const row = (h, two) => l => Link(urlOf(l), HStack({ spacing: 12, height: h, ...LEFT }, mode(l, { color: GRAY, width: 20 }), two
  ? VStack({ align: "leading", spacing: 4, ...LEFT }, t(l[0], 13, "semibold", LEFT), t(l[2], 13, "regular", { ...LEFT, color: GRAY }))
  : t(l[0], 13, "semibold", LEFT)));
const others = (i, h, two, title) => List({ id: "langs", spacing: 0 },
  title ? Header({ height: 32 }, t("More languages", 17, "semibold", LEFT)) : null, LANGS.filter((_, k) => k !== i).map(row(h, two)));

widget = {
  layout: 2,
  initialState: { pick: 0 },
  render(ctx) {
    const f = ctx.family, H = ctx.height - 40, i = ctx.state.pick % LANGS.length, l = LANGS[i];
    const root = { containerBackground: { linear: [TOP, BOTTOM], from: "top", to: "bottom" }, tint: BUBBLE, color: INK, design: "rounded", lineGap: 1, padding: 4, spacing: 0, align: "leading", ...FULL };
    const say = t(l[2], 15, "regular", { color: GRAY, height: 20, ...LEFT });
    if (f === "small") return VStack({ ...root, spacing: 4 }, bubble(l, H - 44, 28), start(l, true));
    if (f === "medium") return HStack({ ...root, spacing: 20 },
      VStack({ spacing: 4, width: 136, maxHeight: "infinity" }, bubble(l, H - 44, 28), start(l)), VStack({ spacing: 0, ...FULL }, others(i, 32)));
    if (f === "large") return VStack({ ...root, spacing: 8 }, bubble(l, 84, 34), start(l), others(i, 36, false, true));
    if (f === "extraWide") return HStack({ ...root, spacing: 32 },
      VStack({ align: "leading", spacing: 12, ...FULL }, bubble(l, 160, 48), say, Spacer({ minLength: 0 }), start(l)),
      VStack({ spacing: 0, ...FULL }, others(i, Math.floor((H - 32) / 5), true, true)));
    return VStack({ ...root, spacing: 12 }, bubble(l, 112, 48), say, start(l), others(i, Math.floor((H - 242) / 5), true, true));
  },
  actions: { async next(ctx) { ctx.state.pick = (ctx.state.pick + 1) % LANGS.length; } },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => Icon("translate", { font: 28, label: "Translator" }),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, ...LEFT },
      Text("Translator", { font: 15, weight: "semibold", lineLimit: 1, ...LEFT }), Text(LANGS.length - 1 + " languages", { font: 15, lineLimit: 1, color: "secondary", ...LEFT })),
  },
};
