import { SPREAD_LAYOUTS, SPREADS } from '../spread-catalog.ts';
import type { Reading } from '../table.ts';
import { el, button, cardLabel, toggle, type View } from './ui.ts';

export function souvenir(v: View, entry: Reading) {
  const { cards, date, spread, observation } = entry;
  const single = cards.length === 1,
    card = cards[0];
  const title = single ? cardLabel(card) : SPREADS[spread].nameZh;
  const pictures = cards.map(() => new Image());
  const wrap = el('div', 'dt-scroll dt-share');
  const canvas = el('canvas');
  canvas.width = 1080;
  canvas.height = 1440;
  const g = canvas.getContext('2d')!,
    p = v.palette;
  const edit = el('div', 'dt-share-edit');
  const note = el('textarea');
  note.rows = 2;
  note.placeholder = '写一句想放在卡片上的话（选填）';
  note.maxLength = 36;
  note.setAttribute('aria-label', '纪念卡留言');
  const status = el('p', 'dt-save-status');
  status.setAttribute('role', 'status');
  let include = !!observation,
    loaded = false,
    disposed = false;
  const art = pictures[0];
  const pair = () =>
    observation && include ? '我选了' + observation.user + '，Coo 选了' + observation.coo : '';
  const text = () =>
    [
      date + '  ·  ' + title,
      single ? '' : cards.map((c) => c.position.labelZh + ' · ' + cardLabel(c)).join('\n'),
      pair(),
      note.value.trim(),
      '✦  塔罗箱庭  ·  Daily Tarot',
    ]
      .filter(Boolean)
      .join('\n');
  function paint() {
    g.fillStyle = p.sky;
    g.fillRect(0, 0, 1080, 1440);
    const wash = g.createRadialGradient(540, 620, 30, 540, 630, 800);
    wash.addColorStop(0, p.glow);
    wash.addColorStop(1, p.sky);
    g.fillStyle = wash;
    g.fillRect(0, 0, 1080, 1440);
    g.fillStyle = g.strokeStyle = p.accent;
    g.lineWidth = 2;
    g.strokeRect(44, 44, 992, 1352);
    g.lineWidth = 1;
    g.strokeRect(53, 53, 974, 1334);
    const circle = (x: number, y: number, r: number) => {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.stroke();
    };
    g.save();
    g.translate(540, 600);
    g.globalAlpha = 0.48;
    for (const radius of [377, 425, 436]) circle(0, 0, radius);
    for (let i = 0; i < 96; i++) {
      g.rotate(Math.PI / 48);
      g.beginPath();
      g.moveTo(0, 425);
      g.lineTo(0, i % 8 ? 411 : 395);
      g.stroke();
      if (i % 8 === 0) circle(0, 382, 5);
    }
    g.restore();
    for (let i = 0; i < 125; i++) {
      const x = 65 + ((i * 421) % 941),
        y = 72 + ((i * i * 373) % 1294);
      if (Math.abs(x - 540) > 270) {
        g.globalAlpha = 0.42;
        circle(x, y, (i % 3) + 1);
      }
    }
    g.globalAlpha = 1;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const write = (str: string, y: number, size: number, color = p.ink, serif = false) => {
      g.fillStyle = color;
      g.font =
        (serif ? '600 ' : '400 ') +
        size +
        'px ' +
        (serif ? '"Songti SC", Georgia, serif' : '"PingFang SC", system-ui, sans-serif');
      g.fillText(str, 540, y, 888);
    };
    write('✦     D A I L Y    T A R O T     ✦', 116, 28, p.accent, true);
    write(date.replaceAll('-', '  /  '), 185, 31, p.muted);
    if (loaded && single) {
      const h = 726,
        w = Math.min(474, (h * art.naturalWidth) / art.naturalHeight);
      g.save();
      g.translate(540, 600);
      if (card.orientation === 'reversed') g.rotate(Math.PI);
      g.lineWidth = 3;
      g.strokeStyle = p.accent;
      g.strokeRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20);
      g.drawImage(art, -w / 2, -h / 2, w, h);
      g.restore();
    }
    if (loaded && !single) {
      const layout = SPREAD_LAYOUTS[spread];
      const cols = 1 + Math.max(...layout.map(([x]) => x)) * 0.5;
      const rows = 1 + Math.max(...layout.map(([, y]) => y));
      const cellW = Math.min(905 / cols, (870 / rows) * 0.85),
        cellH = Math.min(767 / rows, cellW * 2.25);
      const size = Math.min(24, cellW / 7.8, cellH * 0.103);
      const maxH = cellH - size * 2.7 - 16;
      for (const [i, c] of cards.entries()) {
        const [x, y] = layout[i],
          pic = pictures[i];
        const cx = 540 + (x * 0.5 - (cols - 1) / 2) * cellW;
        const cy = 596 + (y - (rows - 1) / 2) * cellH - size * 1.14;
        const ratio = pic.naturalWidth / pic.naturalHeight;
        const w = Math.min(cellW * 0.88, maxH * ratio),
          h = w / ratio;
        g.save();
        g.translate(cx, cy);
        if (c.orientation === 'reversed') g.rotate(Math.PI);
        g.fillStyle = p.surface;
        g.fillRect(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10);
        g.strokeStyle = p.accent;
        g.lineWidth = 1.6;
        g.strokeRect(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8);
        g.drawImage(pic, -w / 2, -h / 2, w, h);
        g.restore();
        g.save();
        g.fillStyle = p.accent;
        g.font = '500 ' + size + 'px "PingFang SC",system-ui,sans-serif';
        g.fillText(c.position.labelZh, cx, cy + h / 2 + size * 1.27, cellW * 0.94);
        g.fillStyle = p.ink;
        g.fillText(cardLabel(c), cx, cy + h / 2 + size * 2.45, cellW * 0.94);
        g.restore();
      }
    }
    write(title, 1063, 57, p.ink, true);
    write(
      single ? pair() || card.keywords.join('   ·   ') : '✦   ' + cards.length + '  张   ✦',
      1144,
      36,
      p.accent,
    );
    const words = Array.from(note.value.replace(/\s+/g, ' ').trim());
    if (words.length) {
      const mid = words.length > 20 ? Math.ceil(words.length / 2) : words.length;
      write(words.slice(0, mid).join(''), 1220, 34);
      write(words.slice(mid).join(''), 1270, 34);
    }
    write('塔 罗 箱 庭    ·    仅 供 自 我 观 察', 1341, 23, p.muted);
  }
  function download() {
    // Dispatch while the click still owns the user gesture. Multiple asynchronous
    // downloads from one page are blocked by some Chromium versions.
    try {
      const a = el('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'Daily-Tarot-' + date + '-' + (single ? card.cardId : spread) + '.png';
      edit.append(a);
      a.click();
      a.remove();
      status.textContent = '已请求保存，请查看下载目录。若浏览器拦截，可点「复制图片」。';
    } catch {
      status.textContent = '图片保存失败，请尝试复制图片。';
    }
  }
  const save = button('保存图片', 'dt-main', 'download', () => {
    if (!v.ctx.saveImage) {
      download();
      return;
    }
    save.disabled = true;
    void v.ctx
      .saveImage(canvas)
      .then((ok) => {
        status.textContent = ok ? '已保存纪念卡。' : '已取消保存。';
      })
      .catch(() => {
        status.textContent = '未能保存，请使用复制图片或复制文案。';
      })
      .finally(() => {
        save.disabled = false;
      });
  });
  const copy = button('复制图片', '', 'copy', () => {
    try {
      const png = new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject())),
      );
      void navigator.clipboard
        .write([new ClipboardItem({ 'image/png': png })])
        .then(() => {
          status.textContent = '图片已复制。';
        })
        .catch(() => {
          status.textContent = '此窗口无法复制图片，请尝试保存图片。';
        });
    } catch {
      status.textContent = '此窗口不支持复制图片。';
    }
  });
  const plain = button('复制文案', 'dt-quiet', 'copy', async () => {
    try {
      await navigator.clipboard.writeText(text());
      status.textContent = '文案已复制。';
    } catch {
      const box = el('textarea');
      box.readOnly = true;
      box.value = text();
      status.replaceChildren(box);
      box.select();
    }
  });
  save.disabled = copy.disabled = true;
  edit.append(
    el('h4', null, '你的纪念卡'),
    el('p', null, '仅导出预览中的内容。问题、昵称和解牌原文不会放进卡片。'),
  );
  if (observation) {
    const opt = toggle('包含双方选择', true, (on) => {
      include = on;
      opt.setAttribute('aria-checked', String(on));
      paint();
    });
    edit.append(opt);
  }
  note.oninput = paint;
  edit.append(note, save, copy, plain, status);
  wrap.append(canvas, edit);
  v.modal.show('制作纪念卡', wrap, 'wide', () => {
    disposed = true;
  });
  paint();
  const edition = v.look.cardFace;
  void Promise.all(
    pictures.map(async (pic, i) => {
      pic.src = await v.ctx.cardImage(cards[i].cardId, edition);
      await pic.decode();
    }),
  )
    .then(() => {
      if (disposed) return;
      loaded = true;
      paint();
      save.disabled = copy.disabled = false;
    })
    .catch(() => {
      status.textContent = '无法载入牌图，仍可复制文案。';
    });
}
