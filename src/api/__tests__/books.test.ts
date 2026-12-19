import {act, renderHook} from '@testing-library/react-native';
import {useSearchBooks} from '../books';
import {useFetchDataApi} from '../../hooks';

jest.mock('../../hooks', () => ({
  useFetchDataApi: jest.fn(),
}));

const mockUseFetchDataApi = useFetchDataApi as jest.MockedFunction<
  typeof useFetchDataApi
>;

const mockBook = {
  cover_i: 123,
  has_fulltext: false,
  edition_count: 2,
  title: 'Test Book',
  author_name: ['Test Author'],
  first_publish_year: 2020,
  key: '/works/OL1',
  ia: [],
  author_key: ['OL1A'],
  public_scan_b: false,
};

describe('useSearchBooks', () => {
  const fetchData = jest.fn();
  const resetFetch = jest.fn();

  beforeEach(() => {
    fetchData.mockReset();
    resetFetch.mockReset();
    mockUseFetchDataApi.mockReturnValue({
      data: null,
      loading: false,
      error: null,
      fetchData,
      reset: resetFetch,
    });
  });

  it('fetches the first search page for a query', () => {
    const {result} = renderHook(() => useSearchBooks());

    act(() => {
      result.current.searchBooks('harry potter');
    });

    expect(fetchData).toHaveBeenCalledWith(
      'http://openlibrary.org/search.json?q=harry%20potter&page=1&limit=50&sort=title',
      {headers: {Accept: 'application/json'}},
    );
  });

  it('resets state for an empty query', () => {
    const {result} = renderHook(() => useSearchBooks());

    act(() => {
      result.current.searchBooks('   ');
    });

    expect(resetFetch).toHaveBeenCalled();
    expect(fetchData).not.toHaveBeenCalled();
  });

  it('loads a second page with the original query', () => {
    mockUseFetchDataApi.mockReturnValue({
      data: null,
      loading: true,
      error: null,
      fetchData,
      reset: resetFetch,
    });

    const {result, rerender} = renderHook(() => useSearchBooks());

    act(() => {
      result.current.searchBooks('harry potter');
    });

    mockUseFetchDataApi.mockReturnValue({
      data: {
        start: 0,
        num_found: 100,
        docs: [mockBook],
      },
      loading: false,
      error: null,
      fetchData,
      reset: resetFetch,
    });
    rerender({});

    act(() => {
      result.current.loadMore();
    });

    expect(fetchData).toHaveBeenLastCalledWith(
      'http://openlibrary.org/search.json?q=harry%20potter&page=2&limit=50&sort=title',
      {headers: {Accept: 'application/json'}},
    );
  });

  it('does not load another page while a request is in flight', () => {
    mockUseFetchDataApi.mockReturnValue({
      data: null,
      loading: true,
      error: null,
      fetchData,
      reset: resetFetch,
    });

    const {result} = renderHook(() => useSearchBooks());

    act(() => {
      result.current.searchBooks('harry potter');
      result.current.loadMore();
    });

    expect(fetchData).toHaveBeenCalledTimes(1);
  });

  it('resets pagination state', () => {
    const {result} = renderHook(() => useSearchBooks());

    act(() => {
      result.current.reset();
    });

    expect(resetFetch).toHaveBeenCalled();
    expect(result.current.books).toEqual([]);
  });
});
