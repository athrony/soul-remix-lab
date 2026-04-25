const humorOptions = [
  "社畜化",
  "低配史诗",
  "直播带货",
  "过度认真",
  "塑料高级感",
  "东北话旁白",
  "土味科幻",
  "伪纪录片",
  "广场舞史诗",
  "迷惑鸡汤",
  "县城名流",
  "短剧上头",
  "甲方乙方",
  "尴尬相亲",
  "过气偶像",
  "老干部热血",
  "摆烂英雄",
  "假装高端",
  "互联网黑话",
  "情绪过劳",
  "热搜事故",
  "神棍主持",
];

const worldOptions = [
  "古装职场",
  "便利店宇宙",
  "廉价谍战",
  "县城科幻",
  "宫廷内卷",
  "美食纪录片",
  "直播事故宇宙",
  "写字楼修仙",
  "广场神话",
  "社区英雄联盟",
  "塑料时装周",
  "夜市悬疑片",
  "城中村魔法部",
  "婚宴权谋局",
  "废土团建",
  "KTV王朝",
  "菜市场赛博城",
  "家族群谍战",
];

const humorFlavorMap = {
  社畜化: "every emotional beat is reframed like an office workflow emergency",
  低配史诗: "grand ambition collides with underfunded props and heroic cheapness",
  直播带货: "the whole scene behaves like a dramatic sales broadcast with accidental sincerity",
  过度认真: "everyone treats something tiny with absurd cinematic dignity",
  塑料高级感: "luxury vibes, but the materials obviously came from a neighborhood discount store",
  东北话旁白: "the narration sounds warm, blunt, and hilariously grounded",
  土味科幻: "grassroots sci-fi logic, homemade futurism, and glorious low-budget invention",
  伪纪录片: "mockumentary awkwardness, reactive stares to camera, and painfully honest realism",
  广场舞史诗: "public-square energy turned into a world-changing collective movement",
  迷惑鸡汤: "motivational nonsense delivered with suspicious confidence and emotional lighting",
  县城名流: "small-town prestige, overdressed ambition, and dramatic social status management",
  短剧上头: "hyper-condensed melodrama with irresistible cliffhanger intensity",
  甲方乙方: "every line sounds like a painful revision round between stakeholders",
  尴尬相亲: "forced politeness, overinterpreted signals, and social tension on full display",
  过气偶像: "former superstar behavior surviving inside everyday, slightly tragic reality",
  老干部热血: "official seriousness mixed with unexpectedly intense heroic commitment",
  摆烂英雄: "a reluctant legend trying to save the day with zero personal enthusiasm",
  假装高端: "premium posturing that falls apart under one second of close inspection",
  互联网黑话: "startup buzzwords and platform jargon invade every emotional exchange",
  情绪过劳: "everyone acts like they are one notification away from collapse",
  热搜事故: "the whole scene feels like it is seconds away from becoming a chaotic trending topic",
  神棍主持: "a suspiciously confident host narrates everything like a bizarre live show",
};

const worldFlavorMap = {
  古装职场: "set inside an imperial office where performance reviews matter more than war",
  便利店宇宙: "everything happens around fluorescent refrigerators, instant noodles, and midnight snacks",
  廉价谍战: "a spy thriller energy powered by suspiciously cheap sunglasses and taped-on gadgets",
  县城科幻: "retro future aesthetics built from community square lights and practical improvisation",
  宫廷内卷: "royal etiquette meets relentless competition for tiny advantages",
  美食纪录片: "shot as if every reaction deserves a slow-motion tasting note",
  直播事故宇宙: "a reality where every life event feels one technical malfunction away from viral chaos",
  写字楼修仙: "corporate office towers turned into cultivation sects with KPI-based power rankings",
  广场神话: "public squares treated like sacred epic arenas for everyday legends",
  社区英雄联盟: "residential neighborhood politics framed like a team-up blockbuster",
  塑料时装周: "high-fashion worldbuilding built from obvious synthetic materials and relentless confidence",
  夜市悬疑片: "mystery-thriller tension unfolding between food stalls, neon signs, and suspicious glances",
  城中村魔法部: "an improvised magical bureaucracy hidden in dense urban alleyways",
  婚宴权谋局: "family strategy and status games unfolding under banquet lighting",
  废土团建: "post-apocalyptic survival rituals somehow run like a mandatory company outing",
  KTV王朝: "karaoke-room politics scaled up into dynastic power struggles",
  菜市场赛博城: "cyberpunk future aesthetics built from wet market energy and bargaining tactics",
  家族群谍战: "intelligence-level suspicion and coded messaging inside a chaotic family chat ecosystem",
};

