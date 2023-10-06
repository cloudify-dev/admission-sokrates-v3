import {NbTagComponent, NbToastRef, NbToastrService} from '@nebular/theme';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import {validationFileExtension} from '../../../../@core/data/file';
import {RoleModel} from '../../../../@core/data/roles';
import {CkeditorService} from '../../../../@core/utils/ckeditor.service';
import {FileService} from '../../../../@core/utils/file.service';
import {PageParam} from '../../../../@core/data/page';
import {ActivatedRoute, Router} from '@angular/router';
import {code} from '../../../../@core/data/code';
import {S3Model} from '../../../../@core/data/s3';
import {InformationService} from '../../../../@core/api/information.service';
import {debounceTime} from 'rxjs/operators';
import Swal from 'sweetalert2';
import {PERMISSION_ANNOUNCEMENT_ADD} from '../../../../@core/data/permissions';
import * as moment from 'moment';
import {AuthService} from '../../../../@core/api/auth.service';
import { AcademicService } from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-announcement-add',
  templateUrl: './announcement-add.component.html',
  styleUrls: ['./announcement-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnnouncementAddComponent implements OnInit {

  loading = {
    save: false,
    loadData: false,
    search: false,
    year_levels: false,
  };

  message = {
    error: null,
  };

  permission = {
    add: PERMISSION_ANNOUNCEMENT_ADD,
  };

  subscriber = {
    loadData: null,
    role: null,
    save: null,
    search: null,
    tag: null,
    year_levels: null,
  };

  validation = {
    year_levels: false,
  };

  checked = {
    checkbox: {},
  };

  yearLevels = [];
  allYearLevelsChecked = false;

  selectedRoles: RoleModel[] = [];
  roles = [];
  validRoles = [
    'KEPALASEKOLAH',
    'ADMINUNIT',
    'GURUMAPEL',
    'KURIKULUM',
    'ORANGTUA',
    'WALIKELAS',
    'STUDENT',
  ];
  filteredRoles = [];
  tags = [];
  searchItems = [];
  announceFile = [];

  checkedAll = false;
  dateValid: boolean = false;
  tag = new FormControl(null);
  form: FormGroup;
  date = new Date();
  selectedStartDate = null;
  imageChangedEvent = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    public ckeditorService: CkeditorService,
    private fileService: FileService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
    private informationService: InformationService,
    private academicService: AcademicService,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getRoles();
    this.initSearch();
  }

  initForm(): void {
    this.date.setHours(0, 0, 0, 0);
    this.form = new FormGroup({
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      year_level_id: new FormControl([]),
      year_level_ids: new FormControl([]),
      information_type_id: new FormControl(null, Validators.required),
      roles: new FormArray([], Validators.required),
      publish_start_date: new FormControl(null, Validators.required),
      publish_start_date_label: new FormControl(null, Validators.required),
      publish_end_date: new FormControl(null, Validators.required),
      publish_end_date_label: new FormControl(null, Validators.required),
      title: new FormControl(null, Validators.required),
      tags: new FormArray([]),
      content: new FormControl(null),
      attachments: new FormArray([]),
    });
  }

  initSearch(): void {
    if (this.subscriber.search) {
      this.subscriber.search.unsubscribe();
    }

    this.subscriber.search =
      this
        .tag
        .valueChanges
        .pipe(debounceTime(1000))
        .subscribe((res) => {
          if (!this.tag.value) {
            return;
          }

          this.loading.search = true;
          this.subscriber.tag =
            this
              .informationService
              .tagList({
                tag_name: this.tag.value,
              })
              .subscribe((response) => {
                if (response.status) {
                  this.searchItems = response.data;
                } else {
                  this.message.error = response.message;
                  this.toastr.danger(this.message.error, code.error.error);
                }
                this.loading.search = false;
                this.ref.detectChanges();
              }, err => {
                this.message.error = code.error.internal_server_error;
                this.toastr.danger(this.message.error, code.error.error);
                this.loading.search = false;
                this.ref.detectChanges();
              });
        });
  }

  getRoles(): void {
    this.loading.loadData = true;
    if (this.subscriber.loadData) {
      this.subscriber.loadData.unsubscribe();
    }
    this.subscriber.role = this.authService.getRoles({
      ...PageParam.encode({
        size: 100,
        offset: 0,
        sorts: [],
      }),
    })
      .subscribe(response => {
        if (response.status) {
          const data = response.data;
          if (data || data.length > 0) {
            for (let i = 0; i < this.validRoles.length; i++) {
              const index = data.findIndex(j => j.role_name === this.validRoles[i]);
              if (index !== -1) {
                this.roles.push(data[index]);
              }
            }
          }
        } else {
          this.message.error = response.message;
          this.toastr.danger(this.message.error, code.error.error);
        }
        this.loading.loadData = false;
        this.ref.detectChanges();
      }, error => {
        this.message.error = code.error.internal_server_error;
        this.toastr.danger(this.message.error, code.error.error);
        this.loading.loadData = false;
        this.ref.detectChanges();
      });
  }

  onChangeSchoolAndLocationLevel(item): void {
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.form.controls['school_level_id'].markAsTouched();
    this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);

    this.form.controls['year_level_id'].setValue([]);

    this.yearLevels = [];
    this.getFilteredRelationsYearLevels();
  }

  onChangeYearLevel(item): void {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    if (item) {
      if (this.filteredRoles.length) {
        this.getRoleForm().clear();
        this.roles.forEach((k, i) => (this.checked.checkbox[i] = false));
        this.checkedAll = false;
        return;
      }
      const filtered = this.roles.filter((i) => i.role_name === 'ORANGTUA' || i.role_name === 'STUDENT');
      this.getRoleForm().clear();
      this.checkedAll = false;
      this.roles.forEach((k, i) => (this.checked.checkbox[i] = false));
      this.filteredRoles = filtered;
    } else {
      this.getRoleForm().clear();
      this.checkedAll = false;
      this.filteredRoles.forEach((k, i) => (this.checked.checkbox[i] = false));
    }
  }

  onChangeInformationType(item): void {
    this.form.controls['information_type_id'].setValue(item ? item.information_type_id : null);

    this.markTouchedInformationType();
  }

  markTouchedInformationType(): void {
    this.form.controls['information_type_id'].markAsTouched();
  }

  onCheckedRoles(item, roles, index): void {
    const array = this.getRoleForm().value;
    const checked = array.findIndex((i) => i === item);

    if (checked < 0) {
      this.getRoleForm().push(new FormControl(item));
      this.checked.checkbox[index] = true;

      if (this.getRoleForm().value.length === roles.length) {
        this.checkedAll = true;
      }
    } else {
      this.getRoleForm().removeAt(checked);
      this.checkedAll = false;
      this.checked.checkbox[index] = false;
    }

    this.markTouchedRoles();
  }

  onCheckedAllRoles(roles): void {
    this.getRoleForm().clear();
    if (this.checkedAll) {
      this.checkedAll = false;
      roles.forEach((k, i) => (this.checked.checkbox[i] = false));
      return;
    }
    for (const role of roles) {
      this.getRoleForm().push(new FormControl(role.role_id));
    }
    this.checkedAll = true;
    roles.forEach((k, i) => (this.checked.checkbox[i] = true));

    this.markTouchedRoles();
  }

  markTouchedRoles(): void {
    this.form.controls['roles'].markAsTouched();
  }

  onAddTag(): void {
    const tagName = this.tag.value;

    if (!tagName) {
      this.toastr.warning('Please Input Tag First!', code.warning.warning, {
        preventDuplicates: true,
        duration: 0,
      });
      return;
    }

    if (tagName.length < 3) {
      return;
    }

    const existedTag = this.searchItems.find((i) => i.tag_name === tagName);
    const tagIsSelected = this.form.controls['tags'].value.find((i) => i.tag_name === tagName);

    if (tagIsSelected) {
      this.tag.setValue(null);
      return;
    }

    if (existedTag) {
      (<FormArray>this.form.controls['tags']).push(
        new FormGroup({
          tag_name: new FormControl(tagName),
          tag_id: new FormControl(existedTag.tag_id),
        }),
      );
      this.tag.setValue(null);
      return;
    }

    this.getTag().push(new FormGroup({
      tag_name: new FormControl(tagName),
      tag_id: new FormControl(null),
    }));

    this.tag.setValue(null);
  }

  onTagRemove(tagToRemove: NbTagComponent): void {
    const index = this.form.controls['tags'].value.findIndex((i) => i.tag_name === tagToRemove.text);
    this.getTag().removeAt(index);
  }

  onAddTagBySearch(item): void {
    this.getTag().push(new FormGroup({
      tag_name: new FormControl(item.tag_name),
      tag_id: new FormControl(item.tag_id),
    }));

    this.tag.setValue(null);
    this.searchItems = [];
    this.ref.detectChanges();
  }

  onChangeDate(datepicker, item): void {
    if (datepicker === 'publish_start_date') {
      this.selectedStartDate = item;
      this.form.controls['publish_start_date'].setValue(item.toISOString());
      this.form.controls['publish_start_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
      this.form.controls['publish_start_date'].markAsTouched();
      return;
    }

    this.form.controls['publish_end_date'].setValue(item.toISOString());
    this.form.controls['publish_end_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
    this.form.controls['publish_end_date'].markAsTouched();
  }

  async fileChangeEvent(event) {
    if (!event.target.files || event.target.files.length === 0) {
      return;
    }

    const fileArray = [];

    for (let i = 0; i < event.target.files.length; i++) {
      const isFileTypeWrong = await validationFileExtension(event.target.files[i], [
        'image/jpg',
        'image/jpeg',
        'image/png',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      ]);

      if (isFileTypeWrong) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid file format !',
          text: 'Allowed format files: .jpg, .jpeg, .png, .pdf, .xls, .xlsx, .doc, .docx, .ppt, .pptx',
          confirmButtonText: 'OK',
        });
        return;
      }

      this.getAttachment().clear();

      const filename = event.target.files[i].name;
      const filesize = event.target.files[i].size;
      const filetype = event.target.files[i].type;

      if (filesize > 5000000) {
        Swal.fire({
          icon: 'error',
          title: 'File is too large !',
          text: 'Maximum file size is 5 MB',
          confirmButtonText: 'OK',
        });
        return;
      }

      const reader = new FileReader();
      let file = null;
      reader.readAsDataURL(event.target.files[i]);
      reader.onload = (_event) => {
        file = reader.result;
        this.fileService.urlToFile(file, filename, filetype).then((_file) => {
          const announceFileItem: any = _file;
          this.getAttachment().push(
            new FormGroup({
              name: new FormControl(null),
              type: new FormControl(null),
            }),
          );
          this.getAttachment().controls[i].patchValue({
            name: announceFileItem.name,
            type: announceFileItem.type,
          });
          fileArray.push(announceFileItem);
          this.ref.detectChanges();
        });
      };
    }
    this.announceFile = fileArray;
  }

  getAttachment(): FormArray {
    return this.form.controls['attachments'] as FormArray;
  }

  getTag(): FormArray {
    return this.form.controls['tags'] as FormArray;
  }

  getRoleForm(): FormArray {
    return this.form.get('roles') as FormArray;
  }

  onCheckDateValid(): void {
    if (this.form.controls['publish_start_date'].value && this.form.controls['publish_end_date'].value) {
      const startDate = moment(new Date(this.form.controls['publish_start_date'].value)).format('YYYY-MM-DD');
      const endDate = moment(new Date(this.form.controls['publish_end_date'].value)).format('YYYY-MM-DD');
      if (startDate && endDate) {
        if (startDate > endDate || endDate < startDate) {
          this.dateValid = false;
        } else {
          this.dateValid = true;
        }
      }
    }
  }

  AttachmentUpload(toast: NbToastRef, s3: S3Model, file: File): void {
    this.fileService.uploadFile(s3, file).subscribe(
      (res) => {
        this.toastr.success(code.success.file_upload_succeed, 'Attachment File', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });

        toast.close();

        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.file_upload_error, 'Attachment File', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });

        toast.close();

        this.ref.detectChanges();
      },
    );
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }

    let toast: NbToastRef | null = null;
    if (this.announceFile.length) {
      toast = this.toastr.info(code.info.running_in_background, 'Uploading Attachment File', {
        destroyByClick: false,
        duration: 0,
        icon: 'square',
        toastClass: 'bg-none',
        hasIcon: true,
      });
    }

    const startDate = moment(new Date(this.form.controls['publish_start_date'].value)).format('YYYY-MM-DD');
    const endDate = moment(new Date(this.form.controls['publish_end_date'].value)).format('YYYY-MM-DD');
    if (startDate && endDate) {
      if (startDate === endDate) {
        const value = new Date(this.form.controls['publish_end_date'].value);
        value.setHours(23, 59, 59, 0);
        this.form.controls['publish_end_date'].setValue(value.toISOString());
      }
    }

    if (this.subscriber.save) {
      this.subscriber.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscriber.save =
      this
        .informationService
        .announcementSave(this.form.value)
        .subscribe(
          (response: any) => {
            if (response.status) {
              this.toastr.success('Add Announce Data Success', 'Success');
              if (toast) {
                let index = 0;
                for (const s3 of response.data.announcement.s3) {
                  this.AttachmentUpload(toast, s3, this.announceFile[index]);
                  index++;
                }
              }
              this.loading.loadData = false;
              this.ref.detectChanges();
              this.onCancel();
            } else {
              if (toast) {
                toast.close();
              }
              this.toastr.danger(response.message, 'Error');
              this.loading.loadData = false;
              this.ref.detectChanges();
            }
          }, err => {
            if (toast) {
              toast.close();
            }
            this.toastr.danger('Internal Server Error', 'Error');
            this.loading.loadData = false;
            this.ref.detectChanges();
          });
  }

  onCancel(): void {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  getFilteredRelationsYearLevels(): void {
    if (this.form.value.school_level_id !== null && this.form.value.academic_year !== null) {

      if (this.subscriber.year_levels) {
        this.subscriber.year_levels.unsubscribe();
      }

      this.loading.year_levels = true;
      this.subscriber.year_levels =
        this
          .academicService
          .getFilteredRelationsYearLevels({
            school_level_id: this.form.value.school_level_id,
            school_location_id: this.form.value.school_location_id,
            group_by_pathway: true,
            is_multiple_period: false,
          })
          .subscribe(res => {
            if (res.status) {
              this.yearLevels = res.data;
              for (const yearLevel of this.yearLevels) {
                yearLevel.is_checked = false;
              }
            } else {
              this.toastr.danger(res.message, code.error.error);
            }
            this.loading.year_levels = false;
            this.ref.detectChanges();
          }, err => {
            this.toastr.danger(code.error.internal_server_error, code.error.error);
            this.loading.year_levels = false;
            this.ref.detectChanges();
          });
    }
  }

  onCheckAllYearLevel(item): void {
    this.yearLevels.forEach(i => i.is_checked = item);
    this.validateYearLevels();
  }

  onCheckYearLevel(item, index): void {
    this.yearLevels[index].is_checked = item;
    this.validateYearLevels();
  }

  validateYearLevels(): void {
    const valid = this.yearLevels.filter(i => i.is_checked).length;
    this.allYearLevelsChecked = valid === this.yearLevels.length;
    if (valid === 0) {
      this.validation.year_levels = false;
      return;
    }

    this.validation.year_levels = true;

    const yearLevelIds = this.yearLevels.filter(i => i.is_checked).map(i => i.year_level_id);

    this.form.get('year_level_ids').setValue(yearLevelIds);

    if (yearLevelIds.length > 0) {

      if (this.filteredRoles.length) {
        this.getRoleForm().clear();
        this.roles.forEach((k, i) => (this.checked.checkbox[i] = false));
        this.checkedAll = false;
        return;
      }
      const filtered = this.roles.filter((i) => i.role_name === 'ORANGTUA' || i.role_name === 'STUDENT');
      this.getRoleForm().clear();
      this.checkedAll = false;
      this.roles.forEach((k, i) => (this.checked.checkbox[i] = false));
      this.filteredRoles = filtered;

    } else {

      this.getRoleForm().clear();
      this.checkedAll = false;
      this.filteredRoles.forEach((k, i) => (this.checked.checkbox[i] = false));

    }

  }

}

