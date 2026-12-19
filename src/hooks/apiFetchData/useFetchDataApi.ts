import {useState, useCallback} from 'react';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseFetchDataApiReturn<T> extends FetchState<T> {
  fetchData: (url: string, options?: RequestInit) => Promise<void>;
  reset: () => void;
}

export function useFetchDataApi<T = unknown>(): UseFetchDataApiReturn<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const fetchData = useCallback(async (url: string, options?: RequestInit) => {
    setState({data: null, loading: true, error: null});

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data: T = await response.json();
      setState({data, loading: false, error: null});
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'An unknown error occurred';
      setState({data: null, loading: false, error: message});
    }
  }, []);

  const reset = useCallback(() => {
    setState({data: null, loading: false, error: null});
  }, []);

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    fetchData,
    reset,
  };
}
