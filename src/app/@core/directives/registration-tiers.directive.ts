import { AfterViewInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';

interface RegistrationSectionState {
  item: HTMLElement;
  requiredTarget: HTMLElement;
  additionalSection: HTMLElement;
  additionalTarget: HTMLElement;
  fields: HTMLElement[];
}

/**
 * Adds the Required/Additional presentation tiers to an existing registration
 * accordion without recreating its Angular form controls. Field containers are
 * moved in the DOM, so their bindings, values, and submission payload stay intact.
 */
@Directive({
  selector: '[skrRegistrationTiers]',
})
export class RegistrationTiersDirective implements AfterViewInit, OnDestroy {
  @Input() skrRegistrationTiers = '';

  private observer: MutationObserver = null;
  private sections: RegistrationSectionState[] = [];
  private requiredMaster: HTMLElement = null;
  private requiredBody: HTMLElement = null;
  private additionalMaster: HTMLElement = null;
  private additionalBody: HTMLElement = null;
  private requiredCount: HTMLElement = null;
  private additionalCount: HTMLElement = null;
  private updateTimer: any = null;
  private reorganizing = false;

  constructor(private elementRef: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    setTimeout(() => this.initialize(), 0);
  }

  ngOnDestroy(): void {
    if (this.observer) this.observer.disconnect();
    if (this.updateTimer) clearTimeout(this.updateTimer);
  }

  private initialize(): void {
    const accordion = this.elementRef.nativeElement;
    if (!accordion || accordion.dataset.registrationTiersReady === 'true') return;

    const items = Array.from(accordion.children).filter(
      (child: Element) => child.tagName.toLowerCase() === 'nb-accordion-item',
    ) as HTMLElement[];
    if (!items.length || !accordion.parentElement) return;

    accordion.dataset.registrationTiersReady = 'true';
    accordion.classList.add('registration-subsection-accordion');

    const layout = document.createElement('div');
    layout.className = 'registration-tier-layout';

    this.requiredMaster = this.createMasterSection('Required Information', 'Informasi Wajib', true);
    this.requiredBody = this.requiredMaster.querySelector('.registration-tier-body');
    this.requiredCount = this.requiredMaster.querySelector('.registration-tier-count');

    this.additionalMaster = this.createMasterSection('Additional Information', 'Informasi Tambahan', false);
    this.additionalBody = this.additionalMaster.querySelector('.registration-tier-body');
    this.additionalCount = this.additionalMaster.querySelector('.registration-tier-count');

    accordion.parentElement.insertBefore(layout, accordion);
    layout.appendChild(this.requiredMaster);
    layout.appendChild(this.additionalMaster);
    this.requiredBody.appendChild(accordion);

    items.forEach((item, index) => this.registerSection(item, index));
    this.organizeFields();

    this.observer = new MutationObserver(() => this.scheduleOrganize());
    this.observer.observe(layout, { childList: true, subtree: true, characterData: true });
  }

  private createMasterSection(english: string, indo: string, expanded: boolean): HTMLElement {
    const section = document.createElement('section');
    section.className = `registration-tier ${expanded ? 'is-expanded' : ''}`;

    const header = document.createElement('button');
    header.type = 'button';
    header.className = 'registration-tier-header';
    header.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    header.innerHTML = `
      <span class="registration-tier-title text-uppercase">
        <strong>${english}</strong>
        <em>${indo}</em>
      </span>
      <span class="registration-tier-meta">
        <span class="registration-tier-count"></span>
        <span class="registration-tier-chevron" aria-hidden="true">⌄</span>
      </span>`;

    const body = document.createElement('div');
    body.className = 'registration-tier-body';
    body.hidden = !expanded;

    header.addEventListener('click', () => {
      const open = header.getAttribute('aria-expanded') !== 'true';
      header.setAttribute('aria-expanded', open ? 'true' : 'false');
      section.classList.toggle('is-expanded', open);
      body.hidden = !open;
    });

    section.appendChild(header);
    section.appendChild(body);
    return section;
  }

  private registerSection(item: HTMLElement, index: number): void {
    const header = item.querySelector('nb-accordion-item-header');
    const itemBody = item.querySelector('nb-accordion-item-body .item-body') as HTMLElement;
    if (!header || !itemBody) return;

    const requiredTarget = this.findFieldRow(itemBody);
    if (!requiredTarget) return;

    const additionalSection = document.createElement('section');
    additionalSection.className = 'registration-additional-subsection';
    additionalSection.dataset.sectionIndex = `${index}`;

    const additionalHeader = document.createElement('button');
    additionalHeader.type = 'button';
    additionalHeader.className = 'registration-additional-subsection-header';
    additionalHeader.setAttribute('aria-expanded', 'false');
    const translatedTitle = header.querySelector('.text-uppercase') as HTMLElement;
    additionalHeader.innerHTML = `<span class="text-uppercase">${
      translatedTitle ? translatedTitle.innerHTML : header.textContent
    }</span><span class="registration-tier-chevron">⌄</span>`;

    const additionalContent = document.createElement('div');
    additionalContent.className = 'registration-additional-subsection-body';
    additionalContent.hidden = true;

    const additionalTarget = document.createElement('div');
    additionalTarget.className = 'row';
    additionalContent.appendChild(additionalTarget);
    additionalHeader.addEventListener('click', () => {
      const open = additionalHeader.getAttribute('aria-expanded') !== 'true';
      additionalHeader.setAttribute('aria-expanded', open ? 'true' : 'false');
      additionalSection.classList.toggle('is-expanded', open);
      additionalContent.hidden = !open;
    });

    additionalSection.appendChild(additionalHeader);
    additionalSection.appendChild(additionalContent);
    this.additionalBody.appendChild(additionalSection);

    const fields = this.findFields(item);
    fields.forEach((field) => {
      field.dataset.registrationSectionIndex = `${index}`;
    });

    this.sections.push({ item, requiredTarget, additionalSection, additionalTarget, fields });
  }

  private findFieldRow(itemBody: HTMLElement): HTMLElement {
    const rows = Array.from(itemBody.querySelectorAll('.row')) as HTMLElement[];
    return rows.find((row) => this.findFields(row).length > 0) || itemBody;
  }

  private findFields(root: HTMLElement): HTMLElement[] {
    return (Array.from(root.querySelectorAll('.form-group')) as HTMLElement[]).filter((field) => {
      const closestItem = field.closest('nb-accordion-item');
      const rootItem = root.closest('nb-accordion-item');
      return !rootItem || closestItem === rootItem;
    });
  }

  private isRequired(field: HTMLElement): boolean {
    if (field.querySelector('[required], [aria-required="true"]')) return true;
    return (Array.from(field.querySelectorAll('label .text-danger, label.text-danger')) as HTMLElement[]).some(
      (marker) => (marker.textContent || '').indexOf('*') !== -1,
    );
  }

  private scheduleOrganize(): void {
    if (this.reorganizing) return;
    if (this.updateTimer) clearTimeout(this.updateTimer);
    this.updateTimer = setTimeout(() => this.organizeFields(), 0);
  }

  private organizeFields(): void {
    if (!this.requiredMaster || !this.additionalMaster) return;
    this.reorganizing = true;

    let requiredTotal = 0;
    let additionalTotal = 0;

    this.sections.forEach((section) => {
      const discovered = [
        ...this.findFields(section.item),
        ...this.findFields(section.additionalTarget),
      ].filter((field, index, fields) => fields.indexOf(field) === index);
      discovered.forEach((field) => {
        if (section.fields.indexOf(field) === -1) section.fields.push(field);
      });

      let requiredInSection = 0;
      let additionalInSection = 0;
      section.fields.forEach((field) => {
        if (this.isRequired(field)) {
          requiredInSection++;
          if (field.parentElement !== section.requiredTarget) section.requiredTarget.appendChild(field);
        } else {
          additionalInSection++;
          if (field.parentElement !== section.additionalTarget) section.additionalTarget.appendChild(field);
        }
      });

      requiredTotal += requiredInSection;
      additionalTotal += additionalInSection;
      section.item.style.display = requiredInSection ? '' : 'none';
      section.additionalSection.style.display = additionalInSection ? '' : 'none';
    });

    this.requiredMaster.style.display = requiredTotal ? '' : 'none';
    this.additionalMaster.style.display = additionalTotal ? '' : 'none';
    this.requiredCount.textContent = requiredTotal ? `${requiredTotal}` : '';
    this.additionalCount.textContent = additionalTotal ? `${additionalTotal}` : '';

    setTimeout(() => (this.reorganizing = false), 0);
  }
}
