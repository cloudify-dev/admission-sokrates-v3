import { Component, Input, ViewEncapsulation } from '@angular/core';
import { NewVersionCheckerService } from '../../utils/updater.service';

@Component({
    selector: 'updater',
    templateUrl: './updater.component.html',
    styleUrls: ['./updater.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class NewVersionCheckerComponent {
    @Input() containerClasses: string;

    constructor(
        public newVersionCheckerService: NewVersionCheckerService
    ) { }

    applyUpdate(): void {
        this.newVersionCheckerService.applyUpdate();
    }
}