import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-period-add',
  templateUrl: './period-add.component.html',
  styleUrls: ['./period-add.component.scss'],
})

export class PeriodAddComponent implements OnInit {

  test1: number = 1;
  test2: number = 2;
  test3: string = 'asdfasdf';

  model = {
    name: null,
    shortname: null,
  };

  form: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toasr: NbToastrService,
  ) {
    // console.log(this.test1);

    this.form = new FormGroup({
      'name': new FormControl(null, {
        validators: [
          Validators.required,
        ],
      }),
      shortname: new FormControl(null, {
        validators: [
          Validators.required,
          Validators.maxLength(5),
        ],
      }),
    });
  }

  ngOnInit(): void {
    // console.log(this.test2);
  }

  onSubmit(): void {
    // console.log('submitted', this.form);
    this.toasr.success('Berhasil simpan data!', 'Success');
    this.router.navigate(['../'], {relativeTo: this.route});
  }

}
