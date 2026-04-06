/**
 * TypeScript types for structured message parts.
 *
 * These mirror the Rust types in distri-channel-formats/src/types.rs.
 * Agents produce these via tool calls (render_card, render_table, etc.)
 * and the web UI renders them as interactive React components.
 */

export interface ActionButton {
  id: string;
  label: string;
  value: string;
}

export interface GalleryItem {
  image_url: string;
  caption?: string;
}

// Discriminated union for structured message parts
export type MessagePart =
  | { type: 'text'; body: string }
  | {
      type: 'card';
      title: string;
      subtitle?: string;
      image_url?: string;
      body: string;
      actions: ActionButton[];
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
      caption?: string;
    }
  | {
      type: 'gallery';
      items: GalleryItem[];
    }
  | {
      type: 'action_buttons';
      prompt: string;
      buttons: ActionButton[];
    };

// Tool names (must match Rust constants in types.rs)
export const RENDER_CARD_TOOL = 'render_card';
export const RENDER_TABLE_TOOL = 'render_table';
export const RENDER_GALLERY_TOOL = 'render_gallery';
