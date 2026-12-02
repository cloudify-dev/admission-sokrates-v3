import { SortDirection } from '@swimlane/ngx-datatable';
import { SortEvent } from '../../../@theme/directives/sortable-column.directive';

/** Minimal column descriptor used to build RevoGrid list columns. */
export interface RevoListColumn {
  prop: string;
  name: string;
  size?: number;
  minSize?: number;
  sortable?: boolean;
  pin?: 'colPinStart' | 'colPinEnd';
  /** Right-align numeric columns. */
  align?: 'left' | 'right' | 'center';
  cellTemplate?: (h: any, props: any) => any;
  columnType?: string;
}

export interface RevoListAction {
  iconClass: string;
  title: string;
  variant?: 'edit' | 'info' | 'success' | 'warning' | 'danger';
  visible?: boolean;
  onClick: () => void;
}

/** Plain text cell (wraps long values). */
export function textCell(prop: string, fallback = '-'): (h: any, props: any) => any {
  return (h: any, props: any) => {
    const value = props.model?.[prop];
    const text = value === null || value === undefined || value === '' ? fallback : String(value);
    return h('span', { class: 'skr-revo-cell-text' }, text);
  };
}

/** Clickable title cell (e.g. candidate name → detail). */
export function linkCell(prop: string, onClick: (row: any) => void): (h: any, props: any) => any {
  return (h: any, props: any) => {
    const row = props.model;
    if (!row) {
      return '';
    }
    const value = row[prop];
    return h(
      'span',
      {
        class: 'skr-revo-cell-link',
        onMouseDown: (event: MouseEvent) => event.stopPropagation(),
        onClick: (event: MouseEvent) => {
          event.stopPropagation();
          onClick(row);
        },
      },
      value == null ? '' : String(value),
    );
  };
}

/** Status pill cell. `variant` can be a fixed class suffix or derived from the row. */
export function statusPillCell(
  prop: string,
  variant: string | ((row: any) => string) = 'verified',
  onClick?: (row: any) => void,
): (h: any, props: any) => any {
  return (h: any, props: any) => {
    const row = props.model;
    if (!row) {
      return '';
    }
    const label = row[prop];
    if (label == null || label === '') {
      return '-';
    }
    const suffix = typeof variant === 'function' ? variant(row) : variant;
    const attrs: any = {
      class: `skr-list-status-pill skr-list-status-pill--${suffix}${onClick ? ' skr-revo-cell-clickable' : ''}`,
    };
    if (onClick) {
      attrs.onMouseDown = (event: MouseEvent) => event.stopPropagation();
      attrs.onClick = (event: MouseEvent) => {
        event.stopPropagation();
        onClick(row);
      };
    }
    return h('span', attrs, String(label));
  };
}

/** Formats ISO / Date values as a short readable date (default `dd MMM yyyy`). */
export function dateCell(
  prop: string,
  options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' },
): (h: any, props: any) => any {
  return (h: any, props: any) => {
    const value = props.model?.[prop];
    if (value == null || value === '') {
      return '-';
    }
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }
    const formatted = date.toLocaleDateString('en-GB', options);
    return h('span', { class: 'skr-revo-cell-text skr-revo-cell-nowrap' }, formatted);
  };
}

/** Right-aligned numeric cell. */
export function numberCell(prop: string, fallback = '0'): (h: any, props: any) => any {
  return (h: any, props: any) => {
    const value = props.model?.[prop];
    const text = value === null || value === undefined || value === '' ? fallback : String(value);
    return h('span', { class: 'skr-revo-cell-number' }, text);
  };
}

/** Contact block: email + phone (two compact lines so it fits rowSize 56). */
export function contactCell(
  emailProp = 'email',
  phoneProp = 'phone_number',
  _phoneLabel = 'Phone',
): (h: any, props: any) => any {
  return (h: any, props: any) => {
    const row = props.model;
    if (!row) {
      return '';
    }
    return h('div', { class: 'skr-revo-contact' }, [
      h('div', { class: 'skr-revo-contact__line' }, row[emailProp] || '-'),
      h('div', { class: 'skr-revo-contact__line' }, row[phoneProp] || '-'),
    ]);
  };
}

/** Icon-only action buttons (Sokrates list style). */
export function actionsCell(getActions: (row: any) => RevoListAction[]): (h: any, props: any) => any {
  return (h: any, props: any) => {
    const row = props.model;
    if (!row) {
      return '';
    }
    const actions = (getActions(row) || []).filter((action) => action.visible !== false);
    if (!actions.length) {
      return '';
    }
    return h(
      'div',
      { class: 'skr-list-action-group' },
      actions.map((action) =>
        h(
          'button',
          {
            type: 'button',
            class: `skr-list-icon-btn skr-list-icon-btn--${action.variant || 'edit'}`,
            title: action.title,
            'aria-label': action.title,
            onMouseDown: (event: MouseEvent) => event.stopPropagation(),
            onClick: (event: MouseEvent) => {
              event.stopPropagation();
              action.onClick();
            },
          },
          [h('i', { class: action.iconClass, 'aria-hidden': 'true' })],
        ),
      ),
    );
  };
}

/** Builds a RevoGrid column with list defaults (readonly, optional sort). */
/**
 * Estimate column width from header label.
 * Headers are uppercase ~11px with letter-spacing — ~8.5px/char + 1.25rem×2 side padding.
 */
export function estimateRevoHeaderSize(name: string, floor = 96): number {
  const label = String(name || '').trim();
  if (!label) {
    return floor;
  }
  return Math.max(floor, Math.ceil(label.length * 8.5 + 40));
}

export function revoListColumn(column: RevoListColumn): any {
  const align = column.align || 'left';
  const headerSize = estimateRevoHeaderSize(column.name);
  // Prefer explicit size when larger; never shrink below what the header needs
  const size = Math.max(column.size || 160, headerSize);
  const minSize = Math.max(column.minSize || 80, Math.min(headerSize, size));
  const col: any = {
    prop: column.prop,
    name: column.name,
    size,
    minSize,
    sortable: !!column.sortable,
    readonly: true,
    cellTemplate: column.cellTemplate || textCell(column.prop),
  };
  // Keep AKSI stuck to the right; stretch then grows the last unpinned col instead.
  if (column.pin) {
    col.pin = column.pin;
  } else if (column.prop === 'actions') {
    col.pin = 'colPinEnd';
  }
  if (column.columnType) {
    col.columnType = column.columnType;
  }
  if (align !== 'left') {
    col.cellProperties = () => ({
      class: {
        'skr-revo-align-end': align === 'right',
        'skr-revo-align-center': align === 'center',
      },
    });
  }
  return col;
}

/**
 * Maps RevoGrid `beforesortingapply` to the app's SortEvent and prevents client-side sort
 * so the server / PaginationHelper stays the source of truth.
 */
export function handleRevoListSort(
  event: { detail?: { column?: { prop?: string }; order?: string }; preventDefault?: () => void },
  onSort: (sort: SortEvent) => void,
): void {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }
  const detail = event?.detail;
  const prop = detail?.column?.prop;
  if (!prop || prop === 'actions') {
    return;
  }
  const dir = detail?.order === 'desc' ? SortDirection.desc : SortDirection.asc;
  onSort({ prop, dir });
}

/** Suggested grid height for a paged list (virtualized RevoGrid needs an explicit size). */
export function revoListHeight(rowCount: number, rowSize = 52, headerSize = 50, emptySize = 140): string {
  if (!rowCount) {
    return `${emptySize}px`;
  }
  return `${headerSize + rowCount * rowSize + 2}px`;
}
