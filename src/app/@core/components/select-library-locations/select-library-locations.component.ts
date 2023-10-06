import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Input,
  Output,
  EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import {code} from '../../data/code';
import {NbToastrService} from '@nebular/theme';
import {LibraryService} from '../../api/library.service';

@Component({
  selector: 'skr-select-library-locations',
  templateUrl: './select-library-locations.component.html',
  styleUrls: ['./select-library-locations.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectLibraryLocationsComponent implements OnInit, OnChanges {

  @Input()
  isDisabled = false;

  @Input()
  locationId = null;

  @Output()
  locationChanged = new EventEmitter();

  loading = {
    get_locations: false,
  };

  subscriber = {
    get_locations: null,
  };

  location = null;
  locations = [];

  constructor(
    private toastr: NbToastrService,
    private libraryService: LibraryService,
    private ref: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.getLocations();
  }

  getLocations(): void {
    if (this.isDisabled) {
      return;
    }

    this.loading.get_locations = true;

    if (this.subscriber.get_locations) {
      this.subscriber.get_locations.unsubscribe();
    }

    this.subscriber.get_locations = this.libraryService
      .locationList(null)
      .subscribe(response => {
        if (response.status) {
          this.locations = response.data;
          if (this.locationId) {
            this.location = this.locations.find((location) => +location.location_id === this.locationId);
          }
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_locations = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.get_locations = false;
        this.ref.detectChanges();
      });
  }

  onChangeLocation(item): void {
    if (!item) {
      this.location = null;
      this.locationChanged.emit(null);
      return;
    }

    this.location = item;
    this.locationChanged.emit(item);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.location = null;
    this.locations = [];

    if (changes.locationId || changes.isDisabled) {
      this.getLocations();
    }
  }

}
