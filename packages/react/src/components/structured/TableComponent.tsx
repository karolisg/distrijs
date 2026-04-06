import React from 'react';
import type { UiToolProps } from '../../types';

/**
 * Renders a data table with headers and rows.
 *
 * Agent tool input shape:
 * { headers: string[], rows: string[][], caption?: string }
 */
export function TableComponent({
  toolCall,
  completeTool,
}: UiToolProps): React.ReactNode {
  const input = toolCall.input as Record<string, unknown>;
  const headers = (input.headers as string[]) || [];
  const rows = (input.rows as string[][]) || [];
  const caption = input.caption as string | undefined;

  // Auto-complete: tables are display-only, no user interaction needed.
  React.useEffect(() => {
    completeTool({
      tool_call_id: toolCall.tool_call_id,
      tool_name: toolCall.tool_name,
      parts: [{ part_type: 'data', data: { rendered: true } }],
    });
  }, [toolCall.tool_call_id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="my-2 overflow-x-auto">
      {caption && (
        <p className="text-xs font-semibold text-muted-foreground mb-1">
          {caption}
        </p>
      )}
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-border">
            {headers.map((header, i) => (
              <th
                key={i}
                className="px-3 py-1.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="border-b border-border/50 last:border-0"
            >
              {headers.map((_, colIdx) => (
                <td
                  key={colIdx}
                  className="px-3 py-1.5 text-foreground"
                >
                  {row[colIdx] ?? ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
