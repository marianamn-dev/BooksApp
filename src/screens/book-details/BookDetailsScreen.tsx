import React, { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../../types";
import { colors } from "../../styles";
import { useGetBookDetails } from "../../api";

type BookDetailsRouteProp = RouteProp<RootStackParamList, "BookDetails">;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
    color: colors.darkNavy,
    textTransform: "uppercase",
    textAlign: "center",
  },
  cover: {
    width: 200,
    height: 300,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: colors.placeholder,
    resizeMode: "contain",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.darkBrown,
    marginTop: 12,
  },
  value: {
    fontSize: 16,
    color: colors.warmMid,
    marginTop: 4,
  },
  card: {
    width: "100%",
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
});

export const BookDetailsScreen = (): React.JSX.Element => {
  const { params } = useRoute<BookDetailsRouteProp>();
  const { book } = params;
  const { getBookDetails } = useGetBookDetails();

  useEffect(() => {
    getBookDetails(book.key);
  }, [book.key, getBookDetails]);

  return (
    <ScrollView
      testID="book-details-screen"
      style={styles.container}
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustsScrollIndicatorInsets
    >
      <View style={styles.content}>
        <Text testID="book-details-title" style={styles.title}>
          {book.title}
        </Text>

        <View testID="book-details-card" style={styles.card}>
          <Text style={styles.label}>Author(s)</Text>
          <Text testID="book-details-author" style={styles.value}>
            {book.author_name?.join(", ") ?? "Unknown"}
          </Text>

          <Text style={styles.label}>First Published</Text>
          <Text testID="book-details-year" style={styles.value}>
            {book.first_publish_year ?? "Unknown"}
          </Text>

          <Text style={styles.label}>Edition Count</Text>
          <Text testID="book-details-editions" style={styles.value}>
            {book.edition_count}
          </Text>

          {book.has_fulltext && (
            <>
              <Text style={styles.label}>Full Text Available</Text>
              <Text testID="book-details-fulltext" style={styles.value}>
                Yes
              </Text>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
};
