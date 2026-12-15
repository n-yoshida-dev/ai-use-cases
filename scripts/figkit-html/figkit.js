// defer で読み込む。file:// でも共通の絵と線を使えるよう、外部通信はしない。
(function () {
  "use strict";

  const logos = new URL("../logos/", document.currentScript.src);
  const main = document.querySelector("main");
  const root = document.documentElement;
  const span = (className, text = "") => {
    const el = document.createElement("span");
    el.className = className;
    el.textContent = text;
    return el;
  };

  // 図形の座標は部品の中だけ。色は figkit.css、サービスの絵は scripts/logos/。
  const shapes = {
    tile: `<svg viewBox="0 0 132 132">
      <rect x="1.5" y="1.5" width="129" height="129" rx="21" fill="white" stroke="var(--line)" stroke-width="3"/>
    </svg>`,
    person: `<svg class="person" viewBox="0 0 136 202">
      <circle cx="68" cy="34" r="34"/>
      <path d="M0 202V142a62 62 0 0 1 62-62h12a62 62 0 0 1 62 62v60Z"/>
    </svg>`,
    phone: `<svg class="phone" viewBox="0 0 84 144">
      <rect x="2" y="2" width="80" height="140" rx="14" fill="white" stroke="var(--ink)" stroke-width="4"/>
      <path d="M30 132h24" stroke="var(--ink)" stroke-width="4"/>
      <rect x="11" y="21" width="62" height="36" rx="7" fill="var(--note)" stroke="var(--amber)" stroke-width="3"/>
      <circle cx="24" cy="39" r="6" fill="var(--amber)"/>
      <path d="M38 39h26" stroke="var(--amber)" stroke-width="5"/>
    </svg>`,
    funnel: `<svg class="funnel" viewBox="0 0 124 134">
      <path d="M2 2H122L76 74V132H48V74Z" fill="white" stroke="var(--blue)" stroke-width="4" stroke-linejoin="round"/>
      <path d="M24 18h76M32 32h60M40 46h44" stroke="var(--line)" stroke-width="5"/>
      <rect class="port" x="42" y="0" width="40" height="134" fill="none"/>
    </svg>`,
    clock: `<svg class="clock" viewBox="0 0 52 52">
      <circle cx="26" cy="26" r="24" fill="white" stroke="currentColor" stroke-width="4"/>
      <path d="M26 26V12M26 26h11" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="26" cy="26" r="4" fill="var(--ink)"/>
    </svg>`,
    papers: `<svg class="papers" viewBox="0 0 160 86" fill="white" stroke="var(--gray)" stroke-width="1.6">
      <rect x="15" y="2" width="86" height="55" rx="6"/>
      <path d="M28 16h60M28 29h48M28 42h42" stroke="var(--line)" stroke-width="3"/>
      <rect x="59" y="29" width="86" height="55" rx="6"/>
      <path d="M72 43h60M72 56h47M72 69h56" stroke="var(--line)" stroke-width="3"/>
    </svg>`,
    checklist: `<svg class="checklist" viewBox="0 0 166 48" fill="none" stroke="var(--ink)" stroke-width="2">
      <rect x="2" y="4" width="15" height="15" rx="3"/>
      <rect x="2" y="29" width="15" height="15" rx="3"/>
      <path d="M29 12h130M29 37h105" stroke="var(--line)" stroke-width="4"/>
    </svg>`,
    flag: `<svg class="flag" viewBox="0 0 26 30">
      <path d="M3 2H25L19 10L25 18H3Z" fill="var(--teal)"/>
      <path d="M3 1V29" stroke="var(--ink)" stroke-width="2.5"/>
    </svg>`,
    ranking: `<svg class="ranking" viewBox="0 0 108 64" fill="none">
      <g stroke="var(--gray)" stroke-width="1.5">
        <rect x="1" y="2" width="16" height="14" rx="3"/>
        <rect x="1" y="25" width="16" height="14" rx="3"/>
        <rect x="1" y="48" width="16" height="14" rx="3"/>
      </g>
      <path d="M24 9h21M24 32h21M24 55h21" stroke="var(--line)" stroke-width="3"/>
      <path d="M55 9h49M55 32h33M55 55h17" stroke="var(--teal)" stroke-width="8" stroke-linecap="round"/>
    </svg>`,
    balance: `<svg class="balance" viewBox="0 0 204 64" fill="none">
      <path d="M2 60H202" stroke="var(--line)" stroke-width="2"/>
      <path d="M2 42H18V30H34V18H50V6H58V49H68V37H84V25H100V13H112V52H118V40H134V28H150V16H166V4H178V38H186V26H202"
            stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="var(--teal)">
        <circle cx="58" cy="6" r="4"/><circle cx="112" cy="13" r="4"/><circle cx="178" cy="4" r="4"/>
      </g>
    </svg>`,
    offer: `<svg class="offer" viewBox="0 0 86 78" fill="white" stroke="var(--teal)" stroke-width="2" stroke-linejoin="round">
      <path d="M12 2H74Q84 2 84 12V54Q84 64 74 64H39L23 76V64H12Q2 64 2 54V12Q2 2 12 2Z"/>
      <rect x="14" y="24" width="13" height="13" rx="3"/>
      <rect x="14" y="44" width="13" height="13" rx="3"/>
      <path d="M14 14h57M35 30h36M35 50h26" stroke="var(--line)" stroke-width="3.5"/>
    </svg>`,
    folder: `<svg class="folder" viewBox="0 0 82 66" fill="white" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round">
      <path d="M2 60V6Q2 2 6 2H31L40 12H76Q80 12 80 16V60Z"/>
      <path d="M11 31V16H57L68 27V31" stroke="var(--gray)"/>
      <path d="M2 26H80V59Q80 64 75 64H7Q2 64 2 59Z"/>
    </svg>`,
    book: `<svg class="book" viewBox="0 0 86 68" fill="white" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round">
      <path d="M43 9Q24 -1 2 5V60Q24 55 43 66Q62 55 84 60V5Q62 -1 43 9V66"/>
      <path d="M12 18l21 2M12 28l21 2M12 38l13 1M53 20l21 -2M53 30l21 -2M53 40l15 -1"
            stroke="var(--line)" stroke-width="3"/>
    </svg>`,
    lines: `<svg class="lines" viewBox="0 0 36 22" stroke="var(--line)" stroke-width="3">
      <path d="M0 2h36M0 11h36M0 20h24"/>
    </svg>`,
  };

  function logoImage(name) {
    const img = new Image();
    img.alt = "";
    img.src = new URL(`${name}.png`, logos);
    return img;
  }

  function art({ logo, plugin, icon }) {
    const el = span("art");
    el.setAttribute("aria-hidden", "true");
    if (plugin) {
      const tile = span("plugin");
      tile.append(logoImage(logo), "×", logoImage(plugin));
      el.append(tile);
    } else if (logo) {
      const tile = span("tile");
      tile.innerHTML = shapes.tile;
      tile.append(logoImage(logo));
      el.append(tile);
    } else {
      for (const name of icon.split(" ")) {
        if (!shapes[name]) throw new Error(`未定義の絵: ${name}`);
        el.insertAdjacentHTML("beforeend", shapes[name]);
      }
    }
    return el;
  }

  // cover: 入力の各 .chain を左から読み、最後の札から .agent へ、
  // .agent から .outputs の各札へ流す。直下の .chain だけなら一列で完結。
  // flow: section の間だけを結ぶ。
  function prepare() {
    for (const el of main.querySelectorAll("[data-icon], [data-logo]")) {
      const mark = art(el.dataset);
      // 画面の中にあるロゴや絵は独立した札にしない。
      if (main.classList.contains("cover") && !el.closest(".art")) {
        el.classList.add("node");
        el.replaceChildren(mark, span("name", el.textContent.trim()));
        if (el.dataset.verb) el.append(span("verb", el.dataset.verb));
      } else {
        el.prepend(mark);
      }
    }
    for (const el of main.querySelectorAll("[data-trigger]")) {
      const trigger = span("trigger", el.dataset.trigger);
      trigger.prepend(art({ icon: "clock" }));
      el.append(trigger);
    }

    const chains = [...main.querySelectorAll(".chain")];
    if (chains.length) {
      const depth = Math.max(...chains.map(row => row.children.length));
      main.style.setProperty("--depth", depth);
      for (const row of chains) row.style.setProperty("--length", row.children.length);
    }
    for (const section of main.querySelectorAll(".flow > section:not(:last-child)")) {
      section.after(span("transfer", section.dataset.out));
    }
  }

  // 描画後の実寸で検査する。誤った寸法を渡すと PNG にした時に直せない。
  function checkLayout(frame) {
    const items = main.querySelectorAll(".node > .art, .name, .verb, .trigger, .edge-label, .action, .delivery, .transfer");
    const boxes = [];
    for (const item of items) {
      const box = item.getBoundingClientRect();
      if (!box.width || !box.height || box.left < frame.left || box.top < frame.top ||
          box.right > frame.right || box.bottom > frame.bottom) {
        throw new Error(`図の外にはみ出しています: ${item.textContent || item.className}`);
      }
      if (item.classList.contains("edge-label") && boxes.some(other =>
        box.left < other.right && box.right > other.left && box.top < other.bottom && box.bottom > other.top
      )) {
        throw new Error(`ラベルが重なっています: ${item.textContent}`);
      }
      boxes.push(box);
    }
  }

  function draw() {
    if (!getComputedStyle(main).getPropertyValue("--tile")) throw new Error("figkit.css を読み込めません");
    const frame = main.getBoundingClientRect();
    const arrows = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    arrows.setAttribute("class", "arrows");
    arrows.setAttribute("aria-hidden", "true");
    arrows.innerHTML = `<defs>
      <marker id="head" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M.6 .6 5 3 .6 5.4" stroke-width="1"/>
      </marker>
    </defs>`;
    main.append(arrows);

    function arrow(d) {
      const path = document.createElementNS(arrows.namespaceURI, "path");
      path.setAttribute("d", d);
      path.setAttribute("marker-end", "url(#head)");
      arrows.append(path);
    }

    // 接続は絵の縁。文字は漏斗のように上が広い絵にも被らない幅で折り返す。
    function bounds(node) {
      const art = node.querySelector(".art");
      const box = art.getBoundingClientRect();
      const port = (art.querySelector(".port") || art).getBoundingClientRect();
      return {
        left: port.left - frame.left, right: port.right - frame.left,
        y: port.top + port.height / 2 - frame.top, height: port.height,
        labelLeft: box.left - frame.left, labelRight: box.right - frame.left,
      };
    }

    // 同じ札に出入りする線は上から順に割り当て、曲げる所は中央の札に寄せる。
    function connect(from, to, text, index = 0, count = 1) {
      const a = bounds(from), b = bounds(to);
      const input = to.classList.contains("agent");
      const hub = input ? b : a;
      let y = input ? a.y : b.y;
      const step = hub.height / count;
      const port = hub.y + (index - (count - 1) / 2) * step;
      // 背の高い画面の側面にそのまま接続できるときは、短い折れ曲がりを作らない。
      const other = input ? a : b;
      if ((input ? from : to).querySelector(".screen") && Math.abs(y - port) < other.height * .4) {
        y = port;
      }
      const turn = Math.min((b.left - a.right) * .26, 38);
      const x = input ? b.left - turn : a.right + turn;
      let left = a.labelRight, right = b.labelLeft;
      if (Math.abs(y - port) <= step * .4) {
        arrow(`M${a.right} ${y} H${b.left - 1}`);
      } else if (input) {
        arrow(`M${a.right} ${y} H${x} V${port} H${b.left - 1}`);
        right = x;
      } else {
        arrow(`M${a.right} ${port} H${x} V${y} H${b.left - 1}`);
        left = x;
      }
      if (!text) return;
      if (right - left <= 8) throw new Error(`ラベルの幅が足りません: ${text}`);
      const label = span("edge-label", text);
      label.style.left = `${(left + right) / 2}px`;
      label.style.top = `${y - 4}px`;
      label.style.width = `${right - left - 8}px`;
      main.append(label);
    }

    const agent = main.querySelector(".agent");
    const inputs = main.querySelectorAll(".chain");
    inputs.forEach((row, i) => {
      for (const node of row.children) {
        if (node.nextElementSibling) connect(node, node.nextElementSibling, node.dataset.out);
        else if (agent) connect(node, agent, node.dataset.out, i, inputs.length);
      }
    });
    const outputs = main.querySelectorAll(".outputs > .node");
    outputs.forEach((node, i) => connect(agent, node, node.dataset.in, i, outputs.length));

    for (const link of main.querySelectorAll(".transfer")) {
      const box = link.getBoundingClientRect();
      arrow(`M${frame.width / 2} ${box.top - frame.top} V${box.bottom - frame.top - 2}`);
    }
    checkLayout(frame);
    root.dataset.figureSize = `${Math.ceil(frame.width)},${Math.ceil(frame.height)}`;
  }

  function fail(error) {
    root.dataset.figureError = error.message;
    console.error(error);
  }

  try {
    prepare();
    window.addEventListener("load", async () => {
      try {
        await document.fonts.ready;
        for (const img of document.images) {
          if (!img.naturalWidth) throw new Error(`ロゴを読めません: ${img.src}`);
        }
        draw();
      } catch (error) {
        fail(error);
      }
    });
  } catch (error) {
    fail(error);
  }
})();
