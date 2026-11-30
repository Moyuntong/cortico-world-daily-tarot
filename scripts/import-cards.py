"""Import the 78 original 1910 RWS scans from Wikimedia Commons on macOS."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import md5
from pathlib import Path
import re
import subprocess
import tempfile
import urllib.parse

CATEGORY = 'https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck'
AGENT = 'DailyTarotAssetImport/0.3 (https://github.com/Moyuntong/cortico-world-daily-tarot)'
DEST = Path(__file__).resolve().parents[1] / 'assets/cards'


def curl(url, *args):
    return subprocess.check_output([
        'curl', '-fsSL', '--retry', '2', '--max-time', '60', '-A', AGENT, *args, url,
    ])


def card_id(name):
    match = re.fullmatch(r'RWS_Tarot_1910_-_(?:(Cups|Wands|Swords|Pentacles)_)?(\d{2}).*\.png', name)
    return f'{(match[1] or "major").lower()}-{match[2]}'


def download(item):
    key, name = item
    output = DEST / f'{key}.jpg'
    if output.exists():
        return
    digest = md5(name.encode()).hexdigest()
    path = f'{digest[0]}/{digest[:2]}/{urllib.parse.quote(name)}'
    thumbnail = f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{path}/500px-{urllib.parse.quote(name)}'
    with tempfile.TemporaryDirectory() as directory:
        raw = Path(directory) / 'card.png'
        jpeg = Path(directory) / 'card.jpg'
        curl(thumbnail, '-o', str(raw))
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86',
                        '-Z', '760', str(raw), '--out', str(jpeg)], check=True, stdout=subprocess.DEVNULL)
        output.write_bytes(jpeg.read_bytes())


def main():
    import sys
    html = Path(sys.argv[1]).read_text() if len(sys.argv) > 1 else curl(CATEGORY).decode()
    files = set(re.findall(r'href="/wiki/File:(RWS_Tarot_1910_-_[^"]+?\.png)"', html))
    cards = {card_id(name): name for name in map(urllib.parse.unquote, files)}
    expected = {f'major-{i:02}' for i in range(22)} | {
        f'{suit}-{i:02}' for suit in ('wands', 'cups', 'swords', 'pentacles') for i in range(1, 15)
    }
    if cards.keys() != expected:
        raise SystemExit(f'Unexpected card IDs: {cards.keys() ^ expected}')
    DEST.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=2) as pool:
        list(pool.map(download, sorted(cards.items())))
    (DEST / 'SOURCES.md').write_text(
        '# Pamela Colman Smith · Rider–Waite–Smith (1910)\n\n'
        'Public-domain card artwork. JPEG copies of the historical scans below.\n\n'
        + ''.join(f'- [{key}](https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(name)})\n'
                  for key, name in sorted(cards.items())), encoding='utf-8')


if __name__ == '__main__':
    main()