const cameraStyles = [
  "deadpan cinematic framing, 35mm film grain, symmetrical composition",
  "dramatic close-ups, rainy backlight, fake prestige festival energy",
  "overcommitted widescreen hero shots, practical lighting, awkwardly epic",
  "mock-serious documentary camera, texture-rich details, deliberate zooms",
  "retro commercial polish, crunchy highlights, exaggerated product beauty shots",
];

const mundaneDetails = [
  "someone still clutches a receipt like it contains the fate of the empire",
  "a cheap plastic stool quietly becomes the emotional center of the frame",
  "background extras look like they came straight from a neighborhood group chat",
  "there is one completely unnecessary thermos that the camera respects deeply",
  "the key prop seems to cost less than the actor's lunch",
  "every serious pause is interrupted by something embarrassingly practical",
];

const twistOpeners = [
  "what if the emotional climax was derailed by everyday logistics",
  "what if the hero had the confidence of a legend but the resources of a corner shop",
  "what if the scene secretly wanted to become a meme without losing cinematic form",
  "what if the universe treated this tiny inconvenience like a national event",
  "what if every character believed they were in the greatest masterpiece ever made",
];

const hookClosers = [
  "像命运，结果更像月底报销。",
  "史诗感拉满，但预算像刚从抽屉里抠出来。",
  "人人都很投入，只有道具不太配合。",
  "看起来要改变世界，其实先得找个插线板。",
  "情绪很重，塑料感也很重。",
  "前一秒封神，下一秒像便利店监控截图。",
];

const titlePrefixes = ["爆改版", "离谱重制", "荒诞导演剪辑", "预算危机特别篇", "一本正经胡来版"];
const intensityLabels = ["微醺反差", "轻度发癫", "刚好离谱", "很会整活", "彻底放飞"];
const storageKey = "soul-lab-ai-settings";
const customHumorStorageKey = "soul-lab-custom-humors";
const customWorldStorageKey = "soul-lab-custom-worlds";

const defaultSystemPrompt =
  "你是一个擅长把普通素材爆改成搞笑视觉创意的导演型提示词工程师。" +
  "你要保留原素材可识别的核心，再加入高反差、一本正经的镜头语言、生活化的崩点和能直接拿去出图的视觉描述。" +
  "输出必须是 JSON，格式为 {\"variants\":[{\"title\":\"\",\"hook\":\"\",\"prompt\":\"\",\"flavor\":\"\"}]}。" +
  "不要输出 markdown，不要解释，不要加代码块。";

const state = {
  mode: "scene",
  humor: humorOptions[0],
  world: worldOptions[0],
  imageName: "",
  imageDataUrl: "",
  ai: loadAiSettings(),
  customHumors: loadCustomHumors(),
  customWorlds: loadCustomWorlds(),
};

