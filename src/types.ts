/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { AspectRatioValue } from '../shared/constants';
import type { TemplatePlatform } from './templates';

export type ThemeMode = 'light' | 'dark';
export type ResultFilter = 'all' | 'ready' | 'pending' | 'failed';
export type ViewMode = 'grid' | 'list';
export type WorkspaceTab = 'templates' | 'studio';
export type TemplatePlatformFilter = 'all' | TemplatePlatform;
export type ExportFormat = 'png' | 'webp' | 'jpg';

export interface ExportSettings {
  format: ExportFormat;
  quality: number;
}

export interface UploadedImage {
  data: string;
  mimeType: string;
  name: string;
  sizeBytes: number;
  width: number;
  height: number;
}

export interface MarketResult {
  market: string;
  loading: boolean;
  image: string | null;
  mimeType: string;
  error: string | null;
  durationMs: number | null;
}

export interface AppState {
  theme: ThemeMode;
  workspaceTab: WorkspaceTab;
  selectedTemplateId: string | null;
  templatePlatform: TemplatePlatformFilter;
  uploadedReference: UploadedImage | null;
  uploadError: string | null;
  isDragging: boolean;
  selectedMarkets: string[];
  aspectRatio: AspectRatioValue;
  exportSettings: ExportSettings;
  countrySearch: string;
  showCountryDropdown: boolean;
  activeCountryIndex: number;
  results: MarketResult[];
  isGenerating: boolean;
  generationStartedAt: number | null;
  elapsedSeconds: number;
  filter: ResultFilter;
  viewMode: ViewMode;
  inspectMarket: string | null;
  splitPercent: number;
}
