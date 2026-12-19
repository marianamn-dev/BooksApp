import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react-native";
import { NavigationContainer } from "@react-navigation/native";
import { HomeScreen } from "../HomeScreen";
import { useSearchBooks } from "../../../api";

jest.mock("@react-native-community/netinfo", () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn(() => Promise.resolve({ isConnected: true })),
}));

jest.mock("../../../api", () => ({
  useSearchBooks: jest.fn(),
}));

const books = [
  {
    key: "/works/OL1",
    title: "Test Book",
    author_name: ["Author One"],
    first_publish_year: 2020,
    cover_i: 0,
    has_fulltext: false,
    edition_count: 1,
    ia: [],
    author_key: ["OL1A"],
    public_scan_b: false,
  },
  {
    key: "/works/OL2",
    title: "Another Book",
    author_name: ["Author Two"],
    first_publish_year: 2021,
    cover_i: 0,
    has_fulltext: false,
    edition_count: 2,
    ia: [],
    author_key: ["OL2A"],
    public_scan_b: false,
  },
];

const mockNavigate = jest.fn();
jest.mock("@react-navigation/native", () => {
  const actual = jest.requireActual("@react-navigation/native");
  return {
    ...actual,
    useNavigation: () => ({ navigate: mockNavigate }),
  };
});

const mockUseSearchBooks = useSearchBooks as jest.MockedFunction<
  typeof useSearchBooks
>;

const defaultHookReturn = {
  books: [],
  numFound: 0,
  loading: false,
  error: null,
  hasMore: false,
  searchBooks: jest.fn(),
  loadMore: jest.fn(),
  reset: jest.fn(),
};

const renderWithNavigation = (component: React.ReactElement) => {
  return render(<NavigationContainer>{component}</NavigationContainer>);
};

beforeEach(() => {
  jest.clearAllMocks();
  mockUseSearchBooks.mockReturnValue(defaultHookReturn);
});

describe("HomeScreen", () => {
  describe("UI TESTS", () => {
    beforeEach(() => {
      renderWithNavigation(<HomeScreen />);
    });

    it("renders the home screen", () => {
      expect(screen.getByTestId("home-screen")).toBeTruthy();
    });

    it("renders the header title", () => {
      const title = screen.getByTestId("home-header-title");
      expect(title).toBeTruthy();
      expect(title.props.children).toBe("Books Search");
    });

    it("renders the header subtitle", () => {
      const subtitle = screen.getByTestId("home-header-subtitle");
      expect(subtitle).toBeTruthy();
      expect(subtitle.props.children).toBe("Search millions of books");
    });

    it("renders the search input and button", () => {
      expect(screen.getByTestId("search-input")).toBeTruthy();
      expect(screen.getByTestId("search-button")).toBeTruthy();
    });
  });

  describe("FUNCTIONALITY TESTS", () => {
    it("calls searchBooks when search is submitted", () => {
      const searchBooks = jest.fn();
      mockUseSearchBooks.mockReturnValue({ ...defaultHookReturn, searchBooks });

      renderWithNavigation(<HomeScreen />);

      const input = screen.getByTestId("search-input");
      fireEvent.changeText(input, "React Native");
      fireEvent.press(screen.getByTestId("search-button"));

      expect(searchBooks).toHaveBeenCalledWith("React Native");
    });

    it("displays an error message when error exists", () => {
      mockUseSearchBooks.mockReturnValue({
        ...defaultHookReturn,
        error: "Something went wrong",
      });

      renderWithNavigation(<HomeScreen />);
      const errorEl = screen.getByTestId("home-error");
      expect(errorEl).toBeTruthy();
      expect(errorEl.props.children).toBe("Something went wrong");
    });

    it("does not display error when there is no error", () => {
      renderWithNavigation(<HomeScreen />);
      expect(screen.queryByTestId("home-error")).toBeNull();
    });

    it("shows loader when loading is true", () => {
      mockUseSearchBooks.mockReturnValue({
        ...defaultHookReturn,
        loading: true,
      });

      renderWithNavigation(<HomeScreen />);
      expect(screen.getByTestId("activity-indicator")).toBeTruthy();
    });

    it("renders books list when books are available", () => {
      mockUseSearchBooks.mockReturnValue({ ...defaultHookReturn, books });

      renderWithNavigation(<HomeScreen />);
      expect(screen.getByTestId("books-list")).toBeTruthy();
      expect(screen.getAllByTestId("book-item")).toHaveLength(2);
    });

    it("navigates to BookDetails when a book is pressed", () => {
      const book = books[0];
      mockUseSearchBooks.mockReturnValue({
        ...defaultHookReturn,
        books: [book],
      });

      renderWithNavigation(<HomeScreen />);
      fireEvent.press(screen.getByTestId("book-item"));

      expect(mockNavigate).toHaveBeenCalledWith("BookDetails", { book });
    });
  });
});
