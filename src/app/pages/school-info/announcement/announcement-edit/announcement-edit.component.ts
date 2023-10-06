import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from '@angular/forms';
import { NbTagComponent, NbToastRef, NbToastrService } from '@nebular/theme';
import {validationFileExtension} from '../../../../@core/data/file';
import {RoleModel} from '../../../../@core/data/roles';
import {CkeditorService} from '../../../../@core/utils/ckeditor.service';
import { FileService } from '../../../../@core/utils/file.service';
import { PageParam } from '../../../../@core/data/page';
import { ActivatedRoute, Router } from '@angular/router';
import { code } from '../../../../@core/data/code';
import { S3Model } from '../../../../@core/data/s3';
import { InformationService } from '../../../../@core/api/information.service';
import { debounceTime } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';
import { PERMISSION_ANNOUNCEMENT_EDIT } from '../../../../@core/data/permissions';
import * as moment from 'moment';
import {AuthService} from '../../../../@core/api/auth.service';
import {LocalStorageService} from '../../../../@core/utils/local-storage.service';
import {AcademicService} from '../../../../@core/api/academic.service';

@Component({
  selector: 'skr-announcement-edit',
  templateUrl: './announcement-edit.component.html',
  styleUrls: ['./announcement-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnnouncementEditComponent implements OnInit, OnDestroy {

  form: FormGroup;
  date = new Date();
  selectedStartDate = new Date();
  datas = null;
  announcementId = null;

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

  checked = {
    checkbox: {},
  };
  checkedAll = false;

  dateAfterToday = {};
  dateValid: boolean = true;

  tag: FormControl;
  tags = [];

  announceFile = [];
  imageChangedEvent = null;

  loading = {
    save: false,
    loadData: false,
    year_levels: false,
  };

  validation = {
    year_levels: false,
  };

  message = {
    error: null,
  };

  searchItems = [];
  searchSubscription: Subscription;

  deletedTags = [];
  deletedAttachments = [];
  deletedRoles = [];

  localStorageName = {
    school_level_and_location: 'client.select_school_level_and_location_filtered',
    year_level: 'client.select_year_level_filtered',
  };

  permission = {
    edit: PERMISSION_ANNOUNCEMENT_EDIT,
  };

  subscriber = {
    loadData: null,
    role: null,
    save: null,
    year_levels: null,
  };

  yearLevels = [];
  allYearLevelsChecked = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NbToastrService,
    public ckeditorService: CkeditorService,
    private fileService: FileService,
    private ref: ChangeDetectorRef,
    public authService: AuthService,
    private localStorageService: LocalStorageService,
    private informationService: InformationService,
    private academicService: AcademicService,
  ) { }

  ngOnInit(): void {
    this.date.setHours(0, 0, 0, 0);
    this.form = new FormGroup({
      school_location_id: new FormControl(null, Validators.required),
      school_level_id: new FormControl(null, Validators.required),
      school_short_name: new FormControl({value: null, disabled: true}, Validators.required),
      year_level_name: new FormControl({value: null, disabled: true}, Validators.required),
      year_level_id: new FormControl(null),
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

    this.tag = new FormControl(null);
    this.router.events.subscribe(response => {
      this.localStorageService.removeItem(this.localStorageName.school_level_and_location);
      this.localStorageService.removeItem(this.localStorageName.year_level);
    });

    this.route.params
      .subscribe(params => {
        this.announcementId = params.id;
        this.getRoles();
        this.getAnnouncement();
      });

    this.searchSubscription = this.tag.valueChanges.pipe(
      debounceTime(1000)).subscribe(res => {
      if (!this.tag.value) {
        return;
      }
      this.informationService.tagList({
        tag_name: this.tag.value,
      })
        .subscribe(response => {
          this.searchItems = response.data;
        });
    });

  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  getAnnouncement() {
    this.loading.loadData = true;
    if (this.subscriber.loadData) {
      this.subscriber.loadData.unsubscribe();
    }
    this.subscriber.loadData = this.informationService.announcementDetail(this.announcementId)
      .subscribe(response => {
        if (response.status) {
          this.datas = response.data;

          let roleArray = this.roles;
          this.selectedStartDate = new Date(this.datas.publish_start_date);
          this.form.patchValue({
            school_location_id: this.datas.school_location_id,
            school_level_id: this.datas.school_level_id,
            year_level_id: this.datas.year_level_id,
            school_short_name: this.datas.school_short_name,
            year_level_name: this.datas.year_level_name,
            information_type_id: this.datas.information_type_id,
            publish_start_date_label: moment(new Date(this.datas.publish_start_date)).format('MMM DD, YYYY'),
            publish_start_date: new Date(this.datas.publish_start_date),
            publish_end_date_label: moment(new Date(this.datas.publish_end_date)).format('MMM DD, YYYY'),
            publish_end_date: new Date(this.datas.publish_end_date),
            title: this.datas.title,
            content: this.datas.content,
          });
          this.getFilteredRelationsYearLevels();
          this.onCheckDateValid();

          if (this.form.controls['year_level_id'].value) {
            if (this.filteredRoles.length > 0) {
              this.getRoleForm().clear();
              this.roles.forEach((k, i) => this.checked.checkbox[i] = false);
              this.checkedAll = false;
              return;
            }
            const filtered = this.roles.filter(i => i.role_name === 'ORANGTUA' || i.role_name === 'STUDENT');
            this.getRoleForm().clear();
            this.checkedAll = false;
            this.roles.forEach((k, i) => this.checked.checkbox[i] = false);
            this.filteredRoles = filtered;
            roleArray = filtered;
          }

          for (const attachment of this.datas.attachments) {
            this.getAttachment().push(new FormGroup({
              name: new FormControl(attachment.attachment_name),
              type: new FormControl(attachment.attachment_mime),
              attachment_id: new FormControl(attachment.attachment_id),
            }));
          }

          for (const role of this.datas.roles) {
            this.getRoleForm().push(new FormGroup({
              role_id: new FormControl(role.role_id),
              information_role_id: new FormControl(role.information_role_id),
            }));
            const index = roleArray.findIndex(i => i.role_id === role.role_id);
            this.checked.checkbox[index] = true;
          }

          if (this.getRoleForm().value.length === roleArray.length) {
            this.checkedAll = true;
          }

          for (const tag of this.datas.tags) {
            if (tag.tag_id) {
              (<FormArray>this.form.controls['tags']).push(new FormGroup({
                tag_id: new FormControl(tag.tag_id),
                tag_name: new FormControl(tag.tag_name),
                information_tag_id: new FormControl(tag.information_tag_id),
              }));
            }
          }

        } else {
          this.message.error = response.message;
          this.toastr.danger(response.message);
        }
        this.loading.loadData = false;
        this.ref.detectChanges();
      }, error => {
        this.message.error = code.error.internal_server_error;
        this.toastr.danger(code.error.internal_server_error);
        this.loading.loadData = false;
        this.ref.detectChanges();
      });
  }

  getRoles() {
    if (this.subscriber.role) {
      this.subscriber.role.unsubscribe();
    }

    this.loading.loadData = true;
    this.subscriber.role =
      this
        .authService
        .getRoles({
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
            this.toastr.danger(response.message);
          }
          this.loading.loadData = false;
          this.ref.detectChanges();
        }, error => {
          this.message.error = code.error.internal_server_error;
          this.toastr.danger(code.error.internal_server_error);
          this.ref.detectChanges();
          this.loading.loadData = false;
        });
  }

  markTouchedSchoolAndLocationLevel() {
    this.form.controls['school_location_id'].markAsTouched();
    this.form.controls['school_level_id'].markAsTouched();
  }

  onChangeYearLevel(item) {
    this.form.controls['year_level_id'].setValue(item ? item.year_level_id : null);

    if (item) {
      const deletedRoles = this.getRoleForm().value.filter(i => i.information_role_id);
      if (deletedRoles.length) {
        for (const deletedRole of deletedRoles) {
          this.deletedRoles.push(deletedRole);
        }
      }
      if (this.filteredRoles.length) {
        this.getRoleForm().clear();
        this.roles.forEach((k, i) => this.checked.checkbox[i] = false);
        this.checkedAll = false;
        return;
      }
      const filtered = this.roles.filter(i => i.role_name === 'ORANGTUA' || i.role_name === 'STUDENT');
      this.getRoleForm().clear();
      this.checkedAll = false;
      this.roles.forEach((k, i) => this.checked.checkbox[i] = false);
      this.filteredRoles = filtered;
    } else {
      this.getRoleForm().clear();
      this.checkedAll = false;
      this.filteredRoles.forEach((k, i) => this.checked.checkbox[i] = false);
    }

  }

  onChangeInformationType(item) {
    this.form.controls['information_type_id'].setValue(item ? item.information_type_id : null);

    this.markTouchedInformationType();
  }

  markTouchedInformationType() {
    this.form.controls['information_type_id'].markAsTouched();
  }

  getRoleForm() {
    return <FormArray> this.form.get('roles');
  }

  onCheckedRoles(item, roles, index) {
    const array = this.getRoleForm().value;
    const checked = array.findIndex(i => i.role_id === item);

    if (checked < 0) {
      this.getRoleForm().push(new FormGroup({
        role_id: new FormControl(item),
        information_role_id: new FormControl(null),
      }));
      this.checked.checkbox[index] = true;

      if (this.getRoleForm().value.length === roles.length) {
        this.checkedAll = true;
      }
    } else {
      if (array[checked].information_role_id) {
        this.deletedRoles.push(array[checked]);
      }
      this.getRoleForm().removeAt(checked);
      this.checkedAll = false;
      this.checked.checkbox[index] = false;
    }
    this.markTouchedRoles();
  }

  onCheckedAllRoles(roles) {
    const deletedRoles = this.getRoleForm().value.filter(i => i.information_role_id);
    if (deletedRoles.length) {
      for (const deletedRole of deletedRoles) {
        this.deletedRoles.push(deletedRole);
      }
    }
    this.getRoleForm().clear();
    if (this.checkedAll) {
      this.checkedAll = false;
      roles.forEach((k, i) => this.checked.checkbox[i] = false);
      return;
    }
    for (const role of roles) {
      this.getRoleForm().push(new FormControl(role.role_id));
    }
    this.checkedAll = true;
    roles.forEach((k, i) => this.checked.checkbox[i] = true);

    this.markTouchedRoles();
  }

  markTouchedRoles() {
    this.form.controls['roles'].markAsTouched();
  }

  onChangeDate(datepicker, item) {
    if (datepicker === 'publish_start_date') {
      this.selectedStartDate = item;
      this.form.controls['publish_start_date'].setValue(item.toISOString());
      this.form.controls['publish_start_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
      this.form.controls['publish_start_date'].markAsTouched();
      this.ref.detectChanges();
      return;
    }
    if (datepicker === 'publish_end_date') {
      this.form.controls['publish_end_date'].setValue(item.toISOString());
      this.form.controls['publish_end_date_label'].setValue(moment(new Date(item)).format('MMM DD, YYYY'));
      this.form.controls['publish_end_date'].markAsTouched();
      this.ref.detectChanges();
      return;
    }
  }

  onAddTag() {
    const tagName = this.tag.value;

    if (tagName.length < 3) {
      return;
    }

    const existedTag = this.searchItems.find(i => i.tag_name === tagName);
    const tagIsSelected = this.form.controls['tags'].value.find(i => i.tag_name === tagName);

    if (tagIsSelected) {
      this.tag.setValue(null);
      return;
    }

    if (existedTag) {
      (<FormArray>this.form.controls['tags']).push(new FormGroup({
        tag_name: new FormControl(tagName),
        tag_id: new FormControl(existedTag.tag_id),
      }));
      this.tag.setValue(null);
      return;
    }

    (<FormArray>this.form.controls['tags']).push(new FormGroup({
      tag_name: new FormControl(tagName),
      tag_id: new FormControl(null),
    }));

    this.tag.setValue(null);
  }

  onTagRemove(tagToRemove: NbTagComponent): void {
    const index = this.form.controls['tags'].value.findIndex(i => i.tag_name === tagToRemove.text);
    if (this.form.controls['tags'].value[index].information_tag_id) {
      this.deletedTags.push(this.form.controls['tags'].value[index]);
    }
    (<FormArray>this.form.controls['tags']).removeAt(index);
  }

  onAddTagBySearch(item) {
    (<FormArray>this.form.controls['tags']).push(new FormGroup({
      tag_name: new FormControl(item.tag_name),
      tag_id: new FormControl(item.tag_id),
    }));

    this.tag.setValue(null);
    this.searchItems = [];
    this.ref.detectChanges();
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
        'application/vnd.openxmlformats-officedocument.presentationml.presentation']);

      if (isFileTypeWrong) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid file format !',
          text: 'Allowed format files: .jpg, .jpeg, .png, .pdf, .xls, .xlsx, .doc, .docx, .ppt, .pptx',
          confirmButtonText: 'OK',
        });
        return;
      }

      const existedAttachments = this.getAttachment().value.filter(item => item.attachment_id);

      if (existedAttachments.length) {
        for (const existedAttachment of existedAttachments) {
          this.deletedAttachments.push(existedAttachment.attachment_id);
        }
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
        this.fileService.urlToFile(file, filename, filetype)
          .then(_file => {
            const announceFileItem: any = _file;
            this.getAttachment().push(new FormGroup({
              name: new FormControl(null),
              type: new FormControl(null),
            }));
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

  getAttachment() {
    return <FormArray> this.form.controls['attachments'];
  }

  onSubmitForm(): void {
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
    this.subscriber.save = this.informationService.announcementUpdate(this.announcementId, {
      ...this.form.value,
      deleted_attachments: this.deletedAttachments,
      deleted_roles: this.deletedRoles,
      deleted_tags: this.deletedTags,
    })
      .subscribe(
        (response: any) => {
          if (response.status) {
            this.toastr.success('Edit Announce Data Success', 'Success');
            if (toast) {
              let index = 0;
              for (const s3 of response.data.announcement.s3) {
                this.AttachmentUpload(toast, s3, this.announceFile[index]);
                index++;
              }
            }
            this.loading.save = false;
            this.onCancel();
          } else {
            if (toast) {
              toast.close();
            }
            this.toastr.danger(response.message, 'Error');
            this.loading.save = false;
            this.ref.detectChanges();
          }
        }, err => {
          if (toast) {
            toast.close();
          }
          this.toastr.danger('Internal Server Error', 'Error');
          this.loading.save = false;
          this.ref.detectChanges();
        });
  }

  AttachmentUpload(toast: NbToastRef, s3: S3Model, file: File) {
    this.fileService.uploadFile(s3, file)
      .subscribe(res => {
        this.toastr.success(code.success.file_upload_succeed, 'Attachment File', {
          destroyByClick: true,
          duration: 2000,
          icon: 'checkmark-circle-outline',
        });
        toast.close();
        this.ref.detectChanges();
      }, err => {
        this.toastr.danger(code.error.file_upload_error, 'Attachment File', {
          destroyByClick: true,
          duration: 2000,
          icon: 'close-circle-outline',
        });
        toast.close();
        this.ref.detectChanges();
      });

  }
  onCancel() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onCheckDateValid() {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    if (this.form.controls['publish_start_date'].value && this.form.controls['publish_end_date'].value) {
      const startDate = moment(this.form.controls['publish_start_date'].value).format('YYYY-MM-DD');
      const endDate = moment(this.form.controls['publish_end_date'].value).format('YYYY-MM-DD');
      if (startDate && endDate) {
        if (startDate > endDate || endDate < startDate) {
          this.dateValid = false;
        } else {
          this.dateValid = true;
        }
      }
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

    this.form.get('year_level_id').setValue(this.yearLevels);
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


}


