/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { icons } from '../icons';
import {
  MARKETING_TEMPLATES,
  TEMPLATE_PLATFORMS,
  type MarketingTemplate,
} from '../templates';
import type { TemplatePlatformFilter } from '../types';
import { escapeHtml } from '../utils';

export interface TemplateGalleryProps {
  selectedTemplateId: string | null;
  platformFilter: TemplatePlatformFilter;
  onSelectTemplate: (template: MarketingTemplate) => void;
  onFilterPlatform: (platform: TemplatePlatformFilter) => void;
  onClearTemplate: () => void;
}

export function renderTemplateGallery(
  container: HTMLElement,
  props: TemplateGalleryProps
): void {
  const {
    selectedTemplateId,
    platformFilter,
    onSelectTemplate,
    onFilterPlatform,
    onClearTemplate,
  } = props;

  const activeTemplate =
    MARKETING_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? null;

  const visibleTemplates =
    platformFilter === 'all'
      ? MARKETING_TEMPLATES
      : MARKETING_TEMPLATES.filter((t) => t.platform === platformFilter);

  container.innerHTML = `
    <div class="max-w-6xl mx-auto space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="space-y-1">
          <h2 class="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Template Gallery
          </h2>
          <p class="text-sm text-[var(--text-secondary)]">
            Pick a social or display placement to pre-fill your output framing and aspect ratio.
          </p>
        </div>

        ${
          activeTemplate
            ? `<div class="flex items-center gap-3 text-xs text-[var(--text-secondary)] shrink-0">
                <span class="font-medium text-[var(--accent)]">
                  Active: ${escapeHtml(activeTemplate.name)}
                </span>
                <span aria-hidden="true">·</span>
                <span class="font-mono-tabular text-[var(--text-muted)]">
                  ${activeTemplate.widthPx}×${activeTemplate.heightPx} (${activeTemplate.aspectRatio})
                </span>
                <button
                  id="clear-template-preset-btn"
                  type="button"
                  class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-2 transition-colors whitespace-nowrap"
                >
                  Clear
                </button>
              </div>`
            : ''
        }
      </div>

      <div
        class="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
        role="tablist"
        aria-label="Filter templates by platform"
      >
        ${TEMPLATE_PLATFORMS.map((platform) => {
          const active = platformFilter === platform;
          const count =
            platform === 'all'
              ? MARKETING_TEMPLATES.length
              : MARKETING_TEMPLATES.filter((t) => t.platform === platform).length;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${active}"
              data-template-platform="${platform}"
              class="h-8 px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                active
                  ? 'bg-[var(--bg-well)] text-[var(--text-primary)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }"
            >
              ${
                platform !== 'all'
                  ? `<span class="${active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'} flex items-center">${icons.platformIcon(platform, 'w-3.5 h-3.5')}</span>`
                  : ''
              }
              <span>${platform === 'all' ? 'All Platforms' : escapeHtml(platform)}</span>
              <span class="font-mono-tabular text-[11px] text-[var(--text-muted)]">${count}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        ${visibleTemplates
          .map((tpl) => {
            const isSelected = tpl.id === selectedTemplateId;
            return `
              <button
                type="button"
                data-template-id="${escapeHtml(tpl.id)}"
                aria-pressed="${isSelected}"
                class="animate-card-enter text-left rounded-xl border p-4 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-well)]/40'
                }"
              >
                <div class="space-y-3 w-full">
                  <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2 text-xs text-[var(--text-secondary)] min-w-0">
                      <span class="${isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'} flex items-center shrink-0">
                        ${icons.platformIcon(tpl.platform, 'w-4 h-4')}
                      </span>
                      <span class="font-medium truncate">${escapeHtml(tpl.platform)}</span>
                      <span aria-hidden="true" class="text-[var(--text-muted)]">·</span>
                      <span class="text-[var(--text-muted)] whitespace-nowrap">${escapeHtml(tpl.placement)}</span>
                    </div>

                    <div class="flex items-center gap-1.5 shrink-0 ${
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                    }">
                      ${icons.aspectRatioFrame(tpl.aspectRatio, 'w-5 h-5')}
                      ${isSelected ? icons.checkCircle('w-4 h-4') : ''}
                    </div>
                  </div>

                  <div class="space-y-1">
                    <h3 class="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                      ${escapeHtml(tpl.name)}
                    </h3>
                    <p class="text-xs text-[var(--text-secondary)] leading-relaxed">
                      ${escapeHtml(tpl.description)}
                    </p>
                  </div>
                </div>

                <div class="pt-3 border-t border-[var(--border-subtle)] w-full flex items-center justify-between gap-2 text-xs">
                  <span class="font-mono-tabular text-[var(--text-primary)] font-medium">
                    ${tpl.widthPx} × ${tpl.heightPx} px
                  </span>
                  <span class="font-mono-tabular ${
                    isSelected ? 'text-[var(--accent)] font-semibold' : 'text-[var(--text-muted)]'
                  }">
                    ${tpl.aspectRatio}
                  </span>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
    </div>
  `;

  container.querySelector('#clear-template-preset-btn')?.addEventListener('click', () => {
    onClearTemplate();
  });

  container.querySelectorAll<HTMLButtonElement>('button[data-template-platform]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const platform = btn.dataset.templatePlatform as TemplatePlatformFilter | undefined;
      if (platform) onFilterPlatform(platform);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('button[data-template-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tpl = MARKETING_TEMPLATES.find((t) => t.id === btn.dataset.templateId);
      if (tpl) onSelectTemplate(tpl);
    });
  });
}
