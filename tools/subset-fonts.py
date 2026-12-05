"""
로뎀카페 글꼴 서브셋 만들기
-------------------------------------------------
화면에 실제로 쓰는 글자만 남겨서 fonts/*.woff2 를 다시 만듭니다.
메뉴 이름이나 화면 문구에 새 글자를 넣었다면 한 번 돌려주세요.

  pip install fonttools brotli
  python tools/subset-fonts.py

- 글자 수집 대상: kiosk.html, counter.html, sales.html, menu.js, api.js, vendor/ds-components.js
- 항상 포함: 키보드로 칠 수 있는 영문·숫자·기호 전부
- 원본 글꼴: 처음 실행할 때 GitHub(google/fonts)에서 tools/.font-cache/ 로 내려받습니다.
  (Google Fonts, SIL Open Font License · 배포 폴더에는 서브셋만 들어갑니다)
"""
import io, os, re, sys, urllib.request
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", ".font-cache")
OUT = os.path.join(ROOT, "fonts")
SCAN = ["kiosk.html", "counter.html", "sales.html", "menu.js", "api.js", "vendor/ds-components.js"]
EXTRA = "·×▶▼~₩…—–‘’“”•"   # 코드에서 조합해서 만드는 기호 + 여유분


GH = "https://raw.githubusercontent.com/google/fonts/main/ofl/"
SOURCES = {
    "GowunDodum-Regular.ttf": GH + "gowundodum/GowunDodum-Regular.ttf",
    "Jua-Regular.ttf": GH + "jua/Jua-Regular.ttf",
    "Rosarivo-Regular.ttf": GH + "rosarivo/Rosarivo-Regular.ttf",
    "OpenSans-Variable.ttf": GH + "opensans/OpenSans%5Bwdth,wght%5D.ttf",
}


def ensure_sources():
    os.makedirs(SRC, exist_ok=True)
    for name, url in SOURCES.items():
        path = os.path.join(SRC, name)
        if not os.path.exists(path):
            print("내려받는 중:", name)
            urllib.request.urlretrieve(url, path)


def collect_chars():
    chars = set(chr(c) for c in range(0x20, 0x7F))   # ASCII
    chars |= set(EXTRA)
    chars.add(" ")
    for rel in SCAN:
        path = os.path.join(ROOT, rel)
        if not os.path.exists(path):
            continue
        text = open(path, encoding="utf-8").read()
        # \uXXXX 형태로 적힌 글자도 포함
        text += "".join(chr(int(h, 16)) for h in re.findall(r"\\u([0-9a-fA-F]{4})", text))
        for ch in text:
            if ord(ch) > 0x7E and ch.isprintable():
                chars.add(ch)
    return chars


def make(font, chars, out_name):
    cmap = font.getBestCmap()
    keep = [ord(c) for c in chars if ord(c) in cmap]
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.hinting = False
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=keep)
    sub.subset(font)
    path = os.path.join(OUT, out_name)
    font.flavor = "woff2"
    font.save(path)
    print(f"  {out_name:22s} {len(keep):4d} 글자  {os.path.getsize(path)/1024:6.1f} KB")


def main():
    ensure_sources()
    chars = collect_chars()
    hangul = sorted(c for c in chars if "가" <= c <= "힣")
    print(f"수집한 글자 {len(chars)}개 (한글 {len(hangul)}자)")
    make(TTFont(os.path.join(SRC, "GowunDodum-Regular.ttf")), chars, "GowunDodum.woff2")
    make(TTFont(os.path.join(SRC, "Jua-Regular.ttf")), chars, "Jua.woff2")
    make(TTFont(os.path.join(SRC, "Rosarivo-Regular.ttf")), chars, "Rosarivo.woff2")
    for w in (400, 600):
        vf = TTFont(os.path.join(SRC, "OpenSans-Variable.ttf"))
        static = instancer.instantiateVariableFont(vf, {"wght": w, "wdth": 100}, updateFontNames=False)
        make(static, chars, f"OpenSans-{w}.woff2")


if __name__ == "__main__":
    main()
