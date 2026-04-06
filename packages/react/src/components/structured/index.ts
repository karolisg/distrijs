/**
 * Structured content components and tool factories.
 *
 * These components render rich structured content (cards, tables, galleries)
 * produced by agents via tool calls. Register them as DistriUiTools alongside
 * the existing ask_follow_up tool.
 *
 * Usage:
 * ```tsx
 * import { createRenderCardTool, createRenderTableTool, createRenderGalleryTool } from '@distri/react';
 *
 * const tools = [
 *   createAskFollowUpTool(),
 *   createRenderCardTool(),
 *   createRenderTableTool(),
 *   createRenderGalleryTool(),
 * ];
 * ```
 */

export { CardComponent } from './CardComponent';
export { TableComponent } from './TableComponent';
export { GalleryComponent } from './GalleryComponent';
export type { MessagePart, ActionButton, GalleryItem } from './types';
export {
  RENDER_CARD_TOOL,
  RENDER_TABLE_TOOL,
  RENDER_GALLERY_TOOL,
} from './types';

import type { DistriUiTool } from '../../types';
import { CardComponent } from './CardComponent';
import { TableComponent } from './TableComponent';
import { GalleryComponent } from './GalleryComponent';
import {
  RENDER_CARD_TOOL,
  RENDER_TABLE_TOOL,
  RENDER_GALLERY_TOOL,
} from './types';

/**
 * Create a render_card tool for displaying structured cards.
 */
export function createRenderCardTool(): DistriUiTool {
  return {
    type: 'ui',
    name: RENDER_CARD_TOOL,
    description:
      'Render a structured card with title, optional image, body text, and action buttons.',
    isExternal: false,
    parameters: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Card title' },
        subtitle: { type: 'string', description: 'Optional subtitle' },
        image_url: { type: 'string', description: 'Optional image URL' },
        body: { type: 'string', description: 'Card body text' },
        actions: {
          type: 'array',
          description: 'Action buttons',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              label: { type: 'string' },
              value: { type: 'string' },
            },
            required: ['id', 'label', 'value'],
          },
        },
      },
      required: ['title', 'body'],
    },
    component: CardComponent,
  };
}

/**
 * Create a render_table tool for displaying data tables.
 */
export function createRenderTableTool(): DistriUiTool {
  return {
    type: 'ui',
    name: RENDER_TABLE_TOOL,
    description:
      'Render a data table with headers and rows.',
    isExternal: false,
    parameters: {
      type: 'object',
      properties: {
        headers: {
          type: 'array',
          items: { type: 'string' },
          description: 'Column headers',
        },
        rows: {
          type: 'array',
          items: {
            type: 'array',
            items: { type: 'string' },
          },
          description: 'Table rows (array of arrays)',
        },
        caption: { type: 'string', description: 'Optional table caption' },
      },
      required: ['headers', 'rows'],
    },
    component: TableComponent,
  };
}

/**
 * Create a render_gallery tool for displaying image galleries.
 */
export function createRenderGalleryTool(): DistriUiTool {
  return {
    type: 'ui',
    name: RENDER_GALLERY_TOOL,
    description:
      'Render a gallery of images with optional captions.',
    isExternal: false,
    parameters: {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          description: 'Gallery items',
          items: {
            type: 'object',
            properties: {
              image_url: { type: 'string' },
              caption: { type: 'string' },
            },
            required: ['image_url'],
          },
        },
      },
      required: ['items'],
    },
    component: GalleryComponent,
  };
}

/**
 * Create all structured content tools at once.
 */
export function createStructuredContentTools(): DistriUiTool[] {
  return [
    createRenderCardTool(),
    createRenderTableTool(),
    createRenderGalleryTool(),
  ];
}
