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
                    this.isNewVersionAvailable = this.swUpdate.isEnabled;
                    if (this.isNewVersionAvailable) {
                        this.showUpdateAlert();
                    } else {
                        console.info('Already on the latest version.');
                    }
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
        }).then((result) => {
            if (result.isConfirmed) {
                this.applyUpdate();
            }
        });
    }

    applyUpdate(): void {
        // Reload the page to update to the latest version after the new version is activated
        this.swUpdate.activateUpdate()
            .then(() => document.location.reload())
            .catch(error => console.error('Failed to apply updates:', error));
    }
}
