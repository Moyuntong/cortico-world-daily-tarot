"""Import a complete historical RWS edition from Wikimedia Commons on macOS."""
import argparse
from functools import partial
from concurrent.futures import ThreadPoolExecutor
from hashlib import md5
from pathlib import Path
import re
import subprocess
import tempfile
import urllib.parse

CATEGORY = 'https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck'
ROSES_CATEGORY = CATEGORY + '_(Roses_%26_Lilies)'
AGENT = 'DailyTarotAssetImport/0.3 (https://github.com/Moyuntong/cortico-world-daily-tarot)'
DEST = Path(__file__).resolve().parents[1] / 'assets/cards'


def curl(url, *args):
    return subprocess.check_output([
        'curl', '-fsSL', '--retry', '2', '--max-time', '60', '-A', AGENT, *args, url,
    ])


def card_id(name, roses):
    prefix = 'RWS1909_-_' if roses else 'RWS_Tarot_1910_-_'
    ext = 'jpeg' if roses else 'png'
    match = re.fullmatch(rf'{prefix}(?:(Cups|Wands|Swords|Pentacles)_)?(\d{{2}}).*\.{ext}', name)
    return f'{(match[1] or "major").lower()}-{match[2]}'


def download(item, dest):
    key, name = item
    output = dest / f'{key}.jpg'
    if output.exists():
        return
    digest = md5(name.encode()).hexdigest()
    path = f'{digest[0]}/{digest[:2]}/{urllib.parse.quote(name)}'
    thumbnail = f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{path}/500px-{urllib.parse.quote(name)}'
    with tempfile.TemporaryDirectory() as directory:
        raw = Path(directory) / name
        jpeg = Path(directory) / 'card.jpg'
        curl(thumbnail, '-o', str(raw))
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86',
                        '-Z', '760', str(raw), '--out', str(jpeg)], check=True, stdout=subprocess.DEVNULL)
        output.write_bytes(subprocess.check_output(['jpegtran', '-copy', 'none', str(jpeg)]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--roses-lilies', action='store_true', help='import the 1909 edition')
    parser.add_argument('html', nargs='?', type=Path, help='optional saved Commons category page')
    args = parser.parse_args()
    roses = args.roses_lilies
    category = ROSES_CATEGORY if roses else CATEGORY
    dest = DEST / 'roses-lilies' if roses else DEST
    pattern = r'RWS1909_-_[^"]+?\.jpeg' if roses else r'RWS_Tarot_1910_-_[^"]+?\.png'
    html = args.html.read_text() if args.html else curl(category).decode()
    files = set(re.findall(rf'href="/wiki/File:({pattern})"', html))
    cards = {card_id(name, roses): name for name in map(urllib.parse.unquote, files)}
    expected = {f'major-{i:02}' for i in range(22)} | {
        f'{suit}-{i:02}' for suit in ('wands', 'cups', 'swords', 'pentacles') for i in range(1, 15)
    }
    if cards.keys() != expected:
        raise SystemExit(f'Unexpected card IDs: {cards.keys() ^ expected}')
    dest.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=2) as pool:
        list(pool.map(partial(download, dest=dest), sorted(cards.items())))
    title = 'Rider–Waite–Smith Roses & Lilies (1909)' if roses else 'Rider–Waite–Smith (1910)'
    credit = ' Scanned by Saskia Jansen.' if roses else ''
    (dest / 'SOURCES.md').write_text(
        f'# Pamela Colman Smith · {title}\n\n'
        f'Public-domain card artwork. JPEG copies of the historical scans below.{credit}\n\n'
        + ''.join(f'- [{key}](https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(name)})\n'
                  for key, name in sorted(cards.items())), encoding='utf-8')


if __name__ == '__main__':
    main()
