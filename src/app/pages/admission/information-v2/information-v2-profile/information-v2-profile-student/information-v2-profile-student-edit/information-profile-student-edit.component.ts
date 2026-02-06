import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../../../@core/api/admission.service';
import { code } from '../../../../../../@core/data/code';
import { loopingCompressImage, pureImageFileTypes, validateFiles } from '../../../../../../@core/data/file';
// import {FileService} from '../../../../../../@core/api/file.service';

@Component({
  selector: 'skr-information-profile-student-edit',
  templateUrl: './information-profile-student-edit.component.html',
  styleUrls: ['./information-profile-student-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2ProfileStudentEditComponent implements OnInit {
  error = null;
  candidate_id = null;

  loading = {
    profile: false,
    save: false,
    upload: false,
  };

  subscription = {
    profile: null,
    save: null,
  };

  studentForm: FormGroup;

  enrollmentStatus = [
    {
      enrollment_status: 'Normal',
    },
    {
      enrollment_status: 'Transfer',
    },
  ];

  genders = [
    {
      label: 'Male',
      value: 'M',
    },
    {
      label: 'Female',
      value: 'F',
    },
  ];

  livingWiths = [
    { living_with: 'Father' },
    { living_with: 'Mother' },
    { living_with: 'Both Parents' },
    { living_with: 'Guardian' },
    { living_with: 'Dormitory' },
    { living_with: 'Boarding House' },
  ];

  childStatus = [
    {
      child_status: 'Biological Child',
    },
    {
      child_status: 'Foster Child',
    },
    {
      child_status: 'Step Child',
    },
  ];

  transports = [
    { transport: 'On Foot' },
    { transport: 'Motorcycle' },
    { transport: 'Private Car' },
    { transport: 'Bicycle' },
    { transport: 'Public Transport (Angkot, Bus)' },
    { transport: 'Train' },
    { transport: 'Ojek' },
    { transport: 'Other' },
  ];

  conditions = [
    {
      condition: 'No',
    },
    {
      condition: 'Indigo',
    },
    {
      condition: 'Hyperactive',
    },
  ];

  receivers = [
    {
      receiver: 'Yes',
    },
    {
      receiver: 'No',
    },
  ];

  student: any = {};

  discountProofExist = false;

  deletedExistingFile = null;

  maximumFileSize = 5000000;
  allowedFileTypes = [...pureImageFileTypes];
  files = null;

  heading = null;
  tempFileStorage = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.getParams();
    this.initStudentForm();
  }

  getParams(): void {
    this.route.params.subscribe((params) => {
      const candidateId = +params.candidate_id;
      candidateId ? this.getCandidateDetailById(candidateId) : this.getCandidateDetailByUuid();
    });
  }

  getCandidateDetailById(candidateId: number): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile = this.admissionService.candidateDetail(candidateId).subscribe(
      (res) => {
        if (res.status) {
          this.student = res.data.candidate;
          this.patchValue();
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.profile = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.profile = false;
        this.ref.detectChanges();
      },
    );
  }

  getCandidateDetailByUuid(): void {
    if (this.subscription.profile) {
      this.subscription.profile.unsubscribe();
    }

    this.loading.profile = true;
    this.subscription.profile = this.admissionService.candidateMe().subscribe(
      (res) => {
        if (res.status) {
          this.student = res.data.candidate;
          this.patchValue();
        } else {
          this.error = res.message;
          this.toastr.danger(this.error, code.error.error);
        }
        this.loading.profile = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.error = code.error.internal_server_error;
        this.toastr.danger(this.error, code.error.error);
        this.loading.profile = false;
        this.ref.detectChanges();
      },
    );
  }

  initStudentForm(): void {
    this.studentForm = new FormGroup({
      form_number: new FormControl({ value: null, disabled: true }, Validators.required),
      enroll_school_level_id: new FormControl(null, Validators.required),
      school_level_name: new FormControl({ value: null, disabled: true }, Validators.required),
      enroll_school_location_id: new FormControl(null, Validators.required),
      school_location_name: new FormControl({ value: null, disabled: true }, Validators.required),
      school_name: new FormControl({ value: null, disabled: true }),
      enrollment_status: new FormControl(null),
      origin_school: new FormControl(null, Validators.required),
      email: new FormControl(null),
      candidate_name: new FormControl(null, Validators.required),
      gender: new FormControl(null, Validators.required),
      place_of_birth: new FormControl(null, Validators.required),
      date_of_birth: new FormControl(null, Validators.required),
      birth_certificate_number: new FormControl(null),
      religion_id: new FormControl(null, Validators.required),
      nationality_id: new FormControl(null, Validators.required),
      identification_number: new FormControl(null),
      passport_number: new FormControl(null),
      passport_expiry_date: new FormControl(null),
      kitas_number: new FormControl(null),
      kitas_expiry_date: new FormControl(null),
      living_with: new FormControl(null),
      child_status: new FormControl(null),
      child_order: new FormControl(null),
      number_of_child: new FormControl(null),
      transport_to_school: new FormControl(null),
      distance_to_school: new FormControl({ value: null, disabled: true }),
      estimated_time_to_school: new FormControl({ value: null, disabled: true }),
      special_conditions: new FormControl(null),
      kks_number: new FormControl(null),
      kps_pkh_number: new FormControl(null),
      kps_pkh_receiver: new FormControl(null),
      kip_receiver: new FormControl(null),
      kip_number: new FormControl(null),
      kip_holder_name: new FormControl(null),
      phone_number: new FormControl(null),
      cellular_number: new FormControl(null),
      address: new FormControl(null),
      neighbourhood_number: new FormControl(null),
      hamlet_number: new FormControl(null),
      province_id: new FormControl(null),
      regency_id: new FormControl(null),
      subdistrict_id: new FormControl(null),
      village_id: new FormControl(null),
      urban_village: new FormControl(null),
      sub_district: new FormControl(null),
      postal_code: new FormControl(null),
      discount_id: new FormControl([]),
      discount_proof: new FormControl(null),
      deleted_files: new FormControl(null),
      village_name: new FormControl(null),
      subdistrict_name: new FormControl(null),
      candidate_sibling_group: new FormControl(null),
    });
  }

  patchValue(): void {
    this.studentForm.patchValue({
      school_name: this.student.school_name,
      kks_number: this.student.kks_number,
      kps_pkh_receiver: this.student.kps_pkh_receiver ? 'Yes' : this.student.kps_pkh_receiver === null ? null : 'No',
      kps_pkh_number: this.student.kps_pkh_number,
      kip_receiver: this.student.kip_receiver ? 'Yes' : this.student.kip_receiver === null ? null : 'No',
      kip_number: this.student.kip_number,
      kip_holder_name: this.student.kip_holder_name,
      form_number: this.student.form_number,
      school_destination_name: this.student.school_destination_name,
      enroll_school_level_id: this.student.enroll_school_level_id,
      school_level_name: this.student.school_level_name,
      enroll_school_location_id: this.student.enroll_school_location_id,
      school_location_name: this.student.school_location_name,
      enrollment_status: this.student.enrollment_status,
      origin_school: this.student.origin_school,
      email: this.student.email,
      candidate_name: this.student.candidate_name,
      gender: this.student.gender === 'MALE' ? 'M' : this.student.gender === 'FEMALE' ? 'F' : null,
      place_of_birth: this.student.place_of_birth,
      date_of_birth: this.student.date_of_birth && !isNaN(new Date(this.student.date_of_birth).getTime()) ? new Date(this.student.date_of_birth) : null,
      child_order: this.student.child_order,
      child_status: this.student.child_status,
      number_of_child: this.student.number_of_child,
      religion_id: this.student.religion_id,
      identification_number: this.student.identification_number,
      nationality_id: this.student.nationality_id,
      living_with: this.student.living_with,
      urban_village: this.student.urban_village,
      hamlet_number: this.student.hamlet_number,
      neighbourhood_number: this.student.neighbourhood_number,
      transport_to_school: this.student.transport_to_school,
      estimated_time_to_school: this.student.estimated_time_to_school,
      distance_to_school: this.student.distance_to_school,
      cellular_number: this.student.cellular_number,
      phone_number: this.student.phone_number,
      address: this.student.address,
      passport_expiry_date: this.student.passport_expiry_date && !isNaN(new Date(this.student.passport_expiry_date).getTime()) ? new Date(this.student.passport_expiry_date) : null,
      passport_number: this.student.passport_number,
      kitas_expiry_date: this.student.kitas_expiry_date && !isNaN(new Date(this.student.kitas_expiry_date).getTime()) ? new Date(this.student.kitas_expiry_date) : null,
      kitas_number: this.student.kitas_number,
      birth_certificate_number: this.student.birth_certificate_number,
      sub_district: this.student.sub_district,
      postal_code: this.student.postal_code,
      special_conditions: this.student.special_conditions,
      candidate_sibling_group: this.student.candidate_sibling_group,
      discount_id: this.student.discount_id,
      discount_proof: this.student.discount_proof,
    });

    if (this.student.discount_proof.discount_proof) {
      this.discountProofExist = true;
    }

    this.studentForm.controls['email'].markAsTouched();
    this.studentForm.controls['religion_id'].markAsTouched();
    this.studentForm.controls['nationality_id'].markAsTouched();

    if (this.student.transport_to_school) {
      this.studentForm.controls['distance_to_school'].enable();
      this.studentForm.controls['estimated_time_to_school'].enable();
    } else {
      this.studentForm.controls['distance_to_school'].disable();
      this.studentForm.controls['estimated_time_to_school'].disable();
    }

    this.onChangeKpsPkhReceiver(this.studentForm.get('kps_pkh_receiver').value);
    this.onChangeKipReceiver(this.studentForm.get('kip_receiver').value);
  }

  onCancel(): void {
    this.router.navigate(['../../profile'], { relativeTo: this.route });
  }

  async onSubmit() {
    this.loading.upload = true;

    // if (this.studentForm.get('discount_proof').value && !this.discountProofExist) {
    //   this.tempFileStorage = this.studentForm.get('discount_proof').value;
    //   const temp = [];
    //   temp.push(this.studentForm.get('discount_proof').value);
    //   const s3path = await loopingCompressImage(temp, this.fileService, this.toastr, this.heading, 'discount-proof');
    //   this.studentForm.get('discount_proof').setValue(s3path[0].image_path);
    // }

    this.loading.upload = false;

    if (this.subscription.save) {
      this.subscription.save.unsubscribe();
    }

    this.loading.save = true;
    this.subscription.save = this.admissionService
      .candidateUpdate(this.student.candidate_id, this.studentForm.value)
      .subscribe(
        (res) => {
          if (res.status) {
            this.toastr.success(code.success.data_updated, code.success.success);
            this.onCancel();
          } else {
            // if (this.tempFileStorage) {
            //   this.studentForm.get('discount_proof').setValue(this.tempFileStorage);
            // }
            this.toastr.danger(res.message, code.error.error);
          }
          this.loading.save = false;
          this.ref.detectChanges();
        },
        (err) => {
          this.toastr.danger(code.error.internal_server_error, code.error.error);
          this.loading.save = false;
          this.ref.detectChanges();
        },
      );
  }

  onChangeTransportToSchool(item): void {
    if (item) {
      this.studentForm.controls['distance_to_school'].enable();
      this.studentForm.controls['estimated_time_to_school'].enable();
    } else {
      this.studentForm.controls['distance_to_school'].disable();
      this.studentForm.controls['estimated_time_to_school'].disable();
    }
  }

  onChangeReligion(item: any): void {
    this.studentForm.controls['religion_id'].setValue(item ? item.religion_id : null);
  }

  onChangeNationality(item: any): void {
    this.studentForm.controls['nationality_id'].setValue(item ? item.nationality_id : null);
  }

  onChangeProvince(item: any): void {
    this.studentForm.controls['province_id'].setValue(item ? +item.province_id : null);

    this.studentForm.controls['regency_id'].setValue(null);
    this.studentForm.controls['subdistrict_id'].setValue(null);
    this.studentForm.controls['sub_district'].setValue(null);
    this.studentForm.controls['village_id'].setValue(null);
    this.studentForm.controls['urban_village'].setValue(null);
  }

  onChangeRegency(item: any): void {
    this.studentForm.controls['regency_id'].setValue(item ? +item.regency_id : null);

    this.studentForm.controls['subdistrict_id'].setValue(null);
    this.studentForm.controls['sub_district'].setValue(null);
    this.studentForm.controls['village_id'].setValue(null);
    this.studentForm.controls['urban_village'].setValue(null);
  }

  onChangeSubdistrict(item: any): void {
    this.studentForm.controls['subdistrict_id'].setValue(item ? +item.subdistrict_id : null);
    this.studentForm.controls['sub_district'].setValue(item ? item.subdistrict_name : null);

    this.studentForm.controls['village_id'].setValue(null);
    this.studentForm.controls['urban_village'].setValue(null);
  }

  onChangeVillage(item: any): void {
    this.studentForm.controls['village_id'].setValue(item ? +item.village_id : null);
    this.studentForm.controls['urban_village'].setValue(item ? item.village_name : null);
  }

  onChangeKpsPkhReceiver(item: any): void {
    if (item === 'Yes') {
      this.studentForm.get('kps_pkh_number').enable();
    } else {
      this.studentForm.get('kps_pkh_number').disable();
    }
  }

  onChangeKipReceiver(item: any): void {
    if (item === 'Yes') {
      this.studentForm.get('kip_number').enable();
      this.studentForm.get('kip_holder_name').enable();
    } else {
      this.studentForm.get('kip_number').disable();
      this.studentForm.get('kip_holder_name').disable();
    }
  }

  // onChangeDiscountId(item): void {
  //   this.studentForm.get('discount_id').markAsTouched();
  //   this.studentForm.get('discount_id').setValue(item ? item.map(i => i.discount_id) : []);
  //
  //   if (!item) {
  //     this.files = null;
  //   }
  // }

  // async onFileChange(item) {
  //   let items = [...item.target.files] as Array<File>;
  //
  //   const file = item.target.files[0];
  //
  //   if (items.length <= 0) {
  //     return;
  //   }
  //
  //   // Validate File
  //   if (!await validateFiles(items, this.allowedFileTypes, this.maximumFileSize)) {
  //     items = null;
  //     return;
  //   }
  //
  //   const attachment = {
  //     name: file.name,
  //     type: file.type,
  //     size: file.size,
  //     url: null,
  //     file: file,
  //   };
  //
  //   const reader = new FileReader();
  //
  //   reader.onload = (event: any) => {
  //     attachment.url = event.target.result;
  //   };
  //
  //   reader.readAsDataURL(file);
  //   // this.files[fileIndex] = attachment;
  //   this.studentForm.get('discount_proof').setValue(attachment);
  // }
  //
  // previewExistingFile() {
  //   window.open(this.studentForm.get('discount_proof').value.discount_proof, '_blank');
  // }
  //
  // deleteDiscountProof() {
  //   this.discountProofExist = false;
  //   this.studentForm.get('deleted_files').setValue(this.studentForm.get('discount_proof').value.files_id);
  //   this.files = null;
  //   this.studentForm.controls['discount_proof'].setValue(null);
  // }
}
