import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrivateMessageComponent } from './private-message.component';
import { SupportComponent } from './support/support.component';
import { ComposeComponent } from './compose/compose.component';
import { InboxComponent } from './inbox/inbox.component';
import { SentComponent } from './sent/sent.component';
import { TrashComponent } from './trash/trash.component';
import {
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule, NbContextMenuModule,
  NbIconModule,
  NbInputModule, NbPopoverModule,
  NbRouteTabsetModule,
} from '@nebular/theme';
import {PrivateMessageRoutingModule} from './private-message-routing.module';
import {NgSelectModule} from '@ng-select/ng-select';
import {CKEditorModule} from '@ckeditor/ckeditor5-angular';
import {TranslateModule} from '@ngx-translate/core';
import {NgxDatatableModule} from '@swimlane/ngx-datatable';
import { InboxListComponent } from './inbox/inbox-list/inbox-list.component';
import { InboxEditComponent } from './inbox/inbox-edit/inbox-edit.component';
import { SentListComponent } from './sent/sent-list/sent-list.component';
import { SentEditComponent } from './sent/sent-edit/sent-edit.component';
import { TrashListComponent } from './trash/trash-list/trash-list.component';
import { TrashEditComponent } from './trash/trash-edit/trash-edit.component';



@NgModule({
  declarations: [
    PrivateMessageComponent,
    SupportComponent,
    ComposeComponent,
    InboxComponent,
    SentComponent,
    TrashComponent,
    InboxListComponent,
    InboxEditComponent,
    SentListComponent,
    SentEditComponent,
    TrashListComponent,
    TrashEditComponent,
  ],
  imports: [
    CommonModule,
    NbRouteTabsetModule,
    NbCardModule,
    PrivateMessageRoutingModule,
    NgSelectModule,
    CKEditorModule,
    NbCheckboxModule,
    NbButtonModule,
    TranslateModule,
    NbInputModule,
    NgxDatatableModule,
    NbIconModule,
    NbContextMenuModule,
    NbPopoverModule,
  ],
})
export class PrivateMessageModule { }
