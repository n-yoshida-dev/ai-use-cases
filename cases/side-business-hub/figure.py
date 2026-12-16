"""このケースの cover.png を生成する。他ケースの画像には触れない。
cover.html に移した（試作中）

    python cases/side-business-hub/figure.py --font /absolute/path/日本語フォント

例（Windows の Noto Sans JP）:
    python cases/side-business-hub/figure.py --font C:/Windows/Fonts/NotoSansJP-VF.ttf

Python 3 / Pillow。部品は scripts/figkit.py（サービスはロゴの札 fk.service で示す）。
矢印 1 本＝データが動く向き（根元が出どころ、先端が行き先）。線は fk.flow()（1 色）、ラベルは動くデータの名詞。

左から右への 1 本の鎖：
- 左：各施策の記録（重ねたフォルダ）
- Claude Code（要点を台帳に写す）。上に本人（直し。会話で伝える）を置き、真上から入れる
- 台帳 4 つ（2×2 に並べた紙）。同じ事実はこの中の 1 か所にだけ書く
- 点検の道具（チェックリストに止める印）。食い違いがあれば画面を作らない
- 右：画面「副業の全体図」（6 つのタブと、施策をつなぐ線。1 本だけ点線＝まだつながっていない所）
お金の数字・アカウント名・商品名・アプリ名は描かない。
生成後は欠字・はみ出し・重なり・ロゴの欠けを目視確認する。
"""
import argparse
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE.parents[1] / 'scripts'))
import figkit as fk  # noqa: E402

parser = argparse.ArgumentParser()
parser.add_argument('--font', required=True, help='Noto Sans JP / Noto Sans CJK JP 等の日本語フォント')
fk.init(parser.parse_args().font)
fk.begin()
d = fk.d

LS = 22
GAP = 4
CY = 470                              # 主な流れの高さ
SX = 120                              # 左：各施策の記録
CX, TILE = 420, 136                   # Claude Code
HALF = TILE / 2
LX = 770                              # 台帳 4 つの中心
TX = 985                              # 点検の道具の中心
SX0, SX1 = 1092, 1392                 # 画面の左右


def records(cx, cy):
    """各施策の記録：3 つ重ねたフォルダ。右の辺の x を返す。"""
    w, h = 106, 90
    for k in range(3):
        fk.folder(cx - w / 2 - 16 + k * 16, cy - h / 2 - 16 + k * 16, w, h)
    fk.centered(cx, cy + h / 2 + 32 + 12, '各施策の記録', 25)
    return cx + w / 2 + 16


def ledgers(cx, cy):
    """台帳 4 つ：2×2 に並べた紙。左右の辺の x を返す。"""
    w, h, g = 66, 78, 14
    x0, y0 = cx - w - g / 2, cy - h - g / 2
    for r in range(2):
        for c in range(2):
            x, y = x0 + c * (w + g), y0 + r * (h + g)
            d.polygon([(x, y), (x + w - 18, y), (x + w, y + 18), (x + w, y + h), (x, y + h)], fill='white', outline=fk.BLUE)
            d.line([(x, y), (x + w - 18, y), (x + w, y + 18), (x + w, y + h), (x, y + h), (x, y)],
                   fill=fk.BLUE, width=3, joint='curve')
            for k in range(3):
                d.line((x + 12, y + 30 + k * 14, x + w - 12, y + 30 + k * 14), fill=fk.LINE, width=4)
    fk.centered(cx, cy + h + g / 2 + 12, '台帳 4つ', 25)
    return cx - w - g / 2, cx + w + g / 2


def checker(cx, cy):
    """点検の道具：チェックリストの右下に、止める印（橙の丸に横棒）。左右の辺の x を返す。"""
    w, h = 104, 116
    fk.checklist(cx - w / 2, cy - h / 2, w, h)
    r = 22
    sx, sy = cx + w / 2 - 6, cy + h / 2 - 6
    d.ellipse((sx - r, sy - r, sx + r, sy + r), fill=fk.AMBER, outline='white', width=3)
    d.line((sx - 11, sy, sx + 11, sy), fill='white', width=6)
    fk.centered(cx, cy + h / 2 + 12 + 16, '点検の道具', 25)
    fk.centered(cx, cy + h / 2 + 12 + 16 + 36, '食い違いで止まる', 24, fk.GRAY)
    return cx - w / 2, cx + w / 2


