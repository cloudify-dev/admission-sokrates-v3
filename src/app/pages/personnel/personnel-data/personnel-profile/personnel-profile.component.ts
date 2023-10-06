import { ChangeDetectorRef, Component, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GeneralService } from '../../../../@core/api/general.service';
import { PersonnelService } from '../../../../@core/api/personnel.service';
import { CountryModel } from '../../../../@core/data/country';
import { NationalityModel } from '../../../../@core/data/nationality';
import { PersonnelModel } from '../../../../@core/data/personnel';
import { ProvinceModel } from '../../../../@core/data/province';
import { ReligionModel } from '../../../../@core/data/religion';
import { LocalStorageService } from '../../../../@core/utils/local-storage.service';

@Component({
  selector: 'skr-personnel-profile',
  templateUrl: './personnel-profile.component.html',
  styleUrls: ['./personnel-profile.component.scss'],
})
export class PersonnelProfileComponent implements OnInit {
  activeTab = {
    '1': false,
    '2': false,
    '3': false,
    '4': false,
    '5': false,
    '6': false,
    '7': false,
    '8': false,
  };

  error = null;

  staff: PersonnelModel;
  id: number;
  loading = false;

  religion: ReligionModel;
  country: CountryModel;
  province: ProvinceModel;
  nationality: NationalityModel;
  personnelPhotoPreview = null;

  currentCountry: CountryModel;
  currentProvince: ProvinceModel;

  constructor(
    private ref: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private personnelService: PersonnelService,
    private generalService: GeneralService,
    private localStorageService: LocalStorageService,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.getPersonnel();
  }

  getPersonnel() {
    this.loading = true;
    this.personnelService.getPersonnelProfile(this.id).subscribe(
      (res) => {
        if (res.status) {
          this.staff = res.data;
          this.id = this.staff.staff_id;
          this.personnelPhotoPreview = `${this.staff.teacher_photo_pathfile}`;
          this.loading = false;
          this.ref.detectChanges();
          this.getReligion();
          this.getCountry();
          this.getCurrentCountry();
          this.getProvince();
          this.getCurrentProvince();
        } else {
          this.loading = false;
          this.error = res.message;
          this.ref.detectChanges();
        }
      },
      (error) => {
        this.loading = false;
      },
    );
  }

  getReligion() {
    this.generalService.getReligion(this.staff.religion_id).subscribe((response) => {
      this.religion = response.data;
    });
  }

  getProvince() {
    this.generalService.getProvince(this.staff.province_id).subscribe((response) => {
      this.province = response.data;
    });
  }

  getCurrentCountry() {
    this.generalService.getCountry(this.staff.current_country_id).subscribe((response) => {
      this.currentCountry = response.data;
    });
  }

  getCountry() {
    this.generalService.getCountry(this.staff.country_id).subscribe((response) => {
      this.country = response.data;
    });
  }

  getCurrentProvince() {
    this.generalService.getProvince(this.staff.current_province_id).subscribe((response) => {
      this.currentProvince = response.data;
    });
  }

  onEditPersonnel() {
    this.router.navigate([`../../${this.id}/edit-personnel`], { relativeTo: this.route });
  }

  setActiveTab(tabId) {
    for (const tabId_ of Object.keys(this.activeTab)) {
      this.activeTab[tabId_] = tabId === tabId_;
    }
  }

  onChangeTab(event) {
    this.setActiveTab(event.tabId);

    this.localStorageService.setItem('personnel-profile-tab-active', event.tabId);
  }
}
