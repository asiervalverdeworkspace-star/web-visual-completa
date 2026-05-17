export type GetStyleInfo = (resolved: { element: Element }) => {
  className: string;
  styles: Record<string, string> | null;
};

export function initDesignMode(getStyleInfo: GetStyleInfo): () => void {
  // Implementation of design mode initialization
  // Returns a reselect function to re-find selected elements after HMR updates
  return () => {
    // Placeholder for reselect logic
  };
}
