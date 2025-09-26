import { useCallback } from 'react';

export function useExport() {
  const exportData = useCallback((data: unknown, filename: string = 'export.json') => {
    if (typeof window === 'undefined') {
      console.warn('Export function can only be called on the client side.');
      return;
    }

    try {
      const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
        JSON.stringify(data, null, 2)
      )}`;
      const link = document.createElement('a');
      link.href = jsonString;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Failed to export data:', error);
    }
  }, []);

  return { exportData };
}
