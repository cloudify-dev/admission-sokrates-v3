import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PrivateMessageComponent} from './private-message.component';
import {InboxComponent} from './inbox/inbox.component';
import {ComposeComponent} from './compose/compose.component';
import {SentComponent} from './sent/sent.component';
import {SupportComponent} from './support/support.component';
import {TrashComponent} from './trash/trash.component';
import {InboxListComponent} from './inbox/inbox-list/inbox-list.component';
import {InboxEditComponent} from './inbox/inbox-edit/inbox-edit.component';
import {TrashListComponent} from './trash/trash-list/trash-list.component';
import {TrashEditComponent} from './trash/trash-edit/trash-edit.component';
import {SentListComponent} from './sent/sent-list/sent-list.component';
import {SentEditComponent} from './sent/sent-edit/sent-edit.component';

const routes: Routes = [
  {
    path: '',
    component: PrivateMessageComponent,
    data: {
      breadcrumb: {
        label: 'Private Message',
        info: 'email-outline',
        disable: true,
      },
    },
    children: [
      {
        path: '',
        redirectTo: 'inbox',
      },
      {
        path: 'compose',
        component: ComposeComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'inbox',
        component: InboxComponent,
        data: {
          breadcrumb: {
            label: 'Inbox',
            info: 'inbox-outline',
          },
        },
        children: [
          {
            path: '',
            component: InboxListComponent,
            data: {
              breadcrumb: {
                skip: true,
              },
            },
          },
          {
            path: ':id/edit',
            component: InboxEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Inbox',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
      {
        path: 'sent',
        component: SentComponent,
        data: {
          breadcrumb: {
            label: 'Sent',
            info: 'email-outline',
          },
        },
        children: [
          {
            path: '',
            component: SentListComponent,
            data: {
              breadcrumb: {
                skip: true,
              },
            },
          },
          {
            path: ':id/edit',
            component: SentEditComponent,
            data: {
              breadcrumb: {
                label: 'Edit Sent',
                info: 'edit-outline',
              },
            },
          },
        ],
      },
      {
        path: 'support',
        component: SupportComponent,
        data: {
          breadcrumb: {
            skip: true,
          },
        },
      },
      {
        path: 'trash',
        component: TrashComponent,
        data: {
          breadcrumb: {
            label: 'Trash',
            info: 'trash-2-outline',
          },
        },
        children: [
          {
            path: '',
            component: TrashListComponent,
          },
          {
            path: ':id/edit',
            component: TrashEditComponent,
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PrivateMessageRoutingModule {}
