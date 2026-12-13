import { mkdirSync, writeFileSync, readFileSync, renameSync, unlinkSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import {
  changeStudy,
  validStudy,
  emptyStudy,
  type StudyState,
  type StudyAction,
  type StudyInfo,
} from './study.ts';

export const STUDY_FILE = 'daily-tarot-study.json';
/** A lesson is independent of today's draw. Every write checks the last seen revision. */
export class StudyStore {
  private memory = emptyStudy();
  constructor(private readonly dir?: string) {}
  private load(): StudyState {
    if (!this.dir) return this.memory;
    try {
      const data: unknown = JSON.parse(readFileSync(join(this.dir, STUDY_FILE), 'utf8'));
      if (validStudy(data)) return data;
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT') return emptyStudy();
    }
    throw new Error('无法读取学习进度，已保留原文件。');
  }
  read(date: string, request?: unknown): StudyInfo {
    const data = this.load();
    const snapshot = (s: StudyState) => structuredClone({ ...s, date, local: !!this.dir });
    if (request === undefined) return snapshot(data);
    const cmd = request as { revision: number; action: StudyAction };
    if (!cmd || cmd.revision !== data.revision) throw new Error('另一窗口已经更新了进度，请重新载入。');
    const next = changeStudy(data, cmd.action, date);
    if (next !== data) {
      if (!this.dir) this.memory = next;
      else {
        mkdirSync(this.dir, { recursive: true, mode: 0o700 });
        const tmp = join(this.dir, STUDY_FILE + '.' + randomUUID() + '.tmp');
        try {
          writeFileSync(tmp, JSON.stringify(next), { encoding: 'utf8', flag: 'wx', mode: 0o600 });
          renameSync(tmp, join(this.dir, STUDY_FILE));
        } finally {
          try {
            unlinkSync(tmp);
          } catch {
            /* Already renamed. */
          }
        }
      }
    }
    return snapshot(next);
  }
}
