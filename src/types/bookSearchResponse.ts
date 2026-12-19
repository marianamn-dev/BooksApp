import {Book} from './book';

export interface BookSearchResponse {
  start: number;
  num_found: number;
  docs: Array<Book>;
}
