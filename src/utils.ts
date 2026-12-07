/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ALLOWED_IMAGE_MIME_TYPES } from '../shared/constants';
import type { ExportFormat, ExportSettings } from './types';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatMimeShort(mimeType: string): string {
  if (mimeType === 'image/png') return 'PNG';
  if (mimeType === 'image/webp') return 'WebP';
  return 'JPEG';
}

export function getExtensionFromMime(mimeType: string): string {
  if (mimeType === 'image/png') return 'png';
  if (mimeType === 'image/webp') return 'webp';
  return 'jpg';
}

export function getExportMimeType(format: ExportFormat): string {
  switch (format) {
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'jpg':
      return 'image/jpeg';
  }
}

export function sanitizeImageMime(mimeType: string): string {
  return ALLOWED_IMAGE_MIME_TYPES.has(mimeType) ? mimeType : 'image/png';
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to decode image for export.'));
    img.src = src;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

export async function transcodeBase64Image(
  base64: string,
  sourceMimeType: string,
  settings: ExportSettings
): Promise<Blob | null> {
  const safeSourceMime = sanitizeImageMime(sourceMimeType);
  const targetMime = getExportMimeType(settings.format);
  const dataUrl = `data:${safeSourceMime};base64,${base64}`;

  const img = await loadImage(dataUrl);
  const width = img.naturalWidth || img.width;
  const height = img.naturalHeight || img.height;
  if (!width || !height) return null;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  if (targetMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(img, 0, 0, width, height);

  const clampedQuality = Math.max(0.1, Math.min(1, settings.quality / 100));
  return canvasToBlob(
    canvas,
    targetMime,
    settings.format === 'png' ? undefined : clampedQuality
  );
}

export async function triggerDownload(
  base64: string,
  sourceMimeType: string,
  market: string,
  settings: ExportSettings
): Promise<void> {
  const safeSourceMime = sanitizeImageMime(sourceMimeType);
  const slug = market.toLowerCase().replace(/\s+/g, '_');

  try {
    const blob = await transcodeBase64Image(base64, safeSourceMime, settings);
    if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `localized_ad_${slug}.${settings.format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
  } catch {
    // Fall back to direct source download if canvas transcoding fails
  }

  const ext = getExtensionFromMime(safeSourceMime);
  const a = document.createElement('a');
  a.href = `data:${safeSourceMime};base64,${base64}`;
  a.download = `localized_ad_${slug}.${ext}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
