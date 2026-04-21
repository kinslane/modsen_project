export const EVENT_COLOR_TOKENS = [
  { stroke: '#ff6633', fill: '#ff66330d' }, // из Figma: Orange/Orange 5%
  { stroke: '#29cc39', fill: '#29cc390d' }, // из Figma: Green/Green 5%
  { stroke: '#33bfff', fill: '#33bfff0d' }, // из Figma: Teal Blue 5%
  { stroke: '#8833ff', fill: '#8833ff0d' }, // из Figma: Purple 5%
  { stroke: '#e62e7b', fill: '#e62e7b0d' }, // из Figma: Pink 5%
  { stroke: '#ffcb33', fill: '#ffcb330d' }, // из Figma: Yellow 5%
  { stroke: '#2ee6ca', fill: '#2ee6ca0d' } // из Figma: Tiffany 5%
] as const;

export const EVENT_COLORS = EVENT_COLOR_TOKENS.map((t) => t.stroke);
export const LS_EVENTS_KEY = 'modsen-calendar-events';
export const LS_FAVORITES_KEY = 'modsen-calendar-favorites';
export const LS_USER_KEY = 'modsen-calendar-user';
