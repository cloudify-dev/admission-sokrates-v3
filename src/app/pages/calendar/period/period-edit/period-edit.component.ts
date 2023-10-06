import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-period-edit',
  templateUrl: './period-edit.component.html',
  styleUrls: ['./period-edit.component.scss'],
})
export class PeriodEditComponent implements OnInit {

  data = [
    {
      period_id: 1,
      name: 'Ganjil',
      shortname: 'ganjil',
    },
    {
      period_id: 2,
      name: 'Genap',
      shortname: 'genap',
    },
  ];

  form: FormGroup;
  error = null;
  period_id = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toasr: NbToastrService,
  ) {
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
    this.route.params
      .subscribe(params => {
        this.period_id = +params.period_id;
        this.getPeriod();
      });
  }

  getPeriod(): void {
    const period = this.data.find(i => i.period_id === this.period_id);
    if (period) {
      this.form.patchValue({
        name: period.name,
        shortname: period.shortname,
      });
    } else {
      this.error = 'data not found';
    }
  }

  onSubmit(): void {
    this.toasr.success('Berhasil simpan data!', 'Success');
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
