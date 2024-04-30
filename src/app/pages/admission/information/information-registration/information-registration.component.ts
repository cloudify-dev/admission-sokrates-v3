import { Component, OnInit, ChangeDetectionStrategy, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NbTabsetComponent } from '@nebular/theme';
import { dynamicSortMultiple } from '../../../../@core/utils/sort';

@Component({
  selector: 'skr-information-registration',
  templateUrl: './information-registration.component.html',
  styleUrls: ['./information-registration.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationRegistrationComponent implements OnInit, OnChanges {
  @Input() tabset: NbTabsetComponent;
  @Input() candidate = null;
  @Input() isSuperadmin = null;
  @Input() batchDetail = null;

  subscription = {
    profile: null,
  };

  loading = {
    profile: false,
  };

  maxStep = 1;
  nextStep = null;

  error = null;
  stepDetail = null;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.getCurrentStep();
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Registration');

    // strip html tags buat step_notes
    if (this.stepDetail) {
      if (this.stepDetail.step_notes) {
        this.stepDetail.step_notes = this.stepDetail.step_notes.replace(/<\/?[^>]+(>|$)/g, '');
      }
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.candidate && this.candidate) {
      this.processNextStep();
    }
  }

  processNextStep(): void {
    this.maxStep = this.candidate.steps.length || 1;

    const index = this.candidate.steps
      .sort(dynamicSortMultiple('step_order'))
      .findIndex((i) => i.step_name === 'Registration');

    this.nextStep = this.candidate.steps[index + 1] !== undefined ? this.candidate.steps[index + 1] : null;

    // kalau step registrasi ternyata kedisable, set defaultnya ke tab profile.
    // saat ini dikomen dulu karena ada validasi batch yang punya registration payment di step 1
    // dikomen khusus untuk registration dan registration_payment
    // if (this.candidate.steps[index] && this.candidate.steps[index].disable) {
    //   this.tabset.selectTab(this.tabset.tabs.get(0));
    //   // window.location.reload();
    // }
  }

  onClickNextStep(): void {
    const tab = this.tabset.tabs.find((i) => i.tabTitle === this.nextStep.step_name);
    this.tabset.selectTab(tab);
  }

  onClickRegistrationPage() {
    if (this.candidate.status.current_status === 'registration_unfilled') {
      // superadmin routing asalnya dari admission/candidate/information/:candidate_id/profile --> mundur 3 biar ke admission/
      // selain superadmin routingnya dari admission/information/profile --> mundur 1 biar ke admission/
      if (this.isSuperadmin) {
        setTimeout(() => {
          this.router.navigate(['../../../registration/ppdb'], { relativeTo: this.route });
        });
      } else {
        setTimeout(() => {
          this.router.navigate(['../registration/ppdb'], { relativeTo: this.route });
        });
      }
    }
  }
}
