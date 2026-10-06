import { Directive, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';

/** Applies the shared parent rule to fixed external registration forms. */
@Directive({
  selector: 'form[skrParentRequirements]',
})
export class ParentConditionalRequirementsDirective implements OnInit, OnChanges, OnDestroy {
  @Input() skrParentRequirements: FormGroup;
  @Input() parentType: 'Father' | 'Mother' | 'Guardian';
  @Input() parentPrimaryContact: string;
  @Input() parentSkipForm = false;

  private nameSubscription: Subscription = null;

  ngOnInit(): void {
    this.bindNameControl();
    this.applyRequirements();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.skrParentRequirements && !changes.skrParentRequirements.firstChange) this.bindNameControl();
    setTimeout(() => this.applyRequirements(), 0);
  }

  ngOnDestroy(): void {
    if (this.nameSubscription) this.nameSubscription.unsubscribe();
  }

  private bindNameControl(): void {
    if (this.nameSubscription) this.nameSubscription.unsubscribe();
    const nameControl = this.skrParentRequirements && this.skrParentRequirements.get('parent_name');
    if (!nameControl) return;
    this.nameSubscription = nameControl.valueChanges
      .pipe(distinctUntilChanged())
      .subscribe(() => this.applyRequirements());
  }

  private applyRequirements(): void {
    if (!this.skrParentRequirements || !this.parentType) return;
    const nameControl = this.skrParentRequirements.get('parent_name');
    const active =
      !this.parentSkipForm &&
      (this.parentPrimaryContact === this.parentType || !!(nameControl && nameControl.value));
    const requiredControls = ['parent_name', 'cellular_number', 'address'];
    if (this.parentType === 'Guardian') requiredControls.splice(1, 0, 'gender');

    requiredControls.forEach((controlName) => {
      const control = this.skrParentRequirements.get(controlName);
      if (!control) return;
      const validators = [];
      if (controlName === 'cellular_number') {
        validators.push(Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/));
      }
      if (active) validators.push(Validators.required);
      control.setValidators(validators);
      control.updateValueAndValidity({ emitEvent: false });
    });
  }
}
