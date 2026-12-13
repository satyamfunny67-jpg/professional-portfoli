import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google';

// Fonts for the v2 home and navbar. Each element that uses v2 styles gets these classes.
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const v2FontClass = `${display.variable} ${body.variable} ${mono.variable}`;
