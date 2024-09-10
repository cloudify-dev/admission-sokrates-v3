import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { NewVersionCheckerService } from '../../utils/updater.service';

@Component({
    selector: 'skr-app-updater',
    templateUrl: './updater.component.html',
    styleUrls: ['./updater.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class NewVersionCheckerComponent implements OnInit {
    @Input() containerClasses: string;

    constructor(
        public newVersionCheckerService: NewVersionCheckerService,
    ) { }

    ngOnInit(): void {
        this.newVersionCheckerService.checkForUpdate();
    }

    applyUpdate(): void {
        this.newVersionCheckerService.applyUpdate();
    }
}
