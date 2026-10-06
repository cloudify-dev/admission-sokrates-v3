import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  isDevMode,
  OnChanges,
  OnDestroy,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { SplitAction } from './split-button.model';

export type SplitButtonVariant =
  | 'primary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'basic';

let nextUniqueId = 0;

@Component({
  selector: 'skr-split-button',
  templateUrl: './split-button.component.html',
  styleUrls: ['./split-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplitButtonComponent implements OnChanges, OnDestroy {
  /** Text label shown inside the button. */
  @Input() label = '';

  /**
   * Colour variant — maps to the same status names used by nbButton
   * (primary, success, danger, warning, info, basic).
   */
  @Input() variant: SplitButtonVariant = 'primary';

  /** nb-icon name shown to the left of the label. E.g. 'download-outline'. */
  @Input() startIcon: string | null = null;

  /** Dropdown items rendered under the button. */
  @Input() actions: SplitAction[] = [];

  /**
   * Disables the whole control (button + menu). Individual items can be turned
   * off with `SplitAction.disabled` instead — a disabled item is still listed
   * and visible, it just cannot be activated.
   */
  @Input() disabled = false;

  /** Emits the SplitAction the user picked from the dropdown. */
  @Output() actionSelect = new EventEmitter<SplitAction>();

  @ViewChild('trigger') private trigger?: ElementRef<HTMLButtonElement>;
  @ViewChildren('menuItem') private menuItems?: QueryList<ElementRef<HTMLElement>>;

  isOpen = false;

  private readonly uid = `skr-split-btn-${nextUniqueId++}`;

  /**
   * Index into `actions` (NOT the filtered list) of the keyboard-focused item.
   * Keeping the raw index means it lines up with the rendered QueryList.
   */
  private activeIndex = -1;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly ref: ChangeDetectorRef,
  ) {}

  get activeDescendantId(): string | null {
    return this.isOpen && this.activeIndex >= 0 ? this.itemId(this.activeIndex) : null;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['disabled'] && this.disabled) {
      this.close();
    }

    if (!isDevMode()) {
      return;
    }
    if ((changes['startIcon'] || changes['label']) && !this.startIcon) {
      console.warn(
        `[skr-split-button] "${this.label || '(unlabelled)'}" is missing a startIcon. ` +
          `A startIcon keeps the button consistent with the other global buttons.`,
      );
    }
    if (changes['actions'] && Array.isArray(this.actions)) {
      this.actions.forEach(a => {
        if (!a.icon) {
          console.warn(`[skr-split-button] action id="${a.id}" ("${a.label}") has no icon.`);
        }
      });
    }
  }

  ngOnDestroy(): void {
    this.isOpen = false;
  }

  /** Click on the button always toggles the dropdown. */
  toggle(event: Event): void {
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  /** Close the dropdown and emit the picked action. */
  select(action: SplitAction, event: Event): void {
    event.stopPropagation();
    if (action.disabled) {
      return;
    }
    this.close();
    this.actionSelect.emit(action);
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.isOpen) {
      // Enter / Space fall through to the native click, which calls toggle().
      // ArrowDown / ArrowUp open the menu onto the first / last enabled item.
      // Disabled actions do NOT block opening — only the control-level
      // [disabled] input does.
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.open();
        const enabledOnOpen = this.enabledIndexes;
        if (enabledOnOpen.length) {
          this.activeIndex =
            event.key === 'ArrowDown' ? enabledOnOpen[0] : enabledOnOpen[enabledOnOpen.length - 1];
          this.ref.markForCheck();
          this.focusActiveItem();
        }
      }
      return;
    }

    const enabled = this.enabledIndexes;
    // Position of the current item inside the enabled-only list.
    const cursor = enabled.indexOf(this.activeIndex);

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        this.close();
        this.focusTrigger();
        break;
      case 'Tab':
        // Let focus move on naturally, just drop the menu.
        this.close();
        break;
      case 'ArrowDown':
      case 'ArrowUp':
      case 'Home':
      case 'End':
        event.preventDefault();
        if (!enabled.length) {
          break;
        }
        if (event.key === 'Home') {
          this.activeIndex = enabled[0];
        } else if (event.key === 'End') {
          this.activeIndex = enabled[enabled.length - 1];
        } else {
          const step = event.key === 'ArrowDown' ? 1 : -1;
          const next = cursor === -1 ? (step === 1 ? 0 : enabled.length - 1) : cursor + step;
          this.activeIndex = enabled[(next + enabled.length) % enabled.length];
        }
        this.ref.markForCheck();
        this.focusActiveItem();
        break;
      case 'Enter':
      case ' ':
        // Swallow the key so the browser does not also fire a click that
        // would re-toggle the menu shut.
        event.preventDefault();
        if (cursor !== -1) {
          this.select(this.actions[enabled[cursor]], event);
          this.focusTrigger();
        }
        break;
      default:
        break;
    }
  }

  /** Whether the action at index i is the keyboard-focused item. */
  isFocused(index: number): boolean {
    return this.activeIndex === index;
  }

  itemId(index: number): string {
    return `${this.uid}-item-${index}`;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.isOpen && !this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  /** Raw indexes into `actions`, skipping disabled entries. */
  private get enabledIndexes(): number[] {
    return this.actions.reduce<number[]>((acc, action, i) => {
      if (!action.disabled) {
        acc.push(i);
      }
      return acc;
    }, []);
  }

  private open(): void {
    // Disabled actions never prevent the menu from opening.
    this.isOpen = true;
    this.activeIndex = -1;
    this.ref.markForCheck();
  }

  private close(): void {
    if (!this.isOpen) {
      return;
    }
    this.isOpen = false;
    this.activeIndex = -1;
    this.ref.markForCheck();
  }

  /** Focus has to wait for the *ngIf to render the list. */
  private focusActiveItem(): void {
    setTimeout(() => {
      const items = this.menuItems?.toArray();
      if (items && this.activeIndex >= 0) {
        items[this.activeIndex]?.nativeElement.focus();
      }
    });
  }

  private focusTrigger(): void {
    setTimeout(() => this.trigger?.nativeElement.focus());
  }
}