const modeButtons = [...document.querySelectorAll(".mode")];
const panels = [...document.querySelectorAll(".input-stack")];
const humorRow = document.querySelector("#humorRow");
const worldRow = document.querySelector("#worldRow");
const humorSelected = document.querySelector("#humorSelected");
const worldSelected = document.querySelector("#worldSelected");
const humorLibrary = document.querySelector("#humorLibrary");
const worldLibrary = document.querySelector("#worldLibrary");
const toggleHumorLibraryButton = document.querySelector("#toggleHumorLibrary");
const toggleWorldLibraryButton = document.querySelector("#toggleWorldLibrary");
const customHumorInput = document.querySelector("#customHumorInput");
const addCustomHumorButton = document.querySelector("#addCustomHumorButton");
const customHumorRow = document.querySelector("#customHumorRow");
const clearCustomHumorButton = document.querySelector("#clearCustomHumorButton");
const customWorldInput = document.querySelector("#customWorldInput");
const addCustomWorldButton = document.querySelector("#addCustomWorldButton");
const customWorldRow = document.querySelector("#customWorldRow");
const clearCustomWorldButton = document.querySelector("#clearCustomWorldButton");
const chaosRange = document.querySelector("#chaosRange");
const chaosLabel = document.querySelector("#chaosLabel");
const formulaLine = document.querySelector("#formulaLine");
const sceneInput = document.querySelector("#sceneInput");
const imageInput = document.querySelector("#imageInput");
const imageDescription = document.querySelector("#imageDescription");
const previewCard = document.querySelector("#previewCard");
const previewImage = document.querySelector("#previewImage");
const demoButton = document.querySelector("#demoButton");
const generateButton = document.querySelector("#generateButton");
const copyAllButton = document.querySelector("#copyAllButton");
const resultGrid = document.querySelector("#resultGrid");
const cardTemplate = document.querySelector("#cardTemplate");
const variantCountSelect = document.querySelector("#variantCount");
const enginePill = document.querySelector("#enginePill");
const engineStatus = document.querySelector("#engineStatus");
const settingsButton = document.querySelector("#settingsButton");
const settingsDrawer = document.querySelector("#settingsDrawer");
const settingsBackdrop = document.querySelector("#settingsBackdrop");
const closeSettingsButton = document.querySelector("#closeSettingsButton");
const saveSettingsButton = document.querySelector("#saveSettingsButton");
const testConnectionButton = document.querySelector("#testConnectionButton");
const settingsFeedback = document.querySelector("#settingsFeedback");
const aiEnabledInput = document.querySelector("#aiEnabled");
const aiEndpointInput = document.querySelector("#aiEndpoint");
const aiModelInput = document.querySelector("#aiModel");
const aiApiKeyInput = document.querySelector("#aiApiKey");
const aiSystemPromptInput = document.querySelector("#aiSystemPrompt");

function loadAiSettings() {
  const fallback = {
    enabled: false,
    endpoint: "https://api.openai.com/v1/chat/completions",
    model: "",
    apiKey: "",
    systemPrompt: defaultSystemPrompt,
  };

  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      enabled: Boolean(parsed.enabled),
    };
  } catch (error) {
    console.warn("load ai settings failed", error);
    return fallback;
  }
}

function loadCustomHumors() {
  try {
    const raw = window.localStorage.getItem(customHumorStorageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string" && item.trim()) : [];
  } catch (error) {
    console.warn("load custom humors failed", error);
    return [];
  }
}

function loadCustomWorlds() {
  try {
    const raw = window.localStorage.getItem(customWorldStorageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string" && item.trim()) : [];
  } catch (error) {
    console.warn("load custom worlds failed", error);
    return [];
  }
}

function persistCustomHumors() {
  try {
    window.localStorage.setItem(customHumorStorageKey, JSON.stringify(state.customHumors));
  } catch (error) {
    console.warn("persist custom humors failed", error);
  }
}

function persistCustomWorlds() {
  try {
    window.localStorage.setItem(customWorldStorageKey, JSON.stringify(state.customWorlds));
  } catch (error) {
    console.warn("persist custom worlds failed", error);
  }
}

function persistAiSettings() {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state.ai));
  } catch (error) {
    console.warn("persist ai settings failed", error);
  }
}

function applySettingsToForm() {
  aiEnabledInput.checked = state.ai.enabled;
  aiEndpointInput.value = state.ai.endpoint;
  aiModelInput.value = state.ai.model;
  aiApiKeyInput.value = state.ai.apiKey;
  aiSystemPromptInput.value = state.ai.systemPrompt;
}

