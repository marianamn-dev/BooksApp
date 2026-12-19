import {act, renderHook, waitFor} from '@testing-library/react-native';
import {useFetchDataApi} from '../useFetchDataApi';

describe('useFetchDataApi', () => {
  const BOOKS_URL = 'https://example.com/books';
  const mockFetch = jest.fn();

  beforeEach(() => {
    mockFetch.mockReset();
    global.fetch = mockFetch;
  });

  it('fetches and stores response data', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({title: 'Test Book'}),
    });

    const {result} = renderHook(() =>
      useFetchDataApi<{title: string}>(),
    );

    await act(async () => {
      await result.current.fetchData(BOOKS_URL);
    });

    expect(mockFetch).toHaveBeenCalledWith(
      BOOKS_URL,
      undefined,
    );
    expect(result.current.data).toEqual({title: 'Test Book'});
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('sets loading while a request is in progress', async () => {
    let resolveResponse: ((value: unknown) => void) | undefined;
    mockFetch.mockImplementation(
      () =>
        new Promise(resolve => {
          resolveResponse = resolve;
        }),
    );

    const {result} = renderHook(() => useFetchDataApi());

    act(() => {
      void result.current.fetchData(BOOKS_URL);
    });

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();

    await act(async () => {
      resolveResponse?.({
        ok: true,
        json: jest.fn().mockResolvedValue({title: 'Test Book'}),
      });
    });
  });

  it('returns an HTTP error message for unsuccessful responses', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: jest.fn(),
    });

    const {result} = renderHook(() => useFetchDataApi());

    await act(async () => {
      await result.current.fetchData('https://example.com/missing');
    });

    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe('HTTP error 404');
  });

  it('returns a network error message', async () => {
    mockFetch.mockRejectedValue(new Error('Network unavailable'));

    const {result} = renderHook(() => useFetchDataApi());

    await act(async () => {
      await result.current.fetchData(BOOKS_URL);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe('Network unavailable');
  });

  it('resets fetched data, loading, and error state', async () => {
    mockFetch.mockRejectedValue(new Error('Network unavailable'));

    const {result} = renderHook(() => useFetchDataApi());

    await act(async () => {
      await result.current.fetchData(BOOKS_URL);
    });

    act(() => {
      result.current.reset();
    });

    await waitFor(() => {
      expect(result.current.data).toBeNull();
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });
});
