import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'skr-status-loading',
  templateUrl: './status-loading.component.html',
  styleUrls: ['./status-loading.component.scss'],
})
export class StatusLoadingComponent implements OnInit {

  @Input()
  show: boolean;

  @Input()
  textColor = '#f6a608';

  @Input()
  text = 'Loading';

  styles = {
    color: '#f6a608',
  };

  constructor() {
  }

  ngOnInit(): void {
    if (this.textColor) {
      this.styles.color = this.textColor;
    }
  }

}
