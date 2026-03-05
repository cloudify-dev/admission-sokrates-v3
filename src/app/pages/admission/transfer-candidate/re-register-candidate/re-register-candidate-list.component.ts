import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-re-register-candidate-list',
  templateUrl: './re-register-candidate-list.component.html',
  styleUrls: ['./re-register-candidate-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReRegisterCandidateListComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