function readSettingsFromForm() {
  return {
    enabled: aiEnabledInput.checked,
    endpoint: aiEndpointInput.value.trim(),
    model: aiModelInput.value.trim(),
    apiKey: aiApiKeyInput.value.trim(),
    systemPrompt: aiSystemPromptInput.value.trim() || defaultSystemPrompt,
  };
}

function isAiConfigured() {
  return Boolean(state.ai.endpoint && state.ai.model);
}

function setSettingsFeedback(message, tone = "") {
  settingsFeedback.textContent = message;
  settingsFeedback.classList.remove("error", "success");
  if (tone) {
    settingsFeedback.classList.add(tone);
  }
}

function updateEngineBanner(message, tone = "") {
  engineStatus.textContent = message;
  engineStatus.classList.remove("error", "success");
  if (tone) {
    engineStatus.classList.add(tone);
  }
}

function renderAiState() {
  if (state.ai.enabled && isAiConfigured()) {
    enginePill.textContent = `AI 就绪 · ${state.ai.model}`;
    updateEngineBanner("AI 已接入。点击“一键爆改”会优先调用真实模型，失败时再切回本地创意引擎。", "success");
    setSettingsFeedback("AI 已启用，配置完整，可以直接测试连接或开始生成。", "success");
    return;
  }

  if (state.ai.enabled && !isAiConfigured()) {
    enginePill.textContent = "AI 待配置";
    updateEngineBanner("你已经打开了 AI 开关，但模型名或接口地址还没填完整，所以当前仍会回退到本地创意引擎。", "error");
    setSettingsFeedback("AI 开关已打开，但还缺少接口地址或模型名。", "error");
    return;
  }

  enginePill.textContent = "本地创意引擎";
  updateEngineBanner("当前使用本地创意引擎。打开 AI 设置后，可以接入你自己的 OpenAI 兼容模型接口。");
  setSettingsFeedback("还没接入，当前仍是本地创意引擎。");
}

function makeChips(target, options, type) {
  target.innerHTML = "";

  options.forEach((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    if (type === "humor" || type === "customHumor" || type === "world" || type === "customWorld") {
      button.classList.add("dense-chip");
    }
    if ((type === "humor" || type === "customHumor") && label === state.humor) {
      button.classList.add("active");
    }
    if ((type === "world" || type === "customWorld") && label === state.world) {
      button.classList.add("active");
    }
    button.textContent = label;
    button.dataset.type = type === "customHumor" ? "humor" : type === "customWorld" ? "world" : type;
    button.dataset.value = label;
    target.appendChild(button);
  });
}

function renderHumorPicker() {
  humorSelected.textContent = state.humor;
  makeChips(humorRow, humorOptions, "humor");
  makeChips(customHumorRow, state.customHumors, "customHumor");
  clearCustomHumorButton.hidden = state.customHumors.length === 0;
}

function renderWorldPicker() {
  worldSelected.textContent = state.world;
  makeChips(worldRow, worldOptions, "world");
  makeChips(customWorldRow, state.customWorlds, "customWorld");
  clearCustomWorldButton.hidden = state.customWorlds.length === 0;
}

function switchMode(mode) {
  state.mode = mode;
  modeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === mode);
  });

  updateFormula();
}

function updateFormula() {
  const intensity = Number(chaosRange.value);
  const intensityText = intensityLabels[intensity - 1];
  const sourceText = state.mode === "scene" ? "桥段" : "图片";
  formulaLine.textContent =
    `${sourceText}原料 + ${state.humor} + ${state.world} + ${intensityText} + 一本正经的镜头语言`;
  chaosLabel.textContent = intensityText;
}

function activateChip(event) {
  const button = event.target.closest(".chip");
  if (!button) return;

  const { type, value } = button.dataset;
  const row = button.parentElement;
  [...row.children].forEach((chip) => chip.classList.remove("active"));
  button.classList.add("active");
  state[type] = value;
  updateFormula();

  if (type === "humor") {
    renderHumorPicker();
    closeHumorLibrary();
  }

  if (type === "world") {
    renderWorldPicker();
    closeWorldLibrary();
  }
}

