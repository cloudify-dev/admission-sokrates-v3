import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormGroup } from '@angular/forms';
import { NbGlobalPhysicalPosition, NbToastrService } from '@nebular/theme';

/** Captures marked Next/Submit clicks and guides the user to the first invalid field. */
@Directive({
  selector: 'form[skrInvalidFormFocus]',
})
export class InvalidFormFocusDirective implements OnInit, OnDestroy {
  @Input() skrInvalidFormFocus: FormGroup;

  private clickHandler = (event: MouseEvent) => this.onCapturedClick(event);
  private glowTimer: any = null;

  constructor(private elementRef: ElementRef<HTMLFormElement>, private toastr: NbToastrService) {}

  ngOnInit(): void {
    this.elementRef.nativeElement.addEventListener('click', this.clickHandler, true);
  }

  ngOnDestroy(): void {
    this.elementRef.nativeElement.removeEventListener('click', this.clickHandler, true);
    if (this.glowTimer) clearTimeout(this.glowTimer);
  }

  private onCapturedClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const action = target && (target.closest('button') as HTMLButtonElement);
    const isValidationAction =
      action &&
      (action.hasAttribute('data-validate-form') ||
        action.type === 'submit' ||
        /next|submit|selanjutnya|lanjut/i.test(action.textContent || ''));
    if (!isValidationAction || !this.skrInvalidFormFocus || this.skrInvalidFormFocus.valid) return;

    const advancesWithinCollection = /next\s+(student|sibling)/i.test(action.textContent || '');
    if (advancesWithinCollection && !this.findInvalidElement(true)) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    this.markTouched(this.skrInvalidFormFocus);

    setTimeout(() => this.revealFirstInvalid(), 0);
    this.toastr.warning(
      'Please complete the highlighted required field. / Mohon lengkapi kolom wajib yang ditandai.',
      'Required Information',
      { position: NbGlobalPhysicalPosition.TOP_RIGHT },
    );
  }

  private markTouched(control: AbstractControl): void {
    control.markAsTouched();
    if (control instanceof FormGroup || control instanceof FormArray) {
      Object.keys(control.controls).forEach((key) => this.markTouched(control.controls[key]));
    }
  }

  private revealFirstInvalid(): void {
    const invalidElement = this.findInvalidElement(true) || this.findInvalidElement(false);
    if (!invalidElement) return;

    const field = invalidElement.closest('.form-group') as HTMLElement;
    if (!field.offsetParent && this.activateOwningTab(field)) {
      setTimeout(() => this.revealFirstInvalid(), 50);
      return;
    }
    const tier = field.closest('.registration-tier') as HTMLElement;
    if (tier) this.openCustomSection(tier);

    const additionalSubsection = field.closest('.registration-additional-subsection') as HTMLElement;
    if (additionalSubsection) this.openCustomSection(additionalSubsection);

    const accordionItem = field.closest('nb-accordion-item') as HTMLElement;
    if (accordionItem) {
      const expandedControl = accordionItem.querySelector('[aria-expanded]') as HTMLElement;
      if (expandedControl && expandedControl.getAttribute('aria-expanded') === 'false') expandedControl.click();
    }

    field.classList.remove('required-field-glow');
    void field.offsetWidth;
    field.classList.add('required-field-glow');
    this.scrollVerticallyTo(field);

    const focusTarget = field.querySelector('input, textarea, select, button, [tabindex]') as HTMLElement;
    if (focusTarget) {
      setTimeout(() => {
        // Focusing normally may horizontally scroll an indented accordion body.
        // preventScroll keeps the form aligned while the vertical animation finishes.
        try {
          focusTarget.focus({ preventScroll: true });
        } catch (_error) {
          focusTarget.focus();
        }
      }, 350);
    }

    if (this.glowTimer) clearTimeout(this.glowTimer);
    this.glowTimer = setTimeout(() => field.classList.remove('required-field-glow'), 1800);
  }

  private findInvalidElement(visibleOnly: boolean): HTMLElement {
    const form = this.elementRef.nativeElement;
    return Array.from(form.querySelectorAll('.ng-invalid')).find((element: Element) => {
      if (element === form || !element.closest('.form-group')) return false;
      return !visibleOnly || !!(element as HTMLElement).offsetParent;
    }) as HTMLElement;
  }

  private activateOwningTab(field: HTMLElement): boolean {
    const hiddenProfile = field.closest('.d-none') as HTMLElement;
    if (!hiddenProfile) return false;

    const rawIndex =
      hiddenProfile.getAttribute('formgroupname') ||
      hiddenProfile.getAttribute('ng-reflect-name') ||
      hiddenProfile.getAttribute('data-profile-index');
    const index = Number(rawIndex);
    if (!Number.isInteger(index)) return false;

    const tabs = this.elementRef.nativeElement.querySelectorAll(
      '.student-tab-btn, .sibling-tab-btn, nb-tabset .tab-link',
    );
    const tab = tabs.item(index) as HTMLElement;
    if (!tab) return false;
    tab.click();
    return true;
  }

  private openCustomSection(section: HTMLElement): void {
    const header = section.querySelector(
      ':scope > .registration-tier-header, :scope > .registration-additional-subsection-header',
    ) as HTMLElement;
    if (header && header.getAttribute('aria-expanded') !== 'true') header.click();
  }

  private scrollVerticallyTo(field: HTMLElement): void {
    let scrollParent = field.parentElement;
    while (scrollParent) {
      const overflowY = window.getComputedStyle(scrollParent).overflowY;
      if (/(auto|scroll)/.test(overflowY) && scrollParent.scrollHeight > scrollParent.clientHeight) break;
      scrollParent = scrollParent.parentElement;
    }

    if (scrollParent) {
      const fieldRect = field.getBoundingClientRect();
      const parentRect = scrollParent.getBoundingClientRect();
      const top =
        scrollParent.scrollTop +
        fieldRect.top -
        parentRect.top -
        (scrollParent.clientHeight - fieldRect.height) / 2;
      scrollParent.scrollTo({ top, left: scrollParent.scrollLeft, behavior: 'smooth' });
      return;
    }

    const fieldRect = field.getBoundingClientRect();
    const top = window.pageYOffset + fieldRect.top - (window.innerHeight - fieldRect.height) / 2;
    window.scrollTo({ top, left: window.pageXOffset, behavior: 'smooth' });
  }
}
