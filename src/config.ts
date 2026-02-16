import contentData from './content/content.json';
import themeData from './content/theme.json';
import type { ContentConfig } from './types/content.ts';
import type { ThemeConfig } from './types/theme.ts';

export const content: ContentConfig = contentData as unknown as ContentConfig;
export const themeConfig: ThemeConfig = themeData as unknown as ThemeConfig;
