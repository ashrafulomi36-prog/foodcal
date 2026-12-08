import { Platform } from 'react-native';
export const color = { forest: '#173D2E', ivory: '#FBF8EF', cream: '#F1EBDB', sage: '#9DB09A', charcoal: '#25282A', muted: '#5F665F', line: '#DDD6C3', saffron: '#C9962E' };
export const space = { xs: 4, s: 8, m: 16, l: 24, xl: 32 };
export const serif = Platform.select({ ios: 'Georgia', default: 'serif' });
