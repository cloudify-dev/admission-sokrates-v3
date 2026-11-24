export interface RevoGridBeforeKeydownEvent {
  detail: {
    original: KeyboardEvent;
  };
  preventDefault(): void;
}

/** Lets the user type in the dropdown's search box instead of the grid handling the keys. */
export function allowRevoGridFilterInputTyping(event: RevoGridBeforeKeydownEvent): void {
  const target = event.detail.original.target;

  if (target instanceof Element && target.closest('input.filter-box')) {
    event.preventDefault();
  }
}

/**
 * Renders a native date input. A value that is not a valid ISO date (e.g. an invalid
 * pasted value) is rendered as plain text so the user can still see what is wrong;
 * double-click opens the regular text editor to correct it.
 */
export function dateCellTemplate(prop: string, onChange?: (model: any) => void): any {
  return (h: any, props: any) => {
    const value = props.model[prop];
    if (hasCellValue(value) && !isIsoDate(value)) {
      return h('span', { class: 'revo-invalid-raw' }, String(value));
    }
    return h('input', {
      type: 'date',
      class: 'revo-date-editor',
      value: hasCellValue(value) ? String(value).slice(0, 10) : '',
      onMouseDown: (event: MouseEvent) => event.stopPropagation(),
      onClick: (event: MouseEvent) => event.stopPropagation(),
      onChange: (event: Event) => {
        props.model[prop] = (event.target as HTMLInputElement).value || null;
        if (onChange) {
          onChange(props.model);
        }
      },
    });
  };
}

export function hasCellValue(value: any): boolean {
  return value !== null && value !== undefined && value !== '';
}

export function isIsoDate(value: any): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
