import { Injectable, NgZone } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { Subscription, interval } from 'rxjs';
import Swal from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class NewVersionCheckerService {
    isNewVersionAvailable: boolean = false;
    intervalSource = interval(1 * 60 * 1000); // every 1 minute
    intervalSubscription: Subscription;

    constructor(
        private swUpdate: SwUpdate,
        private zone: NgZone,
    ) {
        this.checkForUpdate();
        this.swUpdate.activated.subscribe(() => {
            this.isNewVersionAvailable = false;
        });
    }

    checkForUpdate(): void {
        this.intervalSubscription?.unsubscribe();
        if (!this.swUpdate.isEnabled) {
            return;
        }

        this.zone.runOutsideAngular(() => {
            this.intervalSubscription = this.intervalSource.subscribe(async () => {
                try {
                    await this.swUpdate.checkForUpdate();
                    this.swUpdate.available.subscribe(() => {
                        this.isNewVersionAvailable = true;
                        this.showUpdateAlert();
                    });
                } catch (error) {
                    console.error('Failed to check for updates:', error);
                }
            });
        });
    }

    showUpdateAlert(): void {
        Swal.fire({
            title: 'New Version Available',
            text: 'A new version of the application is available. Reload to update?',
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: 'Reload',
            cancelButtonText: 'Later',
            reverseButtons: true,
        }).then((result) => {
            if (result.isConfirmed) {
                this.applyUpdate();
            }
        });
    }

    applyUpdate(): void {
        this.swUpdate.activateUpdate()
            .then(() => window.location.href = window.location.href + '?reload=' + new Date().getTime())
            .catch(error => console.error('Failed to apply updates:', error));
    }
}
