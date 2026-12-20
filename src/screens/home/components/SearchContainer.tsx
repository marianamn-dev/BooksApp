import React, {useCallback, useState} from 'react';
import {Keyboard, StyleSheet, Text, TextInput, View} from 'react-native';
import {Button} from '../../../components';
import {colors, typography} from '../../../styles';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 20,
    padding: 16,
    gap: 8,
    backgroundColor: colors.white,
    borderRadius: 12,
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lightWarm,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    ...typography.body,
    color: colors.darkNavy,
  },
  button: {
    backgroundColor: colors.darkBrown,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
    justifyContent: 'center',
  },
  buttonText: {
    ...typography.subtitle,
    color: colors.white,
  },
});

interface SearchContainerProps {
  onSearch: (query: string) => void;
}

export const SearchContainer = ({
  onSearch,
}: SearchContainerProps): React.JSX.Element => {
  const [query, setQuery] = useState('');

  const handleSearch = useCallback(() => {
    Keyboard.dismiss();
    onSearch(query);
  }, [onSearch, query]);

  return (
    <View testID="search-container" style={styles.container}>
      <TextInput
        testID="search-input"
        style={styles.input}
        placeholder="Search books..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={handleSearch}
        returnKeyType="search"
      />
      <Button testID="search-button" style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>SEARCH</Text>
      </Button>
    </View>
  );
};
