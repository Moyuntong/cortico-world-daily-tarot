import { TAROT_DECK } from './deck.ts';
import { CARD_MEANINGS } from './meanings.ts';
import { FIELDWORK } from './fieldwork.ts';
import { LESSONS, lessonFor } from './lessons.ts';
import { priorDate } from './table.ts';

export const STUDY_DAYS = [1, 3, 7, 14, 30];
export const NOTE_LIMIT = 480;
export interface PracticeRecord {
  passed: 0 | 1 | 2;
  due: string;
  last: string;
  stage: number;
  attempts: number;
  misses: number;
  retry: boolean;
  next: 0 | 1;
}
export const REVISIONS = { keep: '保留原想法', revise: '改了看法', open: '还没想清' } as const;
export type Revisit = { due: string; result?: { date: string; view: keyof typeof REVISIONS; text: string } };
export interface StudyNote {
  id: number;
  key: string;
  date: string;
  text: string;
  step?: 0 | 1;
  second?: string;
  mode?: CoachTopic['mode'];
  revisit?: Revisit;
}
export interface StudyState {
  schema: 1;
  revision: number;
  records: Record<string, PracticeRecord>;
  notes: StudyNote[];
}
export interface StudyInfo extends StudyState {
  date: string;
  local: boolean;
}
export type StudyAction =
  | { kind: 'answer'; key: string; step: 0 | 1; answer: number }
  | { kind: 'reflect'; key: string; again: boolean }
  | { kind: 'note'; key: string; text: string; step?: 0 | 1; second?: string; mode?: CoachTopic['mode'] }
  | { kind: 'plan'; id: number; on: boolean }
  | { kind: 'revisit'; id: number; view: keyof typeof REVISIONS; text: string }
  | { kind: 'remove'; id: number }
  | { kind: 'clear'; confirm: '删除全部学习记录' };
export interface CoachTopic {
  key: string;
  step?: 0 | 1;
  second?: string;
  mode?: 'observe' | 'resource' | 'obstacle' | 'reverse';
}
export function topicOf(topic: CoachTopic) {
  const lesson = lessonFor(topic.key);
  const check = lesson?.checks[topic.step === 1 ? 1 : 0];
  const card = TAROT_DECK.find((c) => c.id === (check?.card ?? topic.key));
  if (!card || (topic.step !== undefined && topic.step !== 0 && topic.step !== 1))
    throw new Error('找不到这道题');
  let question = lesson && check ? lesson.focus + '。' + check.opening : FIELDWORK[card.id].look;
  if (!lesson) {
    if (topic.mode === 'resource') question = '把这张牌放在「助力」位，画面的哪处细节能帮我？';
    if (topic.mode === 'obstacle') question = '把这张牌放在「阻碍」位，哪种做法可能用过了头？';
    if (topic.mode === 'reverse') question = '把这张牌倒过来，哪个主题可能受阻、过度或转向内在？';
  }
  if (topic.second !== undefined) {
    if (lesson || !validPair(card.id, topic.second)) throw new Error('这两张牌无法比较。');
    question = '和' + titleOf(topic.second) + '连起来读。两张牌里的人或物从什么动作变成了什么动作？';
  }
  return { card, question };
}
function validPair(id: string, second: unknown) {
  return (
    typeof second === 'string' &&
    Object.hasOwn(FIELDWORK, id) &&
    Object.hasOwn(FIELDWORK, second) &&
    id !== second
  );
}
// Reconstruct every audible line from the bundled curriculum. The caller cannot provide speech text.
export type NarrationPart = 'question' | 'example' | 'hint';
export function hintOf(topic: CoachTopic) {
  const { card } = topicOf(topic);
  const lesson = lessonFor(topic.key);
  if (lesson) return lesson.checks[topic.step ?? 0].hint;
  const symbol = CARD_MEANINGS[card.id].symbolism[0];
  const lead = '试着找找「' + symbol + '」。';
  switch (topic.mode) {
    case 'resource':
      return lead + '如果这个细节能帮你省一点力，你会怎样借用它？';
    case 'obstacle':
      return lead + '把它代表的做法再多做一点，什么时候开始不方便？';
    case 'reverse':
      return lead + '先转正看看，再倒过来。试着区分「不够」和「过多」。';
    default:
      return lead + '先描述它和周围事物的位置，再说你由此想到了什么。';
  }
}
export function narrationText(topic: CoachTopic, part: NarrationPart) {
  const { card, question } = topicOf(topic);
  if (part === 'question') return card.nameZh + '。' + question;
  if (part === 'hint') return hintOf(topic);
  const lesson = lessonFor(topic.key);
  if (part !== 'example') throw new Error('没有这段课程');
  if (lesson) return lesson.idea + (topic.step ? '回想上一张的示范。' : '') + lesson.example;
  const lens = FIELDWORK[card.id],
    meaning = CARD_MEANINGS[card.id];
  return (
    meaning.imagery +
    (topic.mode === 'resource'
      ? lens.resource
      : topic.mode === 'obstacle'
        ? lens.obstacle
        : topic.mode === 'reverse'
          ? meaning.reversed
          : meaning.upright)
  );
}
export const emptyStudy = (): StudyState => ({ schema: 1, revision: 0, records: {}, notes: [] });
export const isTopic = (key: unknown): key is string =>
  typeof key === 'string' && (!!lessonFor(key) || Object.hasOwn(FIELDWORK, key));
