import {Directive, AfterContentChecked, TemplateRef, ViewContainerRef, Input} from '@angular/core';

@Directive({selector: '[skrColumnHideDesktop]'})
export class ColumnHideDesktopDirective implements AfterContentChecked {

  private _visible = false;

  constructor(private _templateRef: TemplateRef<any>,
              private _viewContainer: ViewContainerRef) {

  }

  ngAfterContentChecked() {
    if (window.innerWidth < 768) {
      this.show();
    } else {
      this.hide();
    }
  }

  private show() {
    if (this._visible) {
      return;
    }
    this._viewContainer.createEmbeddedView(this._templateRef);
    this._visible = true;
  }

  private hide() {
    if (!this._visible) {
      return;
    }
    this._viewContainer.clear();
    this._visible = false;
  }

}