def hub_screen(x0, y0, x1, y1):
    """画面「副業の全体図」：6 つのタブ（2 段）と、施策の箱を 3 列につなぐ線。1 本だけ点線。下に名前。"""
    fk.rr((x0, y0, x1, y1), 'white', fk.TEAL, 3, 14)
    tabs = ['やること', '予定', 'お金の流れ', 'アプリ', '作った物', 'アカウント']
    tw, th = (x1 - x0 - 32) / 3, 34
    for k, name in enumerate(tabs):
        tx0 = x0 + 16 + (k % 3) * tw
        ty0 = y0 + 16 + (k // 3) * (th + 8)
        on = k == 2
        fk.rr((tx0 + 3, ty0, tx0 + tw - 3, ty0 + th), fk.TEAL if on else '#f4f7f6', fk.TEAL if on else fk.LINE, 2, 9)
        fk.centered(tx0 + tw / 2, ty0 + 6, name, 15, 'white' if on else fk.GRAY)
    # 施策の箱：入口・中身・稼ぎ口の 3 列
    top = y0 + 16 + 2 * (th + 8) + 18
    fk.rr((x0 + 16, top, x1 - 16, y1 - 16), '#f4f7f6', fk.LINE, 2, 10)
    cw = (x1 - x0 - 32) / 3
    bw, bh = 54, 30
    rows = [top + 34, top + 104, top + 174]
    cols = [x0 + 16 + cw * (k + .5) for k in range(3)]
    boxes = {}
    for c, ys in enumerate(([0, 1, 2], [0, 2], [1])):
        for r in ys:
            bx, by = cols[c], rows[r]
            boxes[(c, r)] = (bx, by)
            fk.rr((bx - bw / 2, by - bh / 2, bx + bw / 2, by + bh / 2), 'white', fk.BLUE, 2, 7)

    def link(a, b, dashed=False):
        (ax, ay), (bx, by) = boxes[a], boxes[b]
        p0, p1 = (ax + bw / 2 + 2, ay), (bx - bw / 2 - 2, by)
        if not dashed:
            d.line((p0, p1), fill=fk.TEAL, width=3)
            return
        n = 7
        for k in range(n):
            t0, t1 = k / n, (k + .55) / n
            d.line(((p0[0] + (p1[0] - p0[0]) * t0, p0[1] + (p1[1] - p0[1]) * t0),
                    (p0[0] + (p1[0] - p0[0]) * t1, p0[1] + (p1[1] - p0[1]) * t1)), fill=fk.AMBER, width=3)

    link((0, 0), (1, 0))
    link((0, 1), (1, 0))
    link((0, 1), (1, 2))
    link((0, 2), (1, 2), dashed=True)
    link((1, 0), (2, 1))
    link((1, 2), (2, 1))
    fk.centered((x0 + x1) / 2, y1 + 12, '副業の全体図', 25)


# ── 左：各施策の記録 → Claude Code ──────────────────────────
R_R = records(SX, CY)
fk.flow([(R_R + 8, CY), (CX - HALF - GAP, CY)], '進み具合', size=LS)

# ── 上：本人（直し）→ Claude Code の真上から ──────────────────
PY, PS = 150, .6
fk.person(CX, PY, PS)
fk.centered(CX, PY + 118 * PS + 8, '本人', 25)
DOWN0 = PY + 118 * PS + 52
fk.flow([(CX, DOWN0), (CX, CY - HALF - GAP)])
fk.text(CX + 16, (DOWN0 + CY - HALF) / 2 - LS / 2 - 4, '直し', LS, fk.TEAL)

# ── Claude Code ─────────────────────────────────────────
fk.service('claude', CX, CY, 'Claude Code', tile=TILE)
fk.verb(CX, CY + HALF + 12 + 36, '要点を台帳に写す')

# ── 台帳 4 つ ──────────────────────────────────────────
L_L, L_R = ledgers(LX, CY)
fk.flow([(CX + HALF + 6, CY), (L_L - 10, CY)], '事実は1か所に', size=LS)

# ── 点検の道具 ─────────────────────────────────────────
T_L, T_R = checker(TX, CY)
fk.flow([(L_R + 8, CY), (T_L - 8, CY)])

# ── 右：画面「副業の全体図」────────────────────────────────
fk.flow([(T_R + 8, CY), (SX0 - GAP, CY)])
hub_screen(SX0, CY - 178, SX1, CY + 178)

fk.save(HERE / 'cover.png')
