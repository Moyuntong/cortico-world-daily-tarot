import { NOTE_LIMIT, narrationText, topicOf, type CoachTopic, type NarrationPart } from '../study.ts';
import { button, el, icon, label, toggle, type View } from './ui.ts';

// Optional, user-initiated device reading. Never forward any text to an online voice.
export class Reader {
  private current?: { stop: () => void; button: HTMLButtonElement };
  constructor(private readonly view: View) {}
  stop() {
    const current = this.current;
    this.current = undefined;
    current?.stop();
  }
  control(topic: CoachTopic, part: NarrationPart) {
    const shell = el('div', 'dt-reader');
    const state = el('small');
    state.setAttribute('role', 'status');
    const name = part === 'hint' ? '听提示' : '本机朗读';
    const play = button(name, 'dt-link', 'voice', () => {
      const same = this.current?.button === play;
      this.stop();
      if (same) return;
      const synth = window.speechSynthesis;
      const voices = synth?.getVoices() ?? [];
      const voice =
        voices.find((v) => v.localService && /^(zh[-_]CN|cmn)/i.test(v.lang)) ??
        voices.find((v) => v.localService && /^zh/i.test(v.lang));
      let cancel = () => {};
      const reset = () => {
        label(play, name, 'voice');
        state.textContent = '';
      };
      const handle = {
        button: play,
        stop: () => {
          cancel();
          reset();
        },
      };
      const done = (failed = false) => {
        if (this.current !== handle) return;
        this.current = undefined;
        reset();
        if (failed) state.textContent = '暂无可用的本机中文语音，可直接阅读文字。';
      };
      this.current = handle;
      label(play, '停止朗读', 'stop');
      state.textContent = '';
      const fromDevice = async () => {
        let audio: AudioContext | undefined;
        try {
          audio = new AudioContext();
          const ctx = audio;
          cancel = () => {
            void ctx.close().catch(() => {});
          };
          void ctx.resume().catch(() => {});
          state.textContent = '正在准备本机语音…';
          const base64 = await this.view.ctx.invoke<string | null>('narrate', [{ topic, part }]);
          if (this.current !== handle) return;
          if (!base64) throw new Error('Missing audio');
          const binary = atob(base64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i);
          const buffer = await ctx.decodeAudioData(bytes.buffer);
          if (this.current !== handle) return;
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(ctx.destination);
          source.onended = () => {
            void ctx.close().catch(() => {});
            done();
          };
          state.textContent = '';
          source.start();
          if (ctx.state === 'suspended') {
            state.textContent = '请再点一次播放';
            label(play, '播放语音', 'voice');
            const resume = (e: MouseEvent) => {
              if (this.current !== handle) return;
              e.stopImmediatePropagation();
              state.textContent = '';
              label(play, '停止朗读', 'stop');
              void ctx.resume().catch(() => {
                cancel();
                done(true);
              });
            };
            play.addEventListener('click', resume, { capture: true, once: true });
          }
        } catch {
          if (audio && audio.state !== 'closed') void audio.close().catch(() => {});
          done(true);
        }
      };
      if (!voice || typeof SpeechSynthesisUtterance === 'undefined') {
        void fromDevice();
        return;
      }
      if (synth.speaking || synth.pending) {
        done();
        state.textContent = '设备正在朗读，请稍后再试。';
        return;
      }
      const utterance = new SpeechSynthesisUtterance(narrationText(topic, part));
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 0.91;
      cancel = () => synth.cancel();
      utterance.onend = () => done();
      utterance.onerror = () => {
        if (this.current === handle) void fromDevice();
      };
      try {
        synth.speak(utterance);
      } catch {
        void fromDevice();
      }
    });
    shell.append(play, state);
    window.speechSynthesis?.getVoices();
    return shell;
  }
}
export function inviteCoach(
  v: View,
  topic: CoachTopic,
  answer: string,
  received: (question: string) => void,
) {
  const { card, question } = topicOf(topic);
  const body = el('div', 'dt-scroll dt-coach');
  const preview = el('div', 'dt-letter');
  preview.append(
    el('small', 'dt-kicker', '即将发到 Coo 主聊天'),
    el('h4', null, card.nameZh),
    el('p', null, question),
  );
  const extra = el('p', 'dt-quote');
  extra.hidden = true;
  preview.append(extra);
  const status = el('p', 'dt-coach-status');
  status.setAttribute('role', 'status');
  const row = el('div', 'dt-study-row');
  const send = button('发送，请 Coo 追问', 'dt-main', 'arrow', () => void submit());
  const back = button('返回练习', 'dt-quiet', 'back', () => v.modal.back());
  const choice = toggle('仅这一次附上我的回答', false, () => {
    include = !include;
    choice.setAttribute('aria-checked', String(include));
    edit.hidden = extra.hidden = !include;
    reflect();
  });
  const edit = el('textarea');
  edit.maxLength = NOTE_LIMIT;
  edit.rows = 3;
  edit.value = answer.trim();
  edit.hidden = true;
  edit.placeholder = '只写你希望这次分享的内容';
  edit.setAttribute('aria-label', '本次分享的回答');
  edit.oninput = reflect;
  function reflect() {
    extra.textContent = '我的回答  ' + edit.value.trim();
    send.disabled = include && !edit.value.trim();
  }
  let include = false,
    live = true,
    stop: (() => void) | undefined,
    busy = false;
  const tips = el(
    'p',
    'dt-tips',
    '只发送上面预览的内容。Coo 会在主聊天回应，声音沿用桌宠的语音设置。已发送的内容可能保留在聊天中。',
  );
  body.append(preview, choice, edit, tips, status, row);
  row.append(send, back);
  async function submit() {
    if (busy || !live || send.disabled) return;
    busy = true;
    const request = {
      topic,
      confirmed: true,
      ...(include ? { attach: true, answer: edit.value.trim() } : {}),
    };
    choice.disabled = edit.disabled = send.disabled = true;
    status.textContent = '正在送出这道题…';
    try {
      const { round } = await v.ctx.invoke<{ round: string }>('coach', [request]);
      if (!live) return;
      status.textContent = '已邀请 Coo。可以回去先读图，稍后在主聊天听追问。';
      send.hidden = true;
      let pending = false,
        cycles = 0;
      const poll = async () => {
        if (!live || pending || v.ctx.signal.aborted) return;
        pending = true;
        try {
          const reply = await v.ctx.invoke<{ state: string; line?: string }>('coached', [round]);
          if (!live) return;
          if (reply.line) {
            stop?.();
            received(reply.line);
            status.replaceChildren(
              icon('voice'),
              el('strong', null, 'Coo 的追问'),
              el('span', null, reply.line),
            );
            return;
          }
          if (reply.state === 'ended' || ++cycles >= 100) {
            stop?.();
            status.textContent = '暂时没有收到追问。可以在主聊天查看，或回到本页先看示范。';
          }
        } catch {
          stop?.();
          status.textContent = '文字同步中断，请查看主聊天。';
        } finally {
          pending = false;
        }
      };
      stop = v.ctx.every(() => void poll(), 1000);
      void poll();
    } catch {
      busy = false;
      status.textContent = '暂时无法发出。若上一轮还在等待，请过一会儿再试。';
      choice.disabled = edit.disabled = send.disabled = false;
    }
  }
  v.modal.show('请 Coo 陪练', body, 'normal', () => {
    live = false;
    stop?.();
  });
}
