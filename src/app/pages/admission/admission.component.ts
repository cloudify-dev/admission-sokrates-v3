import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-admission',
  templateUrl: './admission.component.html',
  styleUrls: ['./admission.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
