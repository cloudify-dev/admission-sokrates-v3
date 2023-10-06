import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';

@Component({
  selector: 'skr-graduate-status',
  templateUrl: './graduate-status.component.html',
  styleUrls: ['./graduate-status.component.scss'],
})
export class GraduateStatusComponent implements OnInit {

    form: FormGroup;
    error = null;
    isLoading = false;
    isSaving = false;

    constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {

  }

    ngOnInit(): void {

    }

    onChangeAcademicYear(params) {
    }

}
