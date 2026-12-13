import type { Reading } from '../table.ts';
import { button, el, type View } from './ui.ts';

/** A reflection stays in the daily archive, separate from questions, Coo and exports. */
export function journal(v: View, entry: Reading) {
  const box = el('div', 'dt-journal');
  box.dataset.date = entry.date;
  const preview = el('p');
  const open = button('留一句话', 'dt-link', 'write', edit);
  box.append(preview, open);
  function sync() {
    preview.textContent = entry.note ?? '';
    preview.hidden = !entry.note;
    open.querySelector('span')!.textContent = entry.note ? '编辑随记' : '留一句话';
    open.setAttribute('aria-label', open.textContent!);
  }
  async function edit() {
    const body = el('div', 'dt-scroll dt-editor');
    const field = el('textarea');
    field.maxLength = 180;
    field.rows = 4;
    field.disabled = true;
    field.placeholder = '这张牌让我想起了什么？今天实际发生了什么？';
    field.setAttribute('aria-label', '一日随记');
    const status = el('p', null, '正在读取随记…');
    status.setAttribute('role', 'status');
    const save = button('保存随记', 'dt-main', 'check');
    save.disabled = true;
    const actions = el('div', 'dt-actions');
    const cancel = button('取消', 'dt-quiet', undefined, () => v.modal.back());
    actions.append(cancel, save);
    body.append(
      field,
      el('p', null, '只保存在本机塔罗档案里，不交给 Coo，不加入纪念卡。清空文字并保存可删除。'),
      status,
      actions,
    );
    v.modal.show(entry.date + ' · 一日随记', body);
    let before = '';
    const count = () => {
      status.textContent = field.value.length + ' / 180';
    };
    field.oninput = count;
    try {
      before = await v.ctx.invoke<string>('note', [entry.date]);
      if (!body.isConnected) return;
      field.value = before;
      field.disabled = save.disabled = false;
      field.focus();
      count();
    } catch {
      status.textContent = '读取失败，请返回重试。';
      return;
    }
    save.onclick = async () => {
      save.disabled = field.disabled = true;
      try {
        entry.note = await v.ctx.invoke<string>('note', [entry.date, { before, text: field.value }]);
        if (v.ctx.signal.aborted) return;
        const day = v.desk.week.find((d) => d.date === entry.date);
        if (day) day.note = entry.note;
        if (v.desk.today?.date === entry.date) v.desk.today.note = entry.note;
        if (body.isConnected) v.modal.back();
        for (const current of v.root.querySelectorAll<HTMLElement>('.dt-journal')) {
          if (current.dataset.date === entry.date)
            current.dispatchEvent(new CustomEvent('note-updated', { detail: entry.note }));
        }
        v.root.dispatchEvent(new Event('tarot-journal'));
      } catch {
        status.textContent = '未保存。请复制文字，返回后重新打开，确认最新内容。';
        save.disabled = field.disabled = false;
      }
    };
  }
  sync();
  box.addEventListener('note-updated', (event) => {
    entry.note = (event as CustomEvent<string>).detail;
    sync();
  });
  return box;
}
