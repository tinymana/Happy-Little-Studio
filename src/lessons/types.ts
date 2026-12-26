import type { Painter } from './brushwork';
import type { ToolId } from '../paint/tools';
import type { Recipe } from './hand';
export interface LessonStep { title: string; how: string; tip?: string; tool: ToolId; mix: { name: string; r: Record<string, number> }; paint: (h: Painter) => void; }
export interface Lesson { id: string; title: string; level: 1 | 2 | 3; blurb: string; ground: 'white' | 'black' | 'grey' | 'linen'; coat?: 'liquidWhite' | 'liquidBlack' | 'liquidClear'; tags: string[]; seed: number; steps: LessonStep[]; }
export type { Recipe };