function sampleInput() {
  if (state.mode === "scene") {
    sceneInput.value =
      "老电影里，失意男主在夜雨中追火车，嘴角发抖，世界像是彻底失去她。";
    return;
  }

  imageDescription.value =
    "一个人站在小卖部门口，手里拎着塑料袋，表情像马上要拯救世界。";
}

function getBaseMaterial() {
  const rawScene = sceneInput.value.trim();
  const rawImage = imageDescription.value.trim();

  if (state.mode === "scene") {
    return rawScene || "一个过于严肃的人，在一个其实没那么严重的场景里硬撑史诗感";
  }

  if (rawImage) {
    return rawImage;
  }

  if (state.imageName) {
    return `一张名为 ${state.imageName} 的普通生活照片`;
  }

  return "一张平平无奇的生活图，里面的人和物都还没意识到自己马上会变好笑";
}

function pick(list, seedOffset) {
  const seedSource = `${getBaseMaterial()}-${state.humor}-${state.world}-${chaosRange.value}-${seedOffset}`;
  let hash = 0;
  for (let i = 0; i < seedSource.length; i += 1) {
    hash = (hash << 5) - hash + seedSource.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % list.length;
  return list[index];
}

function describeCustomHumor(label) {
  return `${label} energy, heightened comedic contrast, and a strangely committed performance style`;
}

function describeCustomWorld(label) {
  return `set inside a world inspired by ${label}, where the environment itself amplifies the joke`;
}

function buildLocalVariant(index) {
  const base = getBaseMaterial();
  const chaos = Number(chaosRange.value);
  const humorFlavor = humorFlavorMap[state.humor] || describeCustomHumor(state.humor);
  const worldFlavor = worldFlavorMap[state.world] || describeCustomWorld(state.world);
  const camera = pick(cameraStyles, index);
  const detail = pick(mundaneDetails, index + 4);
  const opener = pick(twistOpeners, index + 7);
  const closer = pick(hookClosers, index + 10);
  const prefix = pick(titlePrefixes, index + 13);
  const imageLead = state.mode === "scene" ? "reimagined classic movie scene" : "ordinary snapshot turned absurdly cinematic";
  const intensityBoost =
    chaos <= 2
      ? "keep the humor tight and elegant"
      : chaos === 3
        ? "balance sincerity with visible ridiculousness"
        : "push the absurdity while preserving a strangely convincing emotional core";

  const title = `${prefix}·${state.humor}${index + 1}号`;
  const hook = `${opener}。把“${base.slice(0, 18)}${base.length > 18 ? "..." : ""}”拍得像天大的事，${closer}`;
  const prompt =
    `${imageLead}, inspired by "${base}", ${humorFlavor}, ${worldFlavor}, ${camera}, ` +
    `${detail}, expressive faces, layered background action, comedic contrast, tactile textures, visual punchline, ` +
    `${intensityBoost}, highly specific, funny but cinematic, no text overlay`;
  const flavor =
    "短文案：如果这幕还不够戏剧化，那就再给他一个完全没必要但很认真对待的任务。 " +
    "适合往下继续加：夸张表情、廉价道具、神级旁白、生活化崩点。";

  return { title, hook, prompt, flavor };
}

function buildLocalVariants(count) {
  return Array.from({ length: count }, (_, index) => buildLocalVariant(index));
}

function renderResults(variants) {
  resultGrid.innerHTML = "";

  variants.forEach((variant, index) => {
    const fragment = cardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".result-card");
    const tag = fragment.querySelector(".card-tag");
    const title = fragment.querySelector(".card-title");
    const hook = fragment.querySelector(".card-hook");
    const prompt = fragment.querySelector(".card-prompt");
    const flavor = fragment.querySelector(".card-flavor");
    const copyButton = fragment.querySelector(".copy-card");

    tag.textContent = `${state.mode === "scene" ? "Scene" : "Image"} remix ${index + 1}`;
    title.textContent = variant.title;
    hook.textContent = variant.hook;
    prompt.textContent = variant.prompt;
    flavor.textContent = variant.flavor;
    copyButton.dataset.copy = [variant.title, variant.hook, variant.prompt, variant.flavor].join("\n\n");

    resultGrid.appendChild(card);
  });
}

async function copyText(content, button) {
  try {
    await navigator.clipboard.writeText(content);
    const original = button.textContent;
    button.textContent = "已复制";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1100);
  } catch (error) {
    console.error("copy failed", error);
  }
}

function openSettings() {
  document.body.classList.add("settings-open");
  settingsDrawer.setAttribute("aria-hidden", "false");
}

function closeSettings() {
  document.body.classList.remove("settings-open");
  settingsDrawer.setAttribute("aria-hidden", "true");
}

function setLibraryState(library, button, isOpen) {
  library.classList.toggle("is-open", isOpen);
  button.textContent = isOpen ? "收起" : "更多 / DIY";
  button.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

function openHumorLibrary() {
  setLibraryState(humorLibrary, toggleHumorLibraryButton, true);
}

function closeHumorLibrary() {
  setLibraryState(humorLibrary, toggleHumorLibraryButton, false);
}

function toggleHumorLibrary() {
  setLibraryState(humorLibrary, toggleHumorLibraryButton, !humorLibrary.classList.contains("is-open"));
}

function openWorldLibrary() {
  setLibraryState(worldLibrary, toggleWorldLibraryButton, true);
}

function closeWorldLibrary() {
  setLibraryState(worldLibrary, toggleWorldLibraryButton, false);
}

function toggleWorldLibrary() {
  setLibraryState(worldLibrary, toggleWorldLibraryButton, !worldLibrary.classList.contains("is-open"));
}

function sanitizeFence(text) {
  const cleaned = text.trim().replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  return cleaned;
}

function extractJsonPayload(text) {
  const cleaned = sanitizeFence(text);

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    const match = cleaned.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (!match) {
      throw new Error("模型返回的内容里没有可解析的 JSON");
    }
    return JSON.parse(match[0]);
  }
}

function extractTextFromResponse(payload) {
  const directChoice = payload?.choices?.[0]?.message?.content;
  if (typeof directChoice === "string") return directChoice;
  if (Array.isArray(directChoice)) {
    return directChoice
      .map((part) => part?.text || part?.content || "")
      .join("")
      .trim();
  }

  if (typeof payload?.output_text === "string") return payload.output_text;
  if (Array.isArray(payload?.output)) {
    return payload.output
      .flatMap((item) => item?.content || [])
      .map((part) => part?.text || "")
      .join("")
      .trim();
  }

  return "";
}

function normalizeVariants(parsed, count) {
  const rawVariants = Array.isArray(parsed) ? parsed : parsed?.variants;
  if (!Array.isArray(rawVariants) || rawVariants.length === 0) {
    throw new Error("模型没有返回 variants 数组");
  }

  const normalized = rawVariants.slice(0, count).map((item, index) => ({
    title: String(item?.title || `AI 爆改 ${index + 1}`),
    hook: String(item?.hook || "这版由 AI 临场发挥，走的是一本正经但逐渐失控的路线。"),
    prompt: String(item?.prompt || item?.imagePrompt || "funny cinematic reinterpretation, highly specific, no text overlay"),
    flavor: String(item?.flavor || "适合继续补上夸张表情、廉价道具和一本正经的旁白。"),
  }));

  while (normalized.length < count) {
    normalized.push(buildLocalVariant(normalized.length));
  }

  return normalized;
}

