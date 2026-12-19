import React, {useCallback} from 'react';
import {FlatList, Pressable, StyleSheet, Text} from 'react-native';
import {Book} from '../../../types';
import {Loader} from '../../../components';
import {LoaderSize} from '../../../enums';
import {colors, typography} from '../../../styles';

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
  },
  bookItem: {
    paddingVertical: 12,
    paddingLeft: 12,
    marginVertical: 6,
    borderLeftWidth: 3,
    borderLeftColor: colors.darkBrown,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    backgroundColor: colors.white,
    borderRadius: 4,
  },
  bookTitle: {
    ...typography.bodyBold,
    color: colors.darkNavy,
  },
  bookAuthor: {
    ...typography.caption,
    color: colors.warmMid,
    marginTop: 2,
  },
  bookYear: {
    ...typography.small,
    color: colors.lightWarm,
    marginTop: 2,
  },
});

interface BooksListProps {
  books: Book[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onBookPress: (book: Book) => void;
}

export const BooksList = ({
  books,
  loading,
  hasMore,
  onLoadMore,
  onBookPress,
}: BooksListProps): React.JSX.Element => {
  const renderBookItem = useCallback(
    ({item}: {item: Book}) => (
      <Pressable testID="book-item" style={styles.bookItem} onPress={() => onBookPress(item)}>
        <Text testID="book-title" style={styles.bookTitle}>{item.title}</Text>

        <Text style={styles.bookAuthor}>
          {item.author_name?.join(', ') ?? 'Unknown author'}
        </Text>

        <Text style={styles.bookYear}>
          {item.first_publish_year
            ? `First published: ${item.first_publish_year}`
            : ''}
        </Text>
      </Pressable>
    ),
    [onBookPress],
  );

  return (
    <FlatList
      testID="books-list"
      data={books}
      keyExtractor={(item, index) => `${item.key}-${index}`}
      renderItem={renderBookItem}
      contentContainerStyle={styles.list}
      onEndReached={hasMore ? onLoadMore : undefined}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        loading && books.length > 0 ? <Loader size={LoaderSize.Small} /> : null
      }
    />
  );
};
