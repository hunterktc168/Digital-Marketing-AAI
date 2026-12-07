/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ExportFormat, ExportSettings } from '../types';

export interface ExportSettingsProps {
  settings: ExportSettings;
  onChange: (next: ExportSettings, options?: { liveRangeOnly?: boolean }) => void;
}

const FORMAT_OPTIONS: ReadonlyArray<{ id: ExportFormat; label: string; hint: string }> = [
  { id: 'png', label: 'PNG', hint: 'Lossless' },
  { id: 'webp', label: 'WebP', hint: 'Modern web' },
  { id: 'jpg', label: 'JPG', hint: 'Compact' },
];

const QUALITY_PRESETS: ReadonlyArray<{ label: string; value: number }> = [
  { label: 'Compact', value: 70 },
  { label: 'Balanced', value: 85 },
  { label: 'High', value: 95 },
];

export function renderExportSettings(
  container: HTMLElement,
  props: ExportSettingsProps
): void {
  const { settings, onChange } = props;
  const isLossless = settings.format === 'png';

  container.innerHTML = `
    <div class="flex items-center justify-between gap-2 mb-3">
      <h2 id="heading-export" class="text-sm font-semibold text-[var(--text-primary)]">
        4. Export Settings
      </h2>
      <span id="export-summary-label" class="font-mono-tabular text-xs text-[var(--text-muted)]">
        ${settings.format.toUpperCase()} · ${isLossless ? 'Lossless' : `${settings.quality}%`}
      </span>
    </div>

    <div class="space-y-3">
      <div class="grid grid-cols-3 gap-2" role="group" aria-label="Export file format">
        ${FORMAT_OPTIONS.map((opt) => {
          const active = settings.format === opt.id;
          return `
            <button
              type="button"
              data-export-format="${opt.id}"
              aria-pressed="${active}"
              class="py-2 px-3 rounded-lg border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-well)]/70 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }"
            >
              <div class="font-mono-tabular text-xs font-semibold leading-tight">${opt.label}</div>
              <div class="text-[11px] ${
                active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
              } mt-0.5 whitespace-nowrap">${opt.hint}</div>
            </button>
          `;
        }).join('')}
      </div>

      ${
        isLossless
          ? `<div class="px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-well)]/60 flex items-center justify-between gap-3 text-xs">
              <span class="text-[var(--text-secondary)]">Compression</span>
              <span class="font-mono-tabular text-[var(--text-primary)] font-medium">Lossless · Full fidelity</span>
            </div>`
          : `<div class="p-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-well)]/60 space-y-2.5">
              <div class="flex items-center justify-between gap-2 text-xs">
                <label for="export-quality-range" class="font-medium text-[var(--text-secondary)]">
                  Compression Quality
                </label>
                <span id="export-quality-value" class="font-mono-tabular font-semibold text-[var(--text-primary)]">
                  ${settings.quality}%
                </span>
              </div>

              <input
                id="export-quality-range"
                type="range"
                min="10"
                max="100"
                step="5"
                value="${settings.quality}"
                aria-label="Export compression quality percentage"
                class="w-full accent-[var(--accent)] cursor-pointer"
              />

              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1.5" role="group" aria-label="Compression presets">
                  ${QUALITY_PRESETS.map((preset) => {
                    const active = settings.quality === preset.value;
                    return `
                      <button
                        type="button"
                        data-quality-preset="${preset.value}"
                        aria-pressed="${active}"
                        class="h-7 px-2.5 rounded-md border text-[11px] font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }"
                      >
                        ${preset.label} ${preset.value}%
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>`
      }
    </div>
  `;

  container.querySelectorAll<HTMLButtonElement>('button[data-export-format]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const format = btn.dataset.exportFormat as ExportFormat | undefined;
      if (format && format !== settings.format) {
        onChange({ ...settings, format });
      }
    });
  });

  const range = container.querySelector<HTMLInputElement>('#export-quality-range');
  range?.addEventListener('input', () => {
    const val = Number(range.value);
    const valueEl = container.querySelector('#export-quality-value');
    const summaryEl = container.querySelector('#export-summary-label');
    if (valueEl) valueEl.textContent = `${val}%`;
    if (summaryEl) summaryEl.textContent = `${settings.format.toUpperCase()} · ${val}%`;
    container.querySelectorAll<HTMLButtonElement>('button[data-quality-preset]').forEach((btn) => {
      const presetVal = Number(btn.dataset.qualityPreset);
      const isMatch = presetVal === val;
      btn.setAttribute('aria-pressed', String(isMatch));
      btn.className = `h-7 px-2.5 rounded-md border text-[11px] font-medium whitespace-nowrap transition-colors ${
        isMatch
          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
      }`;
    });
    onChange({ ...settings, quality: val }, { liveRangeOnly: true });
  });

  container.querySelectorAll<HTMLButtonElement>('button[data-quality-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.dataset.qualityPreset);
      if (!Number.isNaN(val)) {
        onChange({ ...settings, quality: val });
      }
    });
  });
}
