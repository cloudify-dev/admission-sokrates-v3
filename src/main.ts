/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/ngsw-worker.js').then((registration) => {
    showUpdateNotification();
    registration.onupdatefound = () => {
      const installingWorker = registration.installing;
      installingWorker.onstatechange = () => {
        if (installingWorker.state === 'installed') {
          if (navigator.serviceWorker.controller) {
            // New update available
            showUpdateNotification();
          }
        }
      };
    };
  }).catch((error) => {
    console.error('Service Worker registration failed:', error);
  });
}

function showUpdateNotification() {
  const notification = document.createElement('div');
  notification.innerText = 'Update Available. Click to refresh.';
  notification.style.position = 'fixed';
  notification.style.bottom = '10px';
  notification.style.right = '10px';
  notification.style.backgroundColor = '#f8d7da';
  notification.style.color = '#721c24';
  notification.style.padding = '10px';
  notification.style.border = '1px solid #f5c6cb';
  notification.style.borderRadius = '5px';
  notification.style.cursor = 'pointer';
  notification.onclick = () => {
    window.location.reload();
  };
  document.body.appendChild(notification);
}
