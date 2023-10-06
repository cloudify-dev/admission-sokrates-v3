import { AfterContentInit, Directive, EventEmitter, Output } from '@angular/core';

@Directive({
  // tslint:disable-next-line
  selector: '[after-if]'
})
export class AfterIfDirective implements AfterContentInit {
  // tslint:disable-next-line
  @Output('after-if')
  public after: EventEmitter<AfterIfDirective> = new EventEmitter();

  public ngAfterContentInit(): void {
    setTimeout(() => {
      // timeout helps prevent unexpected change errors
      this.after.next(this);
    });
  }
}