function buildAiMessages(count) {
  const base = getBaseMaterial();
  const intensityText = intensityLabels[Number(chaosRange.value) - 1];
  const userBrief = [
    `模式：${state.mode === "scene" ? "桥段爆改" : "图片爆改"}`,
    `原始素材：${base}`,
    `搞笑方向：${state.humor}`,
    `世界观扭曲：${state.world}`,
    `离谱度：${intensityText}`,
    `输出数量：${count}`,
    "请产出适合图像生成的搞笑视觉改写，每条都要保留原素材核心，但要更有梗、更有镜头感。",
  ].join("\n");

  const content = [{ type: "text", text: userBrief }];

  if (state.mode === "image" && state.imageDataUrl) {
    content.push({
      type: "image_url",
      image_url: {
        url: state.imageDataUrl,
      },
    });
  }

  return [
    {
      role: "system",
      content: state.ai.systemPrompt,
    },
    {
      role: "user",
      content,
    },
  ];
}

function buildRequestHeaders() {
  const headers = {
    "Content-Type": "application/json",
  };

  if (state.ai.apiKey) {
    headers.Authorization = `Bearer ${state.ai.apiKey}`;
  }

  return headers;
}

async function callAiApi(messages, maxTokens = 1200) {
  let response;

  try {
    response = await fetch(state.ai.endpoint, {
      method: "POST",
      headers: buildRequestHeaders(),
      body: JSON.stringify({
        model: state.ai.model,
        messages,
        temperature: 1.05,
        max_tokens: maxTokens,
      }),
    });
  } catch (error) {
    throw new Error("请求没有发出去，可能是网络问题、CORS 限制，或者接口地址不可用。");
  }

  if (!response.ok) {
    const errorText = await response.text();
    const shortText = errorText.slice(0, 200);
    throw new Error(`接口返回 ${response.status}：${shortText || "空响应"}`);
  }

  return response.json();
}

async function generateWithAi(count) {
  if (!isAiConfigured()) {
    throw new Error("AI 已启用，但接口地址或模型名还没填。");
  }

  const payload = await callAiApi(buildAiMessages(count), 1400);
  const text = extractTextFromResponse(payload);

  if (!text) {
    throw new Error("接口调用成功了，但模型没有返回可读文本。");
  }

  return normalizeVariants(extractJsonPayload(text), count);
}

async function testConnection() {
  const draftSettings = readSettingsFromForm();
  if (!draftSettings.endpoint || !draftSettings.model) {
    setSettingsFeedback("测试前至少要填好接口地址和模型名。", "error");
    return;
  }

  const originalSettings = { ...state.ai };
  state.ai = draftSettings;

  testConnectionButton.disabled = true;
  testConnectionButton.textContent = "测试中...";

  try {
    const payload = await callAiApi(
      [
        {
          role: "system",
          content: "Reply with the single word pong.",
        },
        {
          role: "user",
          content: "pong",
        },
      ],
      30,
    );

    const text = extractTextFromResponse(payload);
    setSettingsFeedback(`连接成功。模型有响应：${text || "已返回内容"}`, "success");
  } catch (error) {
    setSettingsFeedback(`连接失败：${error.message}`, "error");
  } finally {
    state.ai = originalSettings;
    testConnectionButton.disabled = false;
    testConnectionButton.textContent = "测试连接";
  }
}

function saveSettings() {
  state.ai = readSettingsFromForm();
  persistAiSettings();
  renderAiState();
  setSettingsFeedback("设置已保存。现在可以直接点“一键爆改”，或者先测试连接。", "success");
}

function addCustomHumor() {
  const value = customHumorInput.value.trim().replace(/\s+/g, " ");
  if (!value) return;

  state.customHumors = [value, ...state.customHumors.filter((item) => item !== value)].slice(0, 10);
  state.humor = value;
  persistCustomHumors();
  renderHumorPicker();
  updateFormula();
  customHumorInput.value = "";
  closeHumorLibrary();
}

function addCustomWorld() {
  const value = customWorldInput.value.trim().replace(/\s+/g, " ");
  if (!value) return;

  state.customWorlds = [value, ...state.customWorlds.filter((item) => item !== value)].slice(0, 10);
  state.world = value;
  persistCustomWorlds();
  renderWorldPicker();
  updateFormula();
  customWorldInput.value = "";
  closeWorldLibrary();
}

