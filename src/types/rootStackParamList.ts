import {Book} from './book';

export type RootStackParamList = {
  Home: undefined;
  BookDetails: {book: Book};
};
