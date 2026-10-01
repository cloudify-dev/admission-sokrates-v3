import { NgModule } from '@angular/core';
import { AdmissionSharedModule } from '../admission-shared.module';
import { ErrorLookupRoutingModule } from './error-lookup-routing.module';
import { ErrorLookupComponent } from './error-lookup.component';

@NgModule({
  declarations: [ErrorLookupComponent],
  imports: [AdmissionSharedModule, ErrorLookupRoutingModule],
})
export class ErrorLookupModule {}