export function dueItems(s: StudyInfo) {
  return Object.keys(s.records)
    .filter((k) => s.records[k].due <= s.date)
    .sort(
      (a, b) =>
        Number(s.records[b].retry) - Number(s.records[a].retry) ||
        s.records[a].due.localeCompare(s.records[b].due),
    );
}
export function nextStudy(s: StudyInfo) {
  const due = dueItems(s)[0];
  const upcoming = LESSONS.find((l) => s.records[l.id]?.passed !== 2);
  return (
    due ??
    upcoming?.id ??
    TAROT_DECK.find((c) => !s.records[c.id])?.id ??
    Object.keys(s.records).sort((a, b) => s.records[a].due.localeCompare(s.records[b].due))[0] ??
    LESSONS[0].id
  );
}
export function titleOf(key: string) {
  return lessonFor(key)?.title ?? TAROT_DECK.find((c) => c.id === key)?.nameZh ?? '';
}

function invalid(): never {
  throw new Error('学习操作无效，请重新打开学习页。');
}
export function changeStudy(prev: StudyState, act: StudyAction, today: string): StudyState {
  if (!act || typeof act !== 'object') return invalid();
  const revision = prev.revision + 1;
  if (act.kind === 'clear') {
    if (act.confirm !== '删除全部学习记录') return invalid();
    return { ...emptyStudy(), revision };
  }
  if (act.kind === 'remove') {
    if (!prev.notes.some((n) => n.id === act.id)) return invalid();
    return { ...prev, revision, notes: prev.notes.filter((n) => n.id !== act.id) };
  }
  if (act.kind === 'plan' || act.kind === 'revisit') {
    const n = prev.notes.find((row) => row.id === act.id);
    if (!n || n.revisit?.result) return invalid();
    let revisit: Revisit | undefined;
    if (act.kind === 'plan') {
      if (typeof act.on !== 'boolean' || act.on === !!n.revisit) return invalid();
      if (act.on) revisit = { due: priorDate(today, -7) };
    } else {
      if (
        !n.revisit ||
        typeof act.text !== 'string' ||
        !act.text.trim() ||
        act.text.length > NOTE_LIMIT ||
        typeof act.view !== 'string' ||
        !Object.hasOwn(REVISIONS, act.view)
      )
        return invalid();
      revisit = { ...n.revisit, result: { date: today, view: act.view, text: act.text.trim() } };
    }
    return { ...prev, revision, notes: prev.notes.map((row) => (row.id === n.id ? { ...n, revisit } : row)) };
  }
  const key = act.key;
  if (!isTopic(key)) return invalid();
  if (act.kind === 'note') {
    if (typeof act.text !== 'string' || act.text.length > NOTE_LIMIT || !act.text.trim()) return invalid();
    const { mode, step, second } = act;
    if (second !== undefined && !validPair(key, second)) return invalid();
    if (!validContext(mode, step)) return invalid();
    const text = act.text.trim();
    if (
      prev.notes[0]?.key === key &&
      prev.notes[0].text === text &&
      prev.notes[0].step === step &&
      prev.notes[0].mode === mode &&
      prev.notes[0].second === second &&
      prev.notes[0].date === today
    )
      return prev;
    if (prev.notes.length >= 2000) throw new Error('札记已满，请先复制留存并整理旧记录。');
    return {
      ...prev,
      revision,
      notes: [{ id: revision, key, date: today, text, mode, step, second }, ...prev.notes],
    };
  }
  const lesson = lessonFor(key);
  const old = prev.records[key];
  const record: PracticeRecord = old
    ? { ...old }
    : { passed: 0, stage: 0, last: today, due: today, misses: 0, attempts: 0, retry: false, next: 0 };
  let again: boolean;
  if (act.kind === 'answer') {
    if (
      !lesson ||
      (act.step !== 0 && act.step !== 1) ||
      !Number.isInteger(act.answer) ||
      act.answer < 0 ||
      act.answer > 2
    )
      return invalid();
    if (record.passed !== 2 && act.step !== record.passed) return invalid();
    if (record.passed === 2 && act.step !== record.next) return invalid();
    again = act.answer !== 0;
    if (!again) {
      record.passed = act.step === 0 && record.passed === 0 ? 1 : 2;
      record.next = act.step === 0 ? 1 : 0;
    }
  } else if (act.kind === 'reflect') {
    if (lesson || typeof act.again !== 'boolean') return invalid();
    again = act.again;
    record.passed = 2;
  } else return invalid();
  record.attempts++;
  record.last = today;
  record.retry = again;
  if (again) {
    record.stage = 0;
    record.due = today;
    record.misses++;
  } else if (record.passed < 2) {
    record.due = today;
  } else if (!old || old.passed !== 2 || old.due <= today) {
    // Extra repeats before the due date should never move tomorrow's review a month away.
    record.stage =
      old && old.passed === 2 && !old.retry && old.last < today
        ? Math.min(old.stage + 1, STUDY_DAYS.length - 1)
        : 0;
    record.due = priorDate(today, -STUDY_DAYS[record.stage]);
  }
  return { ...prev, revision, records: { ...prev.records, [key]: record } };
}

