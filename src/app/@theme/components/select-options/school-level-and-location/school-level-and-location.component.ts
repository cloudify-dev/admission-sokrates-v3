import { ChangeDetectorRef, Component, Input, OnChanges, OnInit, Output, ViewChild } from '@angular/core';
import { FormArray } from '@angular/forms';
import { NbOptionComponent, NbSelectComponent, NbToastrService } from '@nebular/theme';
import { EventEmitter } from 'events';
import { AcademicService } from '../../../../@core/api/academic.service';
import { ConfigService } from '../../../../@core/utils/config.service';

@Component({
  selector: 'skr-school-level-and-location',
  templateUrl: './school-level-and-location.component.html',
  styleUrls: ['./school-level-and-location.component.scss'],
})
export class SchoolLevelAndLocationComponent implements OnInit, OnChanges {

  @ViewChild('selectSchoolLevelAndLocation') selectSchoolLevelAndLocationFiltered: NbSelectComponent;

  localStorageName = 'client.select_school_level_and_location';

  loading = {
    init: true,
    save: false,
    school_locations: false,
    roles: false,
  };

  selectedItem = null;
  items = [];
  subscriber: any;
  text = false;


  @Input()
  shape = 'Rectangle';

  @Input()
  size = 'medium';

  @Input()
  multiple = false;

  @Input()
  isDisabled = false;

  @Output()
  open = new EventEmitter();

  @Output()
  schoolLevelAndLocationChanged = new EventEmitter();



  schoolLocations: Array<any> = [];

  constructor(

    private academicService: AcademicService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private config: ConfigService,
  ) { }

  ngOnInit(): void {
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
          this.toastr.danger(res.message);
        }
        this.loading.school_locations = false;
        this.ref.markForCheck();
      }, err => {
        this.toastr.danger('internal server error');
        this.loading.school_locations = false;
        this.ref.markForCheck();
      });
  }

  onChangeSchoolLocation(event) {


    if (!this.selectedItem) {
      this.selectedItem = null;
      this.schoolLevelAndLocationChanged.emit(null);
      return;
    }

    this.schoolLevelAndLocationChanged.emit(this.selectedItem);
    this.onSaveLocalStorage();
  }


  onSaveLocalStorage() {
    if (!this.selectedItem) {
      return;
    }

    this.config.setConfig(this.localStorageName, JSON.stringify({
      school_id: this.selectedItem.school_id,
      school_level_id: this.selectedItem.school_level_id,
      school_location_id: this.selectedItem.school_location_id,
    }));
  }

  autoSelectValueFirstTime() {

    if (!this.selectedItem) {
      return;
    }

    setTimeout(() => {
      if (this.selectSchoolLevelAndLocationFiltered) {
        const selectedOptions: NbOptionComponent[] = [];
        for (const option of this.selectSchoolLevelAndLocationFiltered.options['_results']) {
          if (option.value && this.selectedItem.school_level_id === option.value.school_level_id &&
            this.selectedItem.school_location_id === option.value.school_location_id) {
            selectedOptions.push(option);
          }
        }
        for (const option of selectedOptions) {
          this.selectSchoolLevelAndLocationFiltered['selectOption'](option);
        }
        this.selectSchoolLevelAndLocationFiltered['cd'].detectChanges();
      }
    }, 1000);
  }



  ngOnChanges(changes): void {
    this.selectedItem = null;
    this.items = [];

  }

  // onOpen() {
  //   if (this.selectedItem) {
  //     const keys = Object.keys(this.selectedItem);
  //     this.open.emit(keys);
  //   }
  // }

}
