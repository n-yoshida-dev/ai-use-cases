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
    lock: `<svg class="lock" viewBox="0 0 40 46">
      <path d="M10 20V13a10 10 0 0 1 20 0v7" fill="none" stroke="var(--blue)" stroke-width="4"/>
      <rect x="3" y="19" width="34" height="25" rx="6" fill="white" stroke="var(--blue)" stroke-width="4"/>
      <circle cx="20" cy="31" r="4" fill="var(--blue)"/>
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
  // .agent から .outputs の各札へ流す。直下の .chain はほかの段とつながない。
  // flow: section の間だけを結ぶ。
  function prepare() {
    for (const el of main.querySelectorAll("[data-icon], [data-logo]")) {
      const mark = art(el.dataset);
      // 非公開の置き場は鍵の印を添える。
      if ("private" in el.dataset) mark.querySelector(".tile").insertAdjacentHTML("beforeend", shapes.lock);
      // 画面の中にあるロゴや絵は独立した札にしない。
      if (main.matches(".cover, .map") && !el.closest(".art")) {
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

    const chains = [...main.querySelectorAll(".inputs > .chain")];
    if (chains.length) {
      const depth = Math.max(...chains.map(row => row.children.length));
      main.style.setProperty("--depth", depth);
      for (const row of chains) row.style.setProperty("--length", row.children.length);
    }
    for (const section of main.querySelectorAll(".flow > section:not(:last-child)")) {
      section.after(span("transfer", section.dataset.out));
    }
    for (const el of main.querySelectorAll(".flow .case[data-tone]")) el.classList.add(`tone-${el.dataset.tone}`);
  }

  // 描画後の実寸で検査する。誤った寸法を渡すと PNG にした時に直せない。
  function checkLayout(frame) {
    const items = main.querySelectorAll(".node > .art, .name, .verb, .trigger, .edge-label, .action, .delivery, .transfer, .case, .side");
    const boxes = [];
    for (const item of items) {
      const box = item.getBoundingClientRect();
      if (!box.width || !box.height || box.left < frame.left || box.top < frame.top ||
          box.right > frame.right || box.bottom > frame.bottom) {
        throw new Error(`図の外にはみ出しています: ${item.textContent.trim() || item.parentElement.textContent.trim() || item.className}`);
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

    function connectRow(row) {
      for (const node of row.children) {
        if (node.nextElementSibling) connect(node, node.nextElementSibling, node.dataset.out);
      }
    }

    main.querySelectorAll(":scope > .chain").forEach(connectRow);
    const agent = main.querySelector(".agent");
    const inputs = main.querySelectorAll(".inputs > .chain");
    inputs.forEach((row, i) => {
      connectRow(row);
      connect(row.lastElementChild, agent, row.lastElementChild.dataset.out, i, inputs.length);
    });
    const outputs = main.querySelectorAll(".outputs > .node, .outputs > .chain");
    outputs.forEach((row, i) => {
      const chain = row.classList.contains("chain");
      const node = chain ? row.firstElementChild : row;
      connect(agent, node, node.dataset.in, i, outputs.length);
      if (chain) connectRow(row);
    });

    if (main.classList.contains("flow")) drawFlow();
    if (main.classList.contains("map")) drawMap();
    checkLayout(frame);

    // 全体構成の図。札を grid に置き、data-to="行き先の id|ラベル|道筋; …" で結ぶ。
    // 道筋は既定が横（横→縦→横）。v は縦にまっすぐ、up は札の上から出て横から入る、
    // hv は横に出て縦に入る。同じ辺に出入りする線は、相手の高さの順に辺の上から割り当てる。
    // 縦に長い札（.column）には、相手の高さのまま入る。
    function drawMap() {
      const box = node => {
        const r = node.querySelector(":scope > .art").getBoundingClientRect();
        const n = node.getBoundingClientRect();
        return { left: r.left - frame.left, right: r.right - frame.left, top: r.top - frame.top,
                 bottom: r.bottom - frame.top, cx: r.left - frame.left + r.width / 2, cy: r.top - frame.top + r.height / 2,
                 h: r.height, foot: n.bottom - frame.top, column: node.classList.contains("column") };
      };
      const edges = [];
      for (const node of main.querySelectorAll("[data-to]")) {
        for (const part of node.dataset.to.split(";")) {
          const [id, text = "", route = ""] = part.split("|").map(t => t.trim());
          if (!id) continue;
          const to = document.getElementById(id);
          if (!to) throw new Error(`data-to の行き先がありません: ${id}`);
          const a = box(node), b = box(to);
          let r = route;
          if (!r) r = (b.left < a.cx && a.cx < b.right) || (a.left < b.cx && b.cx < a.right) ? "v" : "h";
          edges.push({ a, b, text, route: r, from: node, to });
        }
      }
      // 辺ごとの出入り口。key は札と辺。
      const ends = new Map();
      const addEnd = (node, side, edge, other, order) => {
        const key = `${side}`;
        if (!ends.has(node)) ends.set(node, {});
        const sides = ends.get(node);
        (sides[key] ||= []).push({ edge, other, order });
      };
      for (const e of edges) {
        const { a, b } = e;
        const right = b.cx > a.cx;
        if (e.route === "h") {
          addEnd(e.from, right ? "R" : "L", e, b, 0);
          addEnd(e.to, right ? "L" : "R", e, a, 0);
        } else if (e.route === "hv") {
          addEnd(e.from, right ? "R" : "L", e, b, (b.cy > a.cy ? -1 : 1) * Math.abs(b.cx - a.cx));
        } else if (e.route === "up") {
          addEnd(e.to, b.cx < a.cx ? "R" : "L", e, a, 0);
        }
      }
      const port = new Map();
      for (const [node, sides] of ends) {
        for (const list of Object.values(sides)) {
          list.sort((x, y) => x.other.cy - y.other.cy || x.order - y.order);
          const self = box(node);
          const step = self.h / list.length;
          list.forEach((end, i) => port.set(`${list === sides.L || list === sides.R ? "" : ""}${edges.indexOf(end.edge)}:${node === end.edge.from ? "out" : "in"}`,
            self.column ? null : self.cy + (i - (list.length - 1) / 2) * step));
        }
      }
      const portOf = (e, dir) => port.get(`${edges.indexOf(e)}:${dir}`);
      const label = (text, left, right, y) => {
        if (!text) return;
        if (right - left <= 8) throw new Error(`ラベルの幅が足りません: ${text}`);
        const el = span("edge-label", text);
        el.style.left = `${(left + right) / 2}px`;
        el.style.top = `${y - 4}px`;
        el.style.width = `${right - left - 8}px`;
        main.append(el);
        if (el.scrollWidth > el.clientWidth + 1) throw new Error(`ラベルの幅が足りません: ${text}`);
      };
      for (const e of edges) {
        const { a, b, text } = e;
        if (e.route === "v") {
          const x = Math.max(a.left, b.left) < Math.min(a.right, b.right)
            ? (Math.max(a.left, b.left) + Math.min(a.right, b.right)) / 2 : a.cx;
          const down = b.cy > a.cy;
          const y1 = down ? a.foot : a.top, y2 = down ? b.top - 1 : b.foot + 1;
          arrow(`M${x} ${y1} V${y2}`);
          if (text) {
            const el = span("edge-label side-label", text);
            el.style.left = `${x + 8}px`;
            el.style.top = `${(y1 + y2) / 2}px`;
            main.append(el);
          }
        } else if (e.route === "up") {
          const into = portOf(e, "in") ?? a.top - 40;
          const right = b.cx > a.cx;
          const end = right ? b.left - 1 : b.right + 1;
          arrow(`M${a.cx} ${a.top} V${into} H${end}`);
          label(text, Math.min(a.cx, end), Math.max(a.cx, end), into);
        } else if (e.route === "vh") {
          const right = b.cx > a.cx;
          const end = right ? b.left - 1 : b.right + 1;
          arrow(`M${a.cx} ${a.foot} V${b.cy} H${end}`);
          label(text, Math.min(a.cx, end), Math.max(a.cx, end), b.cy);
        } else if (e.route === "hv") {
          const right = b.cx > a.cx;
          const y = portOf(e, "out") ?? a.cy;
          const x1 = right ? a.right : a.left;
          const y2 = b.cy > y ? b.top - 1 : b.foot + 1;
          const x2 = e.to.classList.contains("column") ? b.left + 26 * (right ? 1 : -1) + (right ? 0 : b.right - b.left) : b.cx;
          arrow(`M${x1} ${y} H${x2} V${y2}`);
          label(text, Math.min(x1, x2), Math.max(x1, x2), y);
        } else {
          const right = b.cx > a.cx;
          const x1 = right ? a.right : a.left, x2 = right ? b.left - 1 : b.right + 1;
          let y1 = portOf(e, "out"), y2 = portOf(e, "in");
          if (y1 == null && y2 == null) y1 = y2 = (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2;
          if (y1 == null) y1 = Math.min(Math.max(y2, a.top + 12), a.bottom - 12);
          if (y2 == null) y2 = Math.min(Math.max(y1, b.top + 12), b.bottom - 12);
          const outs = (ends.get(e.from)?.[right ? "R" : "L"] || []).length;
          const ins = (ends.get(e.to)?.[right ? "L" : "R"] || []).length;
          // 片方の辺がこの線だけなら、相手の高さに合わせてまっすぐにする。
          if (outs === 1 && y2 > a.top + 10 && y2 < a.bottom - 10) y1 = y2;
          else if (ins === 1 && y1 > b.top + 10 && y1 < b.bottom - 10) y2 = y1;
          const gap = Math.abs(x2 - x1);
          const turn = Math.min(gap * .26, 38) * (right ? 1 : -1);
          if (Math.abs(y1 - y2) < 3) {
            arrow(`M${x1} ${y1} H${x2}`);
            label(text, Math.min(a.right, b.right) + (right ? 0 : 0), Math.max(a.left, b.left), y1);
            continue;
          }
          const near = e.route === "near" || (e.route !== "far" && outs > 1 && ins <= 1);
          const x = near ? x1 + turn : x2 - turn;
          arrow(`M${x1} ${y1} H${x} V${y2} H${x2}`);
          // ラベルは長い方の横線に置く。
          if (Math.abs(x2 - x) > Math.abs(x - x1)) label(text, Math.min(x, x2), Math.max(x, x2), y2);
          else label(text, Math.min(x1, x), Math.max(x1, x), y1);
        }
      }
    }

    // 手順の流れ図。作業の箱は上から下へ自動でつなぐ。分かれ道（.lanes）は直前の箱から
    // 各枝へ分ける。枝の先は data-to で指した箱へだけ進み、data-to の無い枝はそこで終わる。
    // 同じ箱を指す枝は箱の手前で 1 本にまとめる。横の箱（.side）は data-to で左右につなぐ。
    function drawFlow() {
      const STEP = ".action, .delivery, .lanes, .case";
      const rect = el => {
        const r = el.getBoundingClientRect();
        return { left: r.left - frame.left, right: r.right - frame.left, top: r.top - frame.top,
                 bottom: r.bottom - frame.top, cx: r.left - frame.left + r.width / 2, cy: r.top - frame.top + r.height / 2 };
      };
      const steps = parent => [...parent.children].filter(el => el.matches(STEP) && !el.classList.contains("side"));
      const exit = el => el.classList.contains("lane") ? steps(el).at(-1) : el;
      const entry = el => el.classList.contains("lane") ? steps(el)[0] : el;
      const line = d => {
        const path = document.createElementNS(arrows.namespaceURI, "path");
        path.setAttribute("d", d);
        arrows.append(path);
      };
      function down(a, b) {
        const x = b.left < a.cx && a.cx < b.right ? a.cx : b.cx;
        if (x === a.cx) arrow(`M${a.cx} ${a.bottom} V${b.top - 1}`);
        else {
          const mid = (a.bottom + b.top) / 2;
          arrow(`M${a.cx} ${a.bottom} V${mid} H${b.cx} V${b.top - 1}`);
        }
        return x;
      }
      const landing = new Map();
      function fork(from, lanes) {
        const a = rect(from);
        const tops = [...lanes.children].map(lane => rect(entry(lane)));
        const y = (a.bottom + Math.min(...tops.map(t => t.top))) / 2;
        line(`M${a.cx} ${a.bottom} V${y}`);
        line(`M${Math.min(a.cx, ...tops.map(t => t.cx))} ${y} H${Math.max(a.cx, ...tops.map(t => t.cx))}`);
        for (const t of tops) arrow(`M${t.cx} ${y} V${t.top - 1}`);
      }
      function chain(parent) {
        const list = steps(parent);
        list.forEach((el, i) => {
          if (el.classList.contains("lanes")) {
            if (i > 0) fork(list[i - 1], el);
            for (const lane of el.children) chain(lane);
          } else if (i > 0 && !list[i - 1].classList.contains("lanes") && !list[i - 1].hasAttribute("data-end")) {
            down(rect(list[i - 1]), rect(el));
          }
        });
      }
      main.querySelectorAll(":scope > section").forEach(chain);

      // data-to：同じ行き先をまとめる。
      const groups = new Map();
      for (const el of main.querySelectorAll("[data-to]")) {
        for (const id of el.dataset.to.split(/\s+/)) {
          const target = document.getElementById(id);
          if (!target) throw new Error(`data-to の行き先がありません: ${id}`);
          if (!groups.has(target)) groups.set(target, []);
          groups.get(target).push(exit(el));
        }
      }
      for (const [target, sources] of groups) {
        const b = rect(entry(target));
        const side = sources.filter(src => { const a = rect(src); return a.bottom > b.top && a.top < b.bottom; });
        for (const src of side) {
          const a = rect(src);
          const y = (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2;
          if (b.left >= a.right) arrow(`M${a.right} ${y} H${b.left - 1}`);
          else arrow(`M${a.left} ${y} H${b.right + 1}`);
        }
        const below = sources.filter(src => !side.includes(src)).map(rect);
        if (below.length === 1) landing.set(target, down(below[0], b));
        else if (below.length > 1) {
          const y = Math.max(...below.map(a => a.bottom)) + 28;
          for (const a of below) line(`M${a.cx} ${a.bottom} V${y}`);
          line(`M${Math.min(b.cx, ...below.map(a => a.cx))} ${y} H${Math.max(b.cx, ...below.map(a => a.cx))}`);
          arrow(`M${b.cx} ${y} V${b.top - 1}`);
          landing.set(target, b.cx);
        }
      }

      // 担当の枠の間。枠をまたぐ data-to があるときは、その線がラベルの横を通る。
      for (const link of main.querySelectorAll(".transfer")) {
        const prev = link.previousElementSibling;
        const crossing = [...prev.querySelectorAll("[data-to]")].some(el =>
          el.dataset.to.split(/\s+/).some(id => !prev.contains(document.getElementById(id))));
        const next = link.nextElementSibling;
        if (crossing) {
          const x = [...landing].find(([target]) => next.contains(target));
          if (x) link.style.paddingLeft = `${x[1] - rect(link).left + 20}px`;
          continue;
        }
        const first = steps(next)[0];
        const x = first ? rect(first).cx : frame.width / 2;
        const box = rect(link);
        arrow(`M${x} ${box.top} V${box.bottom - 2}`);
      }
    }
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
