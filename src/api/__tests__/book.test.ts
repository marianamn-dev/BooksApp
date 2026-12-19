import {act, renderHook} from '@testing-library/react-native';
import {useGetBookDetails} from '../book';
import {useFetchDataApi} from '../../hooks';

jest.mock('../../hooks', () => ({
  useFetchDataApi: jest.fn(),
}));

const mockUseFetchDataApi = useFetchDataApi as jest.MockedFunction<
  typeof useFetchDataApi
>;

describe('useGetBookDetails', () => {
  const fetchData = jest.fn();
  const reset = jest.fn();

  beforeEach(() => {
    fetchData.mockReset();
    reset.mockReset();
    mockUseFetchDataApi.mockReturnValue({
      data: null,
      loading: false,
      error: null,
      fetchData,
      reset,
    });
  });

  it('adds a leading slash and json suffix to the book key', () => {
    const {result} = renderHook(() => useGetBookDetails());

    act(() => {
      result.current.getBookDetails('works/OL1');
    });

    expect(fetchData).toHaveBeenCalledWith(
      'https://openlibrary.org/works/OL1.json',
      {headers: {Accept: 'application/json'}},
    );
  });

  it('accepts a key that already has a leading slash', () => {
    const {result} = renderHook(() => useGetBookDetails());

    act(() => {
      result.current.getBookDetails('/works/OL1');
    });

    expect(fetchData).toHaveBeenCalledWith(
      'https://openlibrary.org/works/OL1.json',
      {headers: {Accept: 'application/json'}},
    );
  });

  it('resets details for an empty key', () => {
    const {result} = renderHook(() => useGetBookDetails());

    act(() => {
      result.current.getBookDetails(' ');
    });

    expect(reset).toHaveBeenCalled();
    expect(fetchData).not.toHaveBeenCalled();
  });

  it('returns details state from useFetchDataApi', () => {
    mockUseFetchDataApi.mockReturnValue({
      data: {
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
      },
      loading: false,
      error: null,
      fetchData,
      reset,
    });

    const {result} = renderHook(() => useGetBookDetails());

    expect(result.current.bookDetails?.title).toBe('Test Book');
  });
});
