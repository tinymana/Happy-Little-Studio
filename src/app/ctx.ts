/** Shared handles, so UI modules do not import each other in circles. */
import type { Stage } from './stage';
import type { Session, PaintingMeta, Mode } from './session';
import type { Broadcast } from './broadcast';
import type { Career, Planned } from '../career/career';
import type { Episode } from '../recording/recorder';
export interface StartOpts { name?: string; format?: string; ground?: string; coat?: string | null; mode: Mode; lesson?: string; theme?: string; tag?: string; daily?: string; suggest?: string[]; letter?: string; dedicate?: string; }
export interface App {
  stage: Stage; session: Session; live: Broadcast; career: Career | null; art: HTMLImageElement; logo: HTMLImageElement; plan: { letter?: string; dedicate?: string; suggest?: string[]; tag?: string };
  title(): void; start(o: StartOpts): Promise<void>; openPainting(id: string): Promise<void>; saveCareer(): Promise<void>; refreshStudio(): Promise<void>; ambience(): void;
  replay(id: string): Promise<void>; playEpisode(e: Episode): void; setupPainting(o: StartOpts): void; customize(back: () => void): void; walk(back: () => void): void; finishPainting(): Promise<void>; careerDesk(): void; planned?: Planned;
}
export const app = {} as App;
export type { PaintingMeta };
