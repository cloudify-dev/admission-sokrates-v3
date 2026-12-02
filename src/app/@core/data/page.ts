import {SortPropDir} from '@swimlane/ngx-datatable';

export class PageParam {
  offset?: number = 0;
  // The number of elements in the page
  size?: number = 0;
  // The total number of elements
  total_elements?: number = 0;
  // The total number of pages
  total_pages?: number = 0;
  // The current page number
  page_number?: number = 0;

  // sorting
  sort_type?: string = 'single';
  sorts?: Array<SortPropDir> = [];

  constructor(pageParam?: PageParam) {
    if (this.sort_type && this.sort_type === 'multi' && pageParam.sorts) {
      this.sorts = pageParam.sorts;
    }
  }

  static encode(pageParam: PageParam) {
    return {
      size: pageParam.size,
      offset: pageParam.offset,
      sorts: JSON.stringify(pageParam.sorts),
    };
  }

  fromPageInfo?(pageInfo: PageInfo, virtualization = false) {
    if (!pageInfo) {
      return;
    }
    this.size = pageInfo.pageSize || 20;
    if (virtualization) {
      this.page_number = pageInfo.offset;
    } else {
      this.page_number = Math.floor((pageInfo.offset * pageInfo.pageSize) / this.size);
    }
    this.offset = this.size * this.page_number || 0;
  }

  resetPage?(pageSize: number = 50): PageInfo {
    this.total_elements = 0;
    this.page_number = 0;

    return {
      pageSize: pageSize,
      offset: 0,
      count: 0,
      limit: 0,
    };
  }
}

export interface PageInfo {
  offset: number;
  pageSize: number;
  limit: number;
  count: number;
}

export class PagedData<T> {
  data = new Array<T>();
  page = new PageParam();
}