function clearCustomHumors() {
  state.customHumors = [];
  persistCustomHumors();
  if (!humorOptions.includes(state.humor)) {
    state.humor = humorOptions[0];
  }
  renderHumorPicker();
  updateFormula();
}

function clearCustomWorlds() {
  state.customWorlds = [];
  persistCustomWorlds();
  if (!worldOptions.includes(state.world)) {
    state.world = worldOptions[0];
  }
  renderWorldPicker();
  updateFormula();
}

function setGenerating(isLoading) {
  generateButton.disabled = isLoading;
  generateButton.textContent = isLoading ? "爆改中..." : "一键爆改";
}

async function generateResults() {
  const count = Number(variantCountSelect.value);
  setGenerating(true);

  try {
    if (state.ai.enabled) {
      const variants = await generateWithAi(count);
      renderResults(variants);
      updateEngineBanner(`本次结果由 AI 实时生成，使用模型 ${state.ai.model}。`, "success");
      return;
    }

    renderResults(buildLocalVariants(count));
    updateEngineBanner("当前使用本地创意引擎完成爆改。你也可以打开 AI 设置，切到真实模型。");
  } catch (error) {
    renderResults(buildLocalVariants(count));
    updateEngineBanner(`AI 调用失败，已自动切回本地创意引擎：${error.message}`, "error");
  } finally {
    setGenerating(false);
  }
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => switchMode(button.dataset.mode));
});

humorRow.addEventListener("click", activateChip);
worldRow.addEventListener("click", activateChip);
customHumorRow.addEventListener("click", activateChip);
chaosRange.addEventListener("input", updateFormula);

demoButton.addEventListener("click", sampleInput);
generateButton.addEventListener("click", generateResults);

copyAllButton.addEventListener("click", async () => {
  const cards = [...document.querySelectorAll(".result-card")];
  if (!cards.length) return;

  const combined = cards
    .map((card) => {
      const lines = [
        card.querySelector(".card-title").textContent,
        card.querySelector(".card-hook").textContent,
        card.querySelector(".card-prompt").textContent,
        card.querySelector(".card-flavor").textContent,
      ];
      return lines.join("\n");
    })
    .join("\n\n----------------\n\n");

  await copyText(combined, copyAllButton);
});

resultGrid.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy-card");
  if (!button) return;
  await copyText(button.dataset.copy, button);
});

imageInput.addEventListener("change", () => {
  const [file] = imageInput.files || [];
  if (!file) return;

  state.imageName = file.name.replace(/\.[^.]+$/, "");
  const reader = new FileReader();
  reader.onload = () => {
    state.imageDataUrl = String(reader.result);
    previewImage.src = state.imageDataUrl;
    previewCard.classList.add("has-image");
  };
  reader.readAsDataURL(file);
});

settingsButton.addEventListener("click", openSettings);
closeSettingsButton.addEventListener("click", closeSettings);
settingsBackdrop.addEventListener("click", closeSettings);
saveSettingsButton.addEventListener("click", saveSettings);
testConnectionButton.addEventListener("click", testConnection);
toggleHumorLibraryButton.addEventListener("click", toggleHumorLibrary);
toggleWorldLibraryButton.addEventListener("click", toggleWorldLibrary);
addCustomHumorButton.addEventListener("click", addCustomHumor);
addCustomWorldButton.addEventListener("click", addCustomWorld);
clearCustomHumorButton.addEventListener("click", clearCustomHumors);
clearCustomWorldButton.addEventListener("click", clearCustomWorlds);
customHumorInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addCustomHumor();
  }
});
customWorldInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addCustomWorld();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSettings();
  }
});

makeChips(humorRow, humorOptions, "humor");
makeChips(worldRow, worldOptions, "world");
renderHumorPicker();
renderWorldPicker();
applySettingsToForm();
updateFormula();
renderAiState();
