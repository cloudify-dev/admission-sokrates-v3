import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  selector: 'skr-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
}
