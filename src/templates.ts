/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { AspectRatioValue } from '../shared/constants';

export type TemplatePlatform = 'Instagram' | 'Facebook' | 'LinkedIn' | 'X' | 'Display';
export type TemplatePlacement = 'Story' | 'Banner' | 'Card';

export interface MarketingTemplate {
  id: string;
  platform: TemplatePlatform;
  name: string;
  placement: TemplatePlacement;
  widthPx: number;
  heightPx: number;
  aspectRatio: AspectRatioValue;
  description: string;
}

export const TEMPLATE_PLATFORMS: ReadonlyArray<'all' | TemplatePlatform> = [
  'all',
  'Instagram',
  'Facebook',
  'LinkedIn',
  'X',
  'Display',
];

export const MARKETING_TEMPLATES: readonly MarketingTemplate[] = [
  {
    id: 'ig-story',
    platform: 'Instagram',
    name: 'Instagram Story & Reel',
    placement: 'Story',
    widthPx: 1080,
    heightPx: 1920,
    aspectRatio: '9:16',
    description: 'Full-screen vertical creative for Stories and Reels placements.',
  },
  {
    id: 'ig-square-card',
    platform: 'Instagram',
    name: 'Instagram Feed Square',
    placement: 'Card',
    widthPx: 1080,
    heightPx: 1080,
    aspectRatio: '1:1',
    description: 'Standard square post and multi-slide carousel card.',
  },
  {
    id: 'ig-portrait-card',
    platform: 'Instagram',
    name: 'Instagram Portrait Card',
    placement: 'Card',
    widthPx: 1080,
    heightPx: 1440,
    aspectRatio: '3:4',
    description: 'High-visibility vertical feed card for mobile scrolling.',
  },
  {
    id: 'fb-feed-banner',
    platform: 'Facebook',
    name: 'Facebook Feed Banner',
    placement: 'Banner',
    widthPx: 1200,
    heightPx: 675,
    aspectRatio: '16:9',
    description: 'Wide link-share banner and sponsored desktop feed placement.',
  },
  {
    id: 'fb-square-card',
    platform: 'Facebook',
    name: 'Facebook Carousel Card',
    placement: 'Card',
    widthPx: 1080,
    heightPx: 1080,
    aspectRatio: '1:1',
    description: 'Balanced square ad unit for feed and marketplace carousels.',
  },
  {
    id: 'fb-story',
    platform: 'Facebook',
    name: 'Facebook Story Ad',
    placement: 'Story',
    widthPx: 1080,
    heightPx: 1920,
    aspectRatio: '9:16',
    description: 'Edge-to-edge mobile vertical story creative.',
  },
  {
    id: 'li-sponsored-banner',
    platform: 'LinkedIn',
    name: 'LinkedIn Sponsored Banner',
    placement: 'Banner',
    widthPx: 1200,
    heightPx: 675,
    aspectRatio: '16:9',
    description: 'Landscape B2B single-image ad and article header.',
  },
  {
    id: 'li-square-card',
    platform: 'LinkedIn',
    name: 'LinkedIn Square Card',
    placement: 'Card',
    widthPx: 1200,
    heightPx: 1200,
    aspectRatio: '1:1',
    description: 'High-clarity square card for sponsored feed and carousels.',
  },
  {
    id: 'li-vertical-card',
    platform: 'LinkedIn',
    name: 'LinkedIn Vertical Portrait',
    placement: 'Card',
    widthPx: 1080,
    heightPx: 1440,
    aspectRatio: '3:4',
    description: 'Tall portrait unit optimized for mobile LinkedIn feeds.',
  },
  {
    id: 'x-instream-banner',
    platform: 'X',
    name: 'X In-Stream Banner',
    placement: 'Banner',
    widthPx: 1600,
    heightPx: 900,
    aspectRatio: '16:9',
    description: 'Widescreen timeline card for product launches and links.',
  },
  {
    id: 'x-square-card',
    platform: 'X',
    name: 'X Square Promo Card',
    placement: 'Card',
    widthPx: 1080,
    heightPx: 1080,
    aspectRatio: '1:1',
    description: 'Compact square card for app installs and product highlights.',
  },
  {
    id: 'x-portrait-card',
    platform: 'X',
    name: 'X Vertical Card',
    placement: 'Card',
    widthPx: 1080,
    heightPx: 1440,
    aspectRatio: '3:4',
    description: 'Vertical timeline creative for higher mobile screen share.',
  },
  {
    id: 'display-widescreen-banner',
    platform: 'Display',
    name: 'YouTube & Hero Banner',
    placement: 'Banner',
    widthPx: 1920,
    heightPx: 1080,
    aspectRatio: '16:9',
    description: 'Full HD widescreen banner for video end-cards and hero slots.',
  },
  {
    id: 'display-editorial-card',
    platform: 'Display',
    name: 'Editorial Display Card',
    placement: 'Card',
    widthPx: 1600,
    heightPx: 1200,
    aspectRatio: '4:3',
    description: 'Classic 4:3 display card for native networks and tablet placements.',
  },
];
