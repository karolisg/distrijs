import React from 'react';
import type { UiToolProps } from '../../types';

/**
 * Renders a gallery of images with optional captions.
 *
 * Agent tool input shape:
 * { items: [{ image_url: string, caption?: string }] }
 */
export function GalleryComponent({
  toolCall,
  completeTool,
}: UiToolProps): React.ReactNode {
  const input = toolCall.input as Record<string, unknown>;
  const items =
    (input.items as Array<{ image_url: string; caption?: string }>) || [];

  // Auto-complete: galleries are display-only.
  React.useEffect(() => {
    completeTool({
      tool_call_id: toolCall.tool_call_id,
      tool_name: toolCall.tool_name,
      parts: [{ part_type: 'data', data: { rendered: true } }],
    });
  }, [toolCall.tool_call_id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (items.length === 0) {
    return (
      <p className="text-sm text-muted-foreground my-2">
        (Empty gallery)
      </p>
    );
  }

  return (
    <div className="my-2 grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-lg">
      {items.map((item, i) => (
        <div key={i} className="rounded-md overflow-hidden border border-border">
          <img
            src={item.image_url}
            alt={item.caption || `Image ${i + 1}`}
            className="w-full h-32 object-cover"
          />
          {item.caption && (
            <p className="px-2 py-1 text-xs text-muted-foreground truncate">
              {item.caption}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
