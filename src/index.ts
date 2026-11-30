/** 包入口：默认导出 `WorldDefinition`，加载器按 `cortico.kind === 'world'` 认它。 */
import { DAILY_TAROT } from './definition.ts';

export default DAILY_TAROT;
export { DAILY_TAROT };
export type { DailyTarotConfigSection } from './config.ts';