function validContext(mode: unknown, step: unknown) {
  return (
    (mode === undefined ||
      mode === 'observe' ||
      mode === 'obstacle' ||
      mode === 'resource' ||
      mode === 'reverse') &&
    (step === undefined || step === 0 || step === 1)
  );
}
export function pendingNotes(info: StudyInfo) {
  return info.notes.filter((n) => n.revisit && !n.revisit.result && n.revisit.due <= info.date);
}
export function validStudy(value: unknown): value is StudyState {
  const s = value as StudyState;
  const date = (d: unknown) =>
    typeof d === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(d) &&
    Number.isFinite(Date.parse(d)) &&
    priorDate(d, 0) === d;
  const nat = (x: number) => Number.isSafeInteger(x) && x >= 0;
  return (
    !!s &&
    s.schema === 1 &&
    nat(s.revision) &&
    Array.isArray(s.notes) &&
    s.notes.length <= 2000 &&
    new Set(s.notes.map((n) => n?.id)).size === s.notes.length &&
    s.notes.every(
      (n) =>
        n &&
        nat(n.id) &&
        n.id <= s.revision &&
        isTopic(n.key) &&
        date(n.date) &&
        typeof n.text === 'string' &&
        !!n.text.trim() &&
        n.text.length <= NOTE_LIMIT &&
        validContext(n.mode, n.step) &&
        (n.second === undefined || validPair(n.key, n.second)) &&
        (n.revisit === undefined ||
          (!!n.revisit &&
            date(n.revisit.due) &&
            (n.revisit.result === undefined ||
              (!!n.revisit.result &&
                date(n.revisit.result.date) &&
                typeof n.revisit.result.view === 'string' &&
                Object.hasOwn(REVISIONS, n.revisit.result.view) &&
                typeof n.revisit.result.text === 'string' &&
                !!n.revisit.result.text.trim() &&
                n.revisit.result.text.length <= NOTE_LIMIT)))),
    ) &&
    !!s.records &&
    typeof s.records === 'object' &&
    !Array.isArray(s.records) &&
    Object.entries(s.records).every(
      ([k, r]) =>
        isTopic(k) &&
        r &&
        [0, 1, 2].includes(r.passed) &&
        [0, 1].includes(r.next) &&
        (r.passed === 2 || (!!lessonFor(k) && r.next === r.passed)) &&
        date(r.due) &&
        date(r.last) &&
        typeof r.retry === 'boolean' &&
        nat(r.stage) &&
        r.stage < STUDY_DAYS.length &&
        nat(r.misses) &&
        nat(r.attempts) &&
        r.misses <= r.attempts,
    )
  );
}
