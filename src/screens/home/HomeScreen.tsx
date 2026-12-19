import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSearchBooks } from '../../api/apiCalls';
import { Book, RootStackParamList } from '../../types';
import { Loader } from '../../components';
import { colors, typography } from '../../styles';
import { BooksList, SearchContainer } from './components';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 4,
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.h1,
    textAlign: 'center',
    color: colors.darkNavy,
  },
  headerSubtitle: {
    ...typography.caption,
    color: colors.warmMid,
    marginTop: 4,
    textAlign: 'center',
  },
  error: {
    color: colors.error,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
});

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

export const HomeScreen = (): React.JSX.Element => {
  const { books, loading, error, hasMore, searchBooks, loadMore } =
    useSearchBooks();
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const handleSearch = useCallback(
    (query: string) => {
      searchBooks(query);
    },
    [searchBooks],
  );

  const navigateToDetailsPage = useCallback(
    (book: Book) => {
      navigation.navigate('BookDetails', { book });
    },
    [navigation],
  );

  return (
    <SafeAreaView testID="home-screen" style={styles.container}>
      <View testID="home-header" style={styles.header}>
        <Text testID="home-header-title" style={styles.headerTitle}>
          Books Search
        </Text>
        <Text testID="home-header-subtitle" style={styles.headerSubtitle}>
          Search millions of books
        </Text>
      </View>

      <SearchContainer onSearch={handleSearch} />

      {error && (
        <Text testID="home-error" style={styles.error}>
          {error}
        </Text>
      )}

      {loading && <Loader />}

      <BooksList
        books={books}
        loading={loading}
        hasMore={hasMore}
        onLoadMore={loadMore}
        onBookPress={navigateToDetailsPage}
      />
    </SafeAreaView>
  );
};
