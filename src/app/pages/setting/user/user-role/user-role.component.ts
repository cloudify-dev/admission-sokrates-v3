import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {AuthService} from '../../../../@core/api/auth.service';
import {ActivatedRoute, Router} from '@angular/router';
import {NbToastrService} from '@nebular/theme';
import {code} from '../../../../@core/data/code';
import {UserModel} from '../../../../@core/data/users';
import {RoleModel} from '../../../../@core/data/roles';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {AcademicService} from '../../../../@core/api/academic.service';
import {SchoolModel} from '../../../../@core/data/school';

@Component({
  selector: 'skr-user-role',
  templateUrl: './user-role.component.html',
  styleUrls: ['./user-role.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserRoleComponent implements OnInit {

  userId: number = null;
  user: UserModel = null;

  loading = {
    init: true,
    save: false,
    school_locations: false,
    roles: false,
  };
  error = null;

  schoolLocations: Array<any> = [];
  roles: Array<RoleModel> = [];

  form: FormGroup;

  constructor(
    private authService: AuthService,
    private academicService: AcademicService,
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
  ) {
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      'user_id': new FormControl(null, Validators.required),
      'school_locations': new FormArray([]),
    });

    this.route.params
      .subscribe(params => {
        this.userId = +params.id;

        this.userGet();
      });
  }

  formGetSchoolLocations() {
    return this.form.controls['school_locations'] as FormArray;
  }

  formGetSchoolLocation(schoolLocationIdx: number) {
    return this.formGetSchoolLocations().at(schoolLocationIdx);
  }

  formGetSchoolLocationRoles(schoolLocationIdx: number) {
    return this.formGetSchoolLocation(schoolLocationIdx).get('roles') as FormArray;
  }

  userGet(): void {
    this.loading.init = true;
    this.authService.getUserDetail(this.userId)
      .subscribe(res => {
        if (res.status) {
          this.user = res.data;

          this.userRoleGet();
        } else {
          this.toastr.danger(res.message, code.error.error);
          this.loading.init = false;
        }
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.init = false;
        this.ref.markForCheck();
      });
  }

  userRoleGet() {
    this.authService.userRoleGet(this.userId)
      .subscribe(res => {
        if (res.status) {

          if (res.data.length === 0) {
            this.form = new FormGroup({

              'user_id': new FormControl(this.user.user_id, Validators.required),
              'school_locations': new FormArray([
                new FormGroup({
                  'id': new FormControl(null, Validators.required),
                  'school_location_id': new FormControl(null, Validators.required),
                  'school_level_id': new FormControl(null, Validators.required),
                  'roles': new FormArray([
                    new FormGroup({
                      'role_id': new FormControl(null, Validators.required),
                    }),
                  ]),
                }),
              ]),
            });
          } else {

            this.form = new FormGroup({
              'user_id': new FormControl(this.user.user_id, Validators.required),
              'school_locations': new FormArray([]),
            });

            const schoolLocations = [];
            res.data.forEach(role => {
              role.relations.forEach(relation => {
                schoolLocations.push({
                  id: relation.school_location_id + '-' + relation.school_level_id,
                  school_location_id: relation.school_location_id,
                  school_level_id: relation.school_level_id,
                });
              });
            });

            const schoolLocationsUnique = [...new Map(schoolLocations.map(item => [item['id'], item])).values()];
            if (schoolLocationsUnique.length > 0) {
              schoolLocationsUnique.forEach(i => {
                const formGroup = new FormGroup({
                  'id': new FormControl(i.id, Validators.required),
                  'school_location_id': new FormControl(i.school_location_id, Validators.required),
                  'school_level_id': new FormControl(i.school_level_id, Validators.required),
                  'roles': new FormArray([]),
                });

                res.data.forEach(role => {
                  role.relations.forEach(relation => {
                    if (
                      relation.school_location_id === i.school_location_id
                      && relation.school_level_id === i.school_level_id
                    ) {

                      (formGroup.controls['roles'] as FormArray).push(new FormGroup({
                        'role_id': new FormControl(role.role_id, Validators.required),
                      }));
                    }
                  });
                });

                this.formGetSchoolLocations().push(formGroup);
              });
            } else {

              const formGroup = new FormGroup({
                'id': new FormControl(null, Validators.required),
                'school_location_id': new FormControl(null, Validators.required),
                'school_level_id': new FormControl(null, Validators.required),
                'roles': new FormArray([]),
              });

              res.data.forEach(role => {
                (formGroup.controls['roles'] as FormArray).push(new FormGroup({
                  'role_id': new FormControl(role.role_id, Validators.required),
                }));
              });

              this.formGetSchoolLocations().push(formGroup);
            }
          }

          this.getRoles();
          this.getSchoolLocations();
        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        this.loading.init = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.init = false;
        this.ref.markForCheck();
      });
  }

  getSchoolLocations() {
    this.loading.school_locations = true;
    this.academicService.getFilteredSchoolLevelAndLocations({})
      .subscribe(res => {
        if (res.status) {
          this.schoolLocations = res.data.map(i => {
            return {
              ...i,
              id: i.school_location_id + '-' + i.school_level_id,
            };
          });
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.school_locations = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.school_locations = false;
        this.ref.markForCheck();
      });
  }

  getRoles() {
    this.loading.roles = true;
    this.authService.getRoles({
      size: 100,
      offset: 0,
    }, true)
      .subscribe(res => {
        if (res.status) {
          this.roles = res.data;
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.roles = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.roles = false;
        this.ref.markForCheck();
      });
  }

  onChangeSchoolLocation(schoolLocationIdx, event) {
    this.formGetSchoolLocation(schoolLocationIdx).get('school_location_id').patchValue(event ? event.school_location_id : null);
    this.formGetSchoolLocation(schoolLocationIdx).get('school_level_id').patchValue(event ? event.school_level_id : null);
  }

  onPushSchoolLocation() {
    this.formGetSchoolLocations().push(new FormGroup({
      'id': new FormControl(null, Validators.required),
      'school_location_id': new FormControl(null, Validators.required),
      'school_level_id': new FormControl(null, Validators.required),
      'roles': new FormArray([
        new FormGroup({
          'role_id': new FormControl(null, Validators.required),
        }),
      ]),
    }));
  }

  onRemoveSchoolLocation(schoolLocationIdx) {
    if (this.formGetSchoolLocations().length <= 1) {
      return;
    }

    this.formGetSchoolLocations().removeAt(schoolLocationIdx);
  }

  onPushSchoolLocationRole(schoolLocationIdx) {
    this.formGetSchoolLocationRoles(schoolLocationIdx).push(new FormGroup({
      'role_id': new FormControl(null, Validators.required),
    }));
  }

  onRemoveSchoolLocationRole(schoolLocationIdx, roleIdx) {
    if (this.formGetSchoolLocationRoles(schoolLocationIdx).length <= 1) {
      return;
    }
    this.formGetSchoolLocationRoles(schoolLocationIdx).removeAt(roleIdx);
  }

  onCancel() {
    this.router.navigate(['.'], {relativeTo: this.route.parent});
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    const value = this.form.value;
    const data: {
      user_id: number,
      roles: Array<RoleModel>,
    } = {
      user_id: this.userId,
      roles: [],
    };

    value.school_locations.forEach(i => {
      i.roles.forEach(j => {

        const roleIdx = data.roles.findIndex(k => k.role_id === j.role_id);

        if (roleIdx <= -1) {
          data.roles.push({
            role_id: j.role_id,
            relations: [{
              school_location_id: i.school_location_id,
              school_level_id: i.school_level_id,
            }],
          });
        } else {
          data.roles[roleIdx]
            .relations
            .push({
              school_location_id: i.school_location_id,
              school_level_id: i.school_level_id,
            });
        }
      });
    });

    this.loading.save = true;
    this.authService.userRoleUpdate(this.userId, data)
      .subscribe(res => {
        if (res.status) {
          this.toastr.success(code.success.data_updated, code.success.success);

          this.router.navigate(['../../'], {relativeTo: this.route});
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.save = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.save = false;
        this.ref.markForCheck();
      });
  }

}
