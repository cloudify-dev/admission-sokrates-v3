import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AdmissionService } from '../../../../@core/api/admission.service';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
import { NbToastrService } from '@nebular/theme';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FileService } from '../../../../@core/utils/file.service';
import { StoreNewService } from '../../../../@core/api/store-new.service';
import { code } from '../../../../@core/data/code';

@Component({
  selector: 'skr-information-v2-store',
  templateUrl: './information-v2-store.component.html',
  styleUrls: ['./information-v2-store.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InformationV2StoreComponent implements OnInit, OnChanges {
  @ViewChild('modalProductDetail') modalProductDetail: any;

  @Input() candidate = null;
  @Input() currentStep = null;
  @Input() batchDetail = null;

  error = null;
  form: FormGroup;
  candidateId = null;
  loading = {
    showcase: false,
    products: false,
    product_detail: false,
  };
  hasData = {
    showcase: false,
    products: false,
  };
  showcases = [];
  products = [];
  productDetail = null;
  currentActiveShowcaseIndex = null;
  productChecked = [];
  productsInCart = [];
  stepDetail = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    // private admissionService: AdmissionService,
    private storeNewService: StoreNewService,
    private ref: ChangeDetectorRef,
    private toastr: NbToastrService,
    private modalService: NgbModal,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getCurrentStep();
  }

  getCurrentStep() {
    this.stepDetail = this.batchDetail.registration_steps.find((step: any) => step.step_name === 'Store');

    // strip html tags buat step_notes
    // if (this.stepDetail) {
    //   if (this.stepDetail.step_notes) {
    //     this.stepDetail.step_notes = this.stepDetail.step_notes.replace(/<\/?[^>]+(>|$)/g, '');
    //   }
    // }
  }

  decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  initForm(): void {
    this.form = new FormGroup({
      school_level_id: new FormControl(null, Validators.required),
      school_location_id: new FormControl(null, Validators.required),
      batch_id: new FormControl(null, Validators.required),
      etalase_id: new FormControl(null, Validators.required),
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.candidate) {
      return;
    }

    if (changes.candidate || changes.currentStep || this.candidate) {
      this.processNextStep();
    }
  }

  processNextStep(): void {
    this.candidateId = this.candidate.candidate.candidate_id;
    const currentStep = this.candidate.steps.findIndex((i) => i.step_name === 'Test Result');

    if (this.candidate.steps[currentStep] !== undefined && this.candidate.steps[currentStep].disable) {
      this.router.navigate(['./'], { relativeTo: this.route });
    } else {
      if (this.currentStep === 'Store') {
        this.getShowcases();
      }
    }
  }

  getShowcases() {
    // const params = this.storeForm.value;
    this.loading.showcase = true;

    this.storeNewService
      .getFilteredShowcaseList({
        school_location_id: +this.candidate.candidate.enroll_school_location_id,
        is_admission: true,
      })
      .subscribe(
        (response: any) => {
          this.loading.showcase = false;

          if (response.status === true && response.message === 'success') {
            this.showcases = response.data;
            this.reformatShowcases();
            this.hasData.showcase = this.showcases.length > 0;

            if (this.hasData.showcase) {
              this.onToggle(0);
            }
          } else {
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.ref.detectChanges();
        },
        (error) => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.showcase = false;
          this.ref.detectChanges();
        },
      );
  }

  reformatShowcases() {
    this.showcases.forEach((showcase: any) => {
      showcase.active = false;
    });
  }

  onToggle(showcaseIndex: number) {
    if (this.currentActiveShowcaseIndex === showcaseIndex) {
      return;
    }

    this.currentActiveShowcaseIndex = showcaseIndex;

    // dibuat false lagi semuanya
    this.reformatShowcases();

    // baru dibuat true di index yang dibikin active
    this.showcases[showcaseIndex].active = true;

    this.form.get('etalase_id').setValue(this.showcases[showcaseIndex].etalase_id);

    this.getProducts();
  }

  getProducts() {
    const params = this.form.value;
    this.loading.products = true;

    this.storeNewService
      .getFilteredProductListByShowcaseId({
        school_location_id: +this.candidate.candidate.enroll_school_location_id,
        etalase_id: +params.etalase_id,
      })
      .subscribe(
        (response: any) => {
          this.loading.products = false;

          if (response.status === true && response.message === 'success') {
            this.products = response.data;

            this.reformatProducts(this.products);

            this.hasData.products = this.products.length > 0;
          } else {
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.ref.detectChanges();
        },
        (error) => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.products = false;
          this.ref.detectChanges();
        },
      );
  }

  reformatProducts(products: any[]) {
    products.forEach((product: any) => {
      product.is_checked = false;
      this.productChecked.push(product.is_checked);

      product.sell_price_display = product.sell_price;

      if (typeof product.sell_price === 'undefined') {
        if (typeof product.variant_name_1 !== 'undefined') {
          if (typeof product.variant_name_1[0].variant_name_2 !== 'undefined') {
            product.sell_price_display = product.variant_name_1[0].variant_name_2[0].sell_price;
          } else {
            product.sell_price_display = product.variant_name_1[0].sell_price;
          }
        }
      }

      // semua produk yang ada di etalase itu hanya ada 1
      product.quantity_display = 1;
    });
  }

  onCheckedProduct(productIndex: number, checked: boolean) {
    if (checked === this.products[productIndex].is_checked) {
      this.products[productIndex].is_checked = false;
    } else {
      this.products[productIndex].is_checked = true;
    }
  }

  onViewProduct(product: any) {
    this.getProductDetail(product);
    this.modalService.open(this.modalProductDetail, { size: 'xl' });
  }

  getProductDetail(product: any) {
    const params = this.form.value;
    this.productDetail = null;
    this.loading.product_detail = true;

    // kalau ngga ada parameter product category, ambil dari index baris yang buttn viewnya diklik
    let productCategoryNameParam = product.product_category_name;
    if (productCategoryNameParam === null) {
      productCategoryNameParam = product.product_category_name;
    }

    this.storeNewService
      .getProductDetail(product.product_name, {
        school_location_id: +this.candidate.candidate.enroll_school_location_id,
        product_category_name: productCategoryNameParam,
      })
      .subscribe(
        (response: any) => {
          this.loading.product_detail = false;
          if (response.status === true && response.message === 'success') {
            this.productDetail = response.data;
          } else {
            this.error = response.message;
            this.toastr.danger(this.error, code.error.error);
          }

          this.ref.detectChanges();
        },
        (error) => {
          this.error = code.error.internal_server_error;
          this.toastr.danger(this.error, code.error.error);
          this.loading.product_detail = false;
          this.ref.detectChanges();
        },
      );
  }

  onAddToCart(product: any) {
    this.productsInCart.push(product);
  }

  onClickOpenCart() {
    this.router.navigate(['cart'], { relativeTo: this.route });
  }

  onCloseModal() {
    this.modalService.dismissAll();
  }
}
