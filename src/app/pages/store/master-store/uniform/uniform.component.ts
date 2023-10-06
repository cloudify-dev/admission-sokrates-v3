import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-uniform',
  templateUrl: './uniform.component.html',
  styleUrls: ['./uniform.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UniformComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
