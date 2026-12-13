import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { narrationText, type CoachTopic, type NarrationPart } from './study.ts';

/** WebKit in the nonpersistent overlay can expose an empty speech voice list.
 * Only synthesize text reconstructed from the bundled lessons. No user strings or file paths. */
export class Narration {
  private active?: AbortController;
  stop() {
    this.active?.abort();
    this.active = undefined;
  }
  async audio(req: unknown) {
    if (process.platform !== 'darwin') return null;
    const { topic, part } = req as { topic: CoachTopic; part: NarrationPart };
    const line = narrationText(topic, part);
    if (this.active) throw new Error('设备正在准备语音，请稍后重试。');
    const active = new AbortController();
    this.active = active;
    let dir: string | undefined;
    try {
      dir = await mkdtemp(join(tmpdir(), 'daily-tarot-speech-'));
      const wav = join(dir, 'lesson.wav');
      await promisify(execFile)(
        '/usr/bin/say',
        ['-v', 'Tingting', '-r', '185', '-o', wav, '--data-format=LEI16@22050', line],
        { signal: active.signal, timeout: 18000, maxBuffer: 8192 },
      );
      const file = await readFile(wav);
      if (file.length <= 4096 || file.length > 4000000 || file.toString('ascii', 0, 4) !== 'RIFF')
        return null;
      return file.toString('base64');
    } finally {
      if (this.active === active) this.active = undefined;
      if (dir) await rm(dir, { recursive: true, force: true });
    }
  }
}
