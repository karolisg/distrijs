import React from 'react';
import type { UiToolProps } from '../../types';
import { Button } from '../ui/button';

/**
 * Renders a structured card with title, optional image/subtitle, body, and action buttons.
 *
 * Agent tool input shape:
 * { type: 'card', title, subtitle?, image_url?, body, actions: [{ id, label, value }] }
 */
export function CardComponent({
  toolCall,
  toolCallState,
  completeTool,
}: UiToolProps): React.ReactNode {
  const input = toolCall.input as Record<string, unknown>;
  const title = (input.title as string) || '';
  const subtitle = input.subtitle as string | undefined;
  const imageUrl = input.image_url as string | undefined;
  const body = (input.body as string) || '';
  const actions = (input.actions as Array<{ id: string; label: string; value: string }>) || [];
  const isCompleted = toolCallState?.status === 'completed';

  const handleAction = (action: { id: string; label: string; value: string }) => {
    if (isCompleted) return;
    completeTool({
      tool_call_id: toolCall.tool_call_id,
      tool_name: toolCall.tool_name,
      parts: [{ part_type: 'data', data: { action_id: action.id, value: action.value } }],
    });
  };

  return (
    <div className="rounded-md border border-border overflow-hidden my-2 max-w-md">
      {imageUrl && (
        <div className="w-full h-40 bg-muted">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        )}
        <p className="text-sm text-foreground mt-2 whitespace-pre-wrap">{body}</p>
      </div>
      {actions.length > 0 && !isCompleted && (
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {actions.map((action) => (
            <Button
              key={action.id}
              variant="outline"
              size="sm"
              onClick={() => handleAction(action)}
            >
              {action.label}
            </Button>
          ))}
        </div>
      )}
      {isCompleted && toolCallState?.result && (
        <div className="px-4 pb-3 text-xs text-muted-foreground">
          Action completed
        </div>
      )}
    </div>
  );
}
