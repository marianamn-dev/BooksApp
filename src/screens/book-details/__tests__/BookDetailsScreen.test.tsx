import React from 'react';
import {render, screen, waitFor} from '@testing-library/react-native';
import {BookDetailsScreen} from '../BookDetailsScreen';
import {useGetBookDetails} from '../../../api';

const mockBook = {
  key: '/works/OL1',
  title: 'Test Book Title',
  author_name: ['Author One', 'Author Two'],
  first_publish_year: 2020,
  cover_i: 12345,
  has_fulltext: false,
  edition_count: 5,
  ia: [],
  author_key: ['OL1A'],
  public_scan_b: false,
};

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useRoute: () => ({params: {book: mockBook}}),
}));

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn(() => Promise.resolve({isConnected: true})),
}));

jest.mock('../../../api', () => ({
  useGetBookDetails: jest.fn(),
}));

const mockGetBookDetails = jest.fn();

(useGetBookDetails as jest.Mock).mockReturnValue({
  bookDetails: null,
  loading: false,
  error: null,
  getBookDetails: mockGetBookDetails,
  reset: jest.fn(),
});

describe('BookDetailsScreen', () => {
  beforeEach(() => {
    mockGetBookDetails.mockClear();
    render(<BookDetailsScreen />);
  });

  it('fetches book details using the book key', async () => {
    await waitFor(() => {
      expect(mockGetBookDetails).toHaveBeenCalledWith('/works/OL1');
    });
  });

  it('renders the screen container', () => {
    expect(screen.getByTestId('book-details-screen')).toBeTruthy();
  });

  it('renders the book title', () => {
    const title = screen.getByTestId('book-details-title');
    expect(title).toBeTruthy();
    expect(title.props.children).toBe('Test Book Title');
  });

  it('renders the details card', () => {
    expect(screen.getByTestId('book-details-card')).toBeTruthy();
  });

  it('renders the authors', () => {
    const author = screen.getByTestId('book-details-author');
    expect(author.props.children).toBe('Author One, Author Two');
  });

  it('renders the first publish year', () => {
    const year = screen.getByTestId('book-details-year');
    expect(year.props.children).toBe(2020);
  });

  it('renders the edition count', () => {
    const editions = screen.getByTestId('book-details-editions');
    expect(editions.props.children).toBe(5);
  });

  it('does not render fulltext when has_fulltext is false', () => {
    expect(screen.queryByTestId('book-details-fulltext')).toBeNull();
  });
});
