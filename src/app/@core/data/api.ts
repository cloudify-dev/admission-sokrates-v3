import {PageParam} from './page';


interface MetaModel {
  page?: PageParam;
}

export interface ApiModel<T> {
  status: boolean;
  data: T;
  meta?: MetaModel|any;
  message?: string;
}
