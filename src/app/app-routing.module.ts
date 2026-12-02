import {ExtraOptions, RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {InactiveTenantComponent} from './inactive-tenant/inactive-tenant.component';


export const routes: Routes = [
  {
    path: 'pages',
    loadChildren: () => import('./pages/pages.module')
      .then(m => m.PagesModule),
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module')
      .then(m => m.AuthModule),
  },
  {
    path: 'inactive-tenant',
    component: InactiveTenantComponent,
  },
  {path: '', redirectTo: 'pages', pathMatch: 'full'},
  {path: '**', redirectTo: 'pages'},
];

const config: ExtraOptions = {
    useHash: false,
    // Prevent Angular from scrolling the window on every menu/route change —
    // that yank makes the fixed Nebular header look like it "auto-scrolls".
    scrollPositionRestoration: 'disabled',
    anchorScrolling: 'disabled',
};

@NgModule({
  imports: [RouterModule.forRoot(routes, config)],
  exports: [RouterModule],
})
export class AppRoutingModule {
}
