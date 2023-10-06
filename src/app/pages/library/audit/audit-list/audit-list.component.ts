import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'skr-audit-list',
  templateUrl: './audit-list.component.html',
  styleUrls: ['./audit-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditListComponent implements OnInit {

  auditLocations = [];
  auditLoading = {
    get_library_location: false,
  };

  constructor() { }

  ngOnInit(): void {
  }

  onChangeLocation(item): void {

  }

}
