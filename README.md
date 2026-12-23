# Live Translator, a widget for Claude

Pick a language, tap Translate, and Claude starts interpreting between you and the person in front of you.

![The widget in three sizes: small, medium and extra large, with hello in Spanish, Arabic, Japanese and Hindi](images/hero.png)

Claude can put a widget on your phone, but it can't share one. So this is the whole widget as one message. Paste it into your own Claude and you get your own private copy.

## Get it

**You need** an iPhone with iOS 26.4 or later, the newest Claude app, and a Pro, Max or Ultra plan. Widgets and live translation are both in beta ([widgets](https://support.claude.com/en/articles/18999074), [live translation](https://support.claude.com/en/articles/19080023)).

**1. Copy the message.** Tap **Show the message to copy** below, then the copy button in the corner of the box. The same message is in [PASTE.txt](PASTE.txt).

<details>
<summary><b>Show the message to copy</b></summary>

```text
Make me this Home Screen widget for my iPhone. It is called Live Translator.

The code below is finished, so use it as it is. Keep the design, the words and the languages. The large buttons in the small size are on purpose, so leave them. Run your normal widget checks, change only what a check refuses, and tell me what you changed. Then save it as a private widget in my account.

===== widget.js =====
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

===== widget.json =====
{
 "name": "Live Translator",
 "prompt": "A widget that starts live translation: pick a language, tap Translate, and a new Claude chat opens to translate between me and someone who speaks it.",
 "look": {
  "level": 3,
  "style": "Their hello",
  "idea": "One tap starts talking in their language",
  "hero": "Their speech bubble with hello in their language",
  "archetype": "headline",
  "palette": "deep blue, yellow bubble, white button",
  "type": "rounded"
 },
 "hosts": [],
 "location": false,
 "settings": [],
 "connector": null,
 "updates": []
}
```

</details>

**2. Paste it into a new Claude chat and send it.** Do it on your phone, or on a computer signed in to the same account. Pick the newest Opus or Sonnet in the model menu, and don't use an incognito chat. Claude checks the code, saves the widget to your account and tells you if it had to change anything.

**3. Put it on your Home Screen.** Open the Claude app once. Then:

1. Touch and hold the Home Screen, tap **Edit**, then **Add Widget**.
2. Choose **Claude**, swipe to **Widgets** in the size you want, and tap **Add Widget**.
3. Tap **Choose** on the new widget and pick **Live Translator**.

If Claude isn't in the list, check whether the app is set to require Face ID. iOS hides widgets from locked apps.

## Use it

- **Yellow bubble:** tap it to move to the next language.
- **Translate:** opens a new Claude chat with the request written for you. Send it if it hasn't sent itself, check the two languages on the card, and tap **Start**.
- **Other languages:** in the bigger sizes, tap one to go straight to its chat. The small arrows show more.
- **Any language:** Claude asks which one they speak.

Then put the phone between you and take turns talking. Leaving the app or locking the phone ends it.

A microphone means you both talk. A keyboard means you type, because Claude's voice can't speak that language yet.

## Make it yours

Add a line at the end of the message before you send it, or ask in the same chat later. For example:

- `Put Italian and Polish first and take out Russian.`
- `I speak Spanish. Swap Spanish for English in the list.`
- `Make the bubble light green.`

Claude's voice speaks [these languages](https://support.claude.com/en/articles/11101966-use-voice-mode), and all but English are in beta. For any other, ask Claude to make that language typed.

Live translation starts from the language you've set for voice in the Claude app. If yours is wrong on the card, tap it to change it.

If you'd rather edit the code, the languages, your own language and the colors are at the top of [widget.js](widget.js).

## Every size

| Small | Medium |
| --- | --- |
| <img src="images/small.png" width="195" alt="Small: hello in Spanish and a Translate button"> | <img src="images/medium.png" width="410" alt="Medium: hello in Japanese, a Translate button and three more languages"> |

| Large | Extra large (iPad, or iPhone with iOS 27) |
| --- | --- |
| <img src="images/large.png" width="300" alt="Large: hello in Vietnamese, a Translate button with a keyboard, and four more languages"> | <img src="images/extra-large.png" width="300" alt="Extra large: hello in Hindi, a Translate button and five more languages"> |

**iPad, wide**

<img src="images/ipad.png" width="640" alt="iPad: hello in Arabic on the left and five more languages on the right">

**Lock Screen**

<img src="images/lock-screen.png" width="380" alt="Lock Screen: a round translate icon, and a wide one that says Translator, 11 languages">

To add this one, touch and hold the Lock Screen, tap **Customize**, tap the area by the clock, and choose **Claude**, then **Widgets**. Tap it to pick Live Translator.

These pictures were drawn from the widget's code. They aren't photos of a phone, so the letters will look a little different on yours.

## Good to know

- **It's AI, so it can get things wrong.** Don't use it for medical, legal or emergency talks, or to agree on a contract. Get a human interpreter for those.
- **Tell the other person.** Say that an AI is translating and that the talk is saved as text in your Claude chats.
- **What goes online:** the widget itself loads nothing, and it doesn't use your location or contacts. When you start a chat, what you both say or type goes to Claude. Anthropic says it deletes the audio once it's turned into text, and the text stays in your chat history.
- **Usage:** making the widget and every translation count toward your plan's limits.
- **The hellos were written by AI.** No native speaker has checked them. If one is wrong, tell me on this repo's Issues tab.
- **iPad:** the widget works there, but live translation is only on phones.
- **Android:** this code is for iPhone and iPad only. Claude makes Android widgets too, but I haven't made or tested one of these.

## What was tested

Fresh Claude sessions got only the message, once as it is and once with different languages. Each one built the widget and passed the checks that Claude runs before it saves one. Those checks left one design note, that the buttons take up a lot of the small size. I kept them big on purpose.

Not tested: adding it from this message on a real iPhone.

## License

[MIT](LICENSE). Use it, change it, share it. This is my own project and isn't made or endorsed by Anthropic.
