import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NbButtonModule, NbCardModule, NbInputModule, NbSpinnerModule } from '@nebular/theme';
import { TranslateModule } from '@ngx-translate/core';
import { PaymentCategoryService } from '../../api/payment-category.service';
import { PaymentCategoryModalComponent } from './payment-category-modal.component';

@NgModule({
  declarations: [PaymentCategoryModalComponent],
  exports: [PaymentCategoryModalComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    NbButtonModule,
    NbCardModule,
    NbInputModule,
    NbSpinnerModule,
  ],
  providers: [PaymentCategoryService],
})
export class PaymentCategoryModalModule {}
