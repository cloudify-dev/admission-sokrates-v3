import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild,
  ElementRef,
  TemplateRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../../@core/api/auth.service';
import { NbDialogRef, NbDialogService, NbToastrService } from '@nebular/theme';
import { AdmissionService } from '../../../../../@core/api/admission.service';
import { ApexNonAxisChartSeries, ApexResponsive, ApexChart, ChartComponent } from 'ng-apexcharts';
import { PERMISSION_ADMISSION_REPORT_VIEW } from '../../../../../@core/data/permissions';
import { code } from '../../../../../@core/data/code';
import { saveAs } from 'file-saver';
import { Observable } from 'rxjs';
import { PagedData, PageParam } from '../../../../../@core/data/page';
import { debounceTime, map } from 'rxjs/operators';
import { SortDirection } from '@swimlane/ngx-datatable';
import { SortableColumn, SortEvent } from '../../../../../@theme/directives/sortable-column.directive';
import { scrollLayoutToTop } from '../../../../../@core/utils/scroll-layout';
import { DUMMY_SCHOOL_LOCATIONS } from '../../../../../@core/dummy/dummy-data';
import { TranslateService } from '@ngx-translate/core';
import * as L from 'leaflet';
import '@geoman-io/leaflet-geoman-free';

// Webpack breaks Leaflet's default icon URLs — point to copied assets.
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
  iconUrl: 'assets/leaflet/marker-icon.png',
  shadowUrl: 'assets/leaflet/marker-shadow.png',
});

interface ChartOptions {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
}

@Component({
  selector: 'skr-dashboard-list',
  templateUrl: './dashboard-list.component.html',
  styleUrls: ['./dashboard-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardListComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('mycanvas1', { static: false }) canvas1: ElementRef;
  @ViewChild('chart-category') chartCategory: ChartComponent;
  @ViewChild('chart-gender') chartGender: ChartComponent;
  @ViewChild('chart-school-origin') chartSchoolOrigin: ChartComponent;
  @ViewChild('chart-year-level') chartYearLevel: ChartComponent;
  @ViewChild('dataTable') dataTable: ElementRef;

  /** Init map when the permission-gated card mounts (may be after first CD). */
  @ViewChild('schoolMap')
  set schoolMapEl(el: ElementRef<HTMLDivElement>) {
    if (!el || this.map) {
      return;
    }
    this._schoolMapEl = el;
    setTimeout(() => this.initSchoolMap(), 0);
  }
  private _schoolMapEl: ElementRef<HTMLDivElement>;

  private map: L.Map;
  private schoolMarkers: L.Marker[] = [];
  private schoolPolygons: L.Polygon[] = [];
  private customMarkers: L.Marker[] = [];
  private customPolygons: L.Polygon[] = [];
  private customPinCount = 0;
  private selectedPolygon: L.Polygon = null;
  colorPickMode = false;
  editModeActive = false;
  private colorPickBusy = false;
  mapHintKey = 'other.menu_admission.admission_report.school_map_hint';

  private readonly starIcon = L.divIcon({
    className: 'school-map-star-icon',
    html: '<div class="school-map-star"></div>',
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -32],
  });

  private readonly polygonStyle: L.PolylineOptions = {
    color: '#16a34a',
    weight: 2,
    fillColor: '#22c55e',
    fillOpacity: 0.55,
  };

  /**
   * MUST match the visible basemap URL — analyzing a different host/style
   * shifts polygons vs the buildings on screen.
   */
  private readonly basemapTileUrl = 'https://tile.openstreetmap.de/{z}/{x}/{y}.png';

  pageParam = new PageParam({
    sorts: [
      { prop: 'school_location_name', dir: SortDirection.asc },
      { prop: 'username', dir: SortDirection.asc },
      { prop: 'contact', dir: SortDirection.asc },
      { prop: 'candidate_name', dir: SortDirection.asc },
      { prop: 'gender', dir: SortDirection.asc },
      { prop: 'date_of_birth', dir: SortDirection.asc },
      { prop: 'current_status', dir: SortDirection.asc },
      { prop: 'participant_category', dir: SortDirection.asc },
    ],
  });

  loading = {
    report: false,
    table: 0,
    export_excel: false,
    me: false,
  };

  subscription = {
    report: null,
    table: null,
    export_excel: null,
    search: null,
    me: null,
  };

  permissions = {
    view: PERMISSION_ADMISSION_REPORT_VIEW,
  };

  rows = [];
  currentPage = 1;
  columns: Array<SortableColumn> = [
    { prop: 'school_level_name', header: 'other.menu_admission.report.list.school_level', sortable: false },
    { prop: 'username', header: 'other.menu_admission.report.list.username', sortable: true },
    { prop: 'candidate_name', header: 'other.menu_admission.report.list.candidate_name', sortable: true },
    { prop: 'gender', header: 'other.menu_admission.report.list.gender', sortable: true },
    { prop: 'date_of_birth', header: 'other.menu_admission.report.list.date_of_birth', sortable: true },
    { prop: 'current_status', header: 'other.menu_admission.report.list.current_status', sortable: true },
    { prop: 'participant_category', header: 'other.menu_admission.report.list.participant_category', sortable: true },
    { prop: 'origin_school', header: 'other.menu_admission.report.list.school_origin', sortable: true },
    { prop: 'year_level_name', header: 'other.menu_admission.report.list.year_level', sortable: true },
    { prop: 'form_number', header: 'other.menu_admission.report.list.form_number', sortable: true },
    { prop: 'created_at', header: 'other.menu_admission.report.list.registration_date', sortable: true },
  ];

  open = false;

  paramForm: FormGroup;

  reportData = {
    categories: [],
    genders: [],
    origin_schools: [],
    year_levels: [],
    final_payments: null,
    registration_payments: null,
  };

  public categoryChartOptions: Partial<ChartOptions>;
  public genderChartOptions: Partial<ChartOptions>;
  public originSchoolChartOptions: Partial<ChartOptions>;
  public yearLevelChartOptions: Partial<ChartOptions>;
  public chartOptions: Partial<ChartOptions>;

  error = 'No Data';
  modal: NbDialogRef<any>;
  search: FormControl = new FormControl(null);

  datatableHide = false;

  profile = null;
  isParent = false;
  isSuperadmin = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public auth: AuthService,
    private dialogService: NbDialogService,
    private admissionService: AdmissionService,
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.check();
    this.initParamForm();
    this.initChartCategory();
    this.initChartGender();
    this.initChartSchoolOrigin();
    this.initChartYearLevel();
    this.filter();
    this.getCandidateReportChart();
  }

  ngAfterViewInit(): void {
    // Map may already be mounted; otherwise ViewChild setter handles late permission gate.
    setTimeout(() => this.initSchoolMap(), 0);
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }

  initSchoolMap(): void {
    if (!this._schoolMapEl?.nativeElement || this.map) {
      return;
    }

    // Building-level start (Kebon Jeruk campus demo), not city-wide.
    this.map = L.map(this._schoolMapEl.nativeElement, {
      zoomControl: true,
      attributionControl: true,
      maxZoom: 19,
    }).setView([-6.1914, 106.7696], 18);

    // Same host as color-detect fetch (osm.de) so polygons align with roofs.
    L.tileLayer(this.basemapTileUrl, {
      maxZoom: 19,
      crossOrigin: true,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);

    // Leaflet-Geoman — controls via our buttons only (hide cluttered default toolbar).
    const pm = (this.map as any).pm;
    pm.addControls({
      position: 'topleft',
      drawMarker: false,
      drawCircleMarker: false,
      drawPolyline: false,
      drawRectangle: false,
      drawPolygon: false,
      drawCircle: false,
      drawText: false,
      editMode: false,
      dragMode: false,
      cutPolygon: false,
      removalMode: false,
      rotateMode: false,
    });
    pm.setPathOptions({ ...this.polygonStyle });
    pm.setLang('en');

    this.map.on('pm:create', (e: any) => {
      const layer = e.layer as L.Polygon;
      if (!layer) {
        return;
      }
      try {
        this.removeOverlappingCustoms(layer.getBounds());
      } catch {
        // ignore
      }
      this.registerDrawnPolygon(layer);
    });

    this.map.on('pm:remove', (e: any) => {
      const layer = e.layer as L.Polygon;
      this.customPolygons = this.customPolygons.filter((p) => p !== layer);
      this.schoolPolygons = this.schoolPolygons.filter((p) => p !== layer);
      if (this.selectedPolygon === layer) {
        this.selectedPolygon = this.customPolygons[0] || this.schoolPolygons[0] || null;
      }
      this.ref.markForCheck();
    });

    // Click atap gedung → flood-fill by color → polygon otomatis.
    this.map.on('click', (e: L.LeafletMouseEvent) => {
      if (!this.colorPickMode || this.colorPickBusy) {
        return;
      }
      void this.autoPolygonByColor(e.latlng);
    });

    // Sample star pin — kotakan diisi via Auto by Color / draw tools.
    const first = (DUMMY_SCHOOL_LOCATIONS || [])[0] as any;
    if (first?.latitude != null && first?.longitude != null) {
      const name = first.school_location_name || first.school_name;
      const marker = L.marker([first.latitude, first.longitude], {
        icon: this.starIcon,
        zIndexOffset: 1000,
        draggable: true,
      }).addTo(this.map);
      marker.bindPopup(`<strong>${name}</strong><br/>${first.school_level_name || ''}`);
      this.schoolMarkers.push(marker);
    }

    // Default mode: click roof → auto polygon by color.
    this.colorPickMode = true;
    this.mapHintKey = 'other.menu_admission.admission_report.school_map_color_hint';

    setTimeout(() => {
      this.map?.invalidateSize();
      this.map?.setView([-6.1914, 106.7696], 18);
    }, 200);
  }

  /** Enable click-to-auto-fit polygon from building tile color. */
  onToggleColorPick(): void {
    this.colorPickMode = !this.colorPickMode;
    if (this.colorPickMode) {
      this.editModeActive = false;
      this.disableAllPmEdits();
      try {
        (this.map as any).pm?.disableDraw();
      } catch {
        // ignore
      }
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_color_hint';
    } else {
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_hint';
    }
    this.ref.markForCheck();
  }

  /** Drag vertices of the selected kotakan to fine-tune the fit. */
  onToggleEditSelected(): void {
    if (!this.map) {
      return;
    }
    if (!this.selectedPolygon) {
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_edit_need_select';
      this.ref.markForCheck();
      return;
    }

    this.editModeActive = !this.editModeActive;
    if (this.editModeActive) {
      this.colorPickMode = false;
      try {
        (this.map as any).pm?.disableDraw();
      } catch {
        // ignore
      }
      this.enablePmEdit(this.selectedPolygon);
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_edit_hint';
    } else {
      this.disableAllPmEdits();
      this.refreshPolygonArea(this.selectedPolygon);
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_hint';
    }
    this.ref.markForCheck();
  }

  private enablePmEdit(polygon: L.Polygon): void {
    this.disableAllPmEdits();
    if (!polygon || !(polygon as any).pm) {
      return;
    }
    try {
      (polygon as any).pm.enable({
        allowSelfIntersection: false,
        snappable: false,
        preventMarkerRemoval: false,
      });
    } catch {
      // ignore
    }
    // Recalc luas after user drags a vertex / edge.
    polygon.off('pm:edit');
    polygon.off('pm:markerdragend');
    polygon.off('pm:dragend');
    const onChange = () => {
      this.refreshPolygonArea(polygon);
      this.ref.markForCheck();
    };
    polygon.on('pm:edit', onChange);
    polygon.on('pm:markerdragend', onChange);
    polygon.on('pm:dragend', onChange);
  }

  /** Toolbar shortcut: start rectangle draw over a building. */
  onStartDrawRectangle(): void {
    if (!this.map) {
      return;
    }
    this.colorPickMode = false;
    this.disableAllPmEdits();
    (this.map as any).pm.enableDraw('Rectangle', { pathOptions: { ...this.polygonStyle } });
    this.mapHintKey = 'other.menu_admission.admission_report.school_map_draw_hint';
    this.ref.markForCheck();
  }

  /** Toolbar shortcut: freehand polygon over irregular building. */
  onStartDrawPolygon(): void {
    if (!this.map) {
      return;
    }
    this.colorPickMode = false;
    this.disableAllPmEdits();
    (this.map as any).pm.enableDraw('Polygon', { pathOptions: { ...this.polygonStyle } });
    this.mapHintKey = 'other.menu_admission.admission_report.school_map_draw_hint';
    this.ref.markForCheck();
  }

  private disableAllPmEdits(): void {
    [...this.schoolPolygons, ...this.customPolygons].forEach((p) => {
      if ((p as any).pm) {
        try {
          (p as any).pm.disable();
        } catch {
          // ignore
        }
      }
    });
  }

  /**
   * Auto-fit green polygon to a building by flood-filling similar tile colors
   * under the click (no Overpass — local image analysis).
   */
  private async autoPolygonByColor(latlng: L.LatLng, silent = false): Promise<void> {
    if (!this.map || this.colorPickBusy) {
      return;
    }
    this.colorPickBusy = true;
    if (!silent) {
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_color_loading';
      this.ref.markForCheck();
    }

    try {
      // Match Leaflet tile zoom (rounded) so fetch fallback lines up with the basemap.
      const zoom = Math.min(Math.max(Math.round(this.map.getZoom()), 17), 19);
      if (this.map.getZoom() < 17) {
        this.map.setZoom(18);
        this.mapHintKey = 'other.menu_admission.admission_report.school_map_color_zoom';
        return;
      }
      const ring = await this.detectBuildingRingByColor(latlng, zoom);
      if (!ring || ring.length < 4) {
        this.mapHintKey = 'other.menu_admission.admission_report.school_map_color_fail';
        return;
      }

      // Drop previous custom shapes that cover the same building (prevents stack/overlap).
      this.removeOverlappingCustoms(L.latLngBounds(ring.map((p) => L.latLng(p[0], p[1]))));

      const polygon = L.polygon(ring, { ...this.polygonStyle }).addTo(this.map);
      this.registerDrawnPolygon(polygon);
      this.mapHintKey = this.colorPickMode
        ? 'other.menu_admission.admission_report.school_map_color_hint'
        : 'other.menu_admission.admission_report.school_map_hint';
    } catch {
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_color_fail';
    } finally {
      this.colorPickBusy = false;
      this.ref.markForCheck();
    }
  }

  private async detectBuildingRingByColor(
    latlng: L.LatLng,
    zoom: number,
  ): Promise<Array<[number, number]> | null> {
    // Prefer pixels from the visible map (exact alignment). Fallback: same basemap URL.
    const fromView = this.detectFromVisibleMap(latlng);
    if (fromView) {
      return fromView;
    }
    return this.detectFromFetchedTiles(latlng, zoom);
  }

  /** Sample the Leaflet tile pane as shown — no host mismatch / no shift. */
  private detectFromVisibleMap(latlng: L.LatLng): Array<[number, number]> | null {
    if (!this.map) {
      return null;
    }
    const size = this.map.getSize();
    const canvas = document.createElement('canvas');
    canvas.width = size.x;
    canvas.height = size.y;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | null;
    if (!ctx) {
      return null;
    }

    const tilePane = this.map.getPanes()?.tilePane;
    if (!tilePane) {
      return null;
    }
    const mapRect = this.map.getContainer().getBoundingClientRect();
    const imgs = Array.from(tilePane.querySelectorAll('img.leaflet-tile')) as HTMLImageElement[];
    let drew = 0;
    for (const img of imgs) {
      if (!img.complete || img.naturalWidth === 0) {
        continue;
      }
      const r = img.getBoundingClientRect();
      try {
        ctx.drawImage(img, r.left - mapRect.left, r.top - mapRect.top, r.width, r.height);
        drew++;
      } catch {
        return null; // tainted canvas
      }
    }
    if (drew === 0) {
      return null;
    }

    let imageData: ImageData;
    try {
      imageData = ctx.getImageData(0, 0, size.x, size.y);
    } catch {
      return null;
    }

    const seed = this.map.latLngToContainerPoint(latlng);
    const seedX = Math.round(seed.x);
    const seedY = Math.round(seed.y);
    if (seedX < 0 || seedY < 0 || seedX >= size.x || seedY >= size.y) {
      return null;
    }

    let mask = this.floodFillMask(imageData, size.x, size.y, seedX, seedY, 26, 18000);
    if (!mask) {
      return null;
    }
    // Follow real roof outline (L/T/irregular), then smooth stairs — not forced to a box.
    mask = this.dilateMask(mask, size.x, size.y, 2);
    const ringPx = this.maskToSmoothRing(mask, size.x, size.y);
    if (!ringPx || ringPx.length < 4) {
      return null;
    }

    const ring: Array<[number, number]> = ringPx.map(([px, py]) => {
      const ll = this.map.containerPointToLatLng(L.point(px, py));
      return [ll.lat, ll.lng];
    });
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      ring.push([first[0], first[1]]);
    }
    return ring;
  }

  /** Fallback: fetch the same basemap tiles used on screen. */
  private async detectFromFetchedTiles(
    latlng: L.LatLng,
    zoom: number,
  ): Promise<Array<[number, number]> | null> {
    const tileSize = 256;
    const point = this.map.project(latlng, zoom);
    const tileX = Math.floor(point.x / tileSize);
    const tileY = Math.floor(point.y / tileSize);
    const radius = 1;
    const mosaicW = tileSize * (radius * 2 + 1);
    const mosaicH = mosaicW;
    const canvas = document.createElement('canvas');
    canvas.width = mosaicW;
    canvas.height = mosaicH;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | null;
    if (!ctx) {
      return null;
    }

    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const img = await this.loadBasemapTile(zoom, tileX + dx, tileY + dy);
        if (!img) {
          continue;
        }
        ctx.drawImage(img, (dx + radius) * tileSize, (dy + radius) * tileSize);
      }
    }

    const seedX = Math.floor(point.x - (tileX - radius) * tileSize);
    const seedY = Math.floor(point.y - (tileY - radius) * tileSize);
    if (seedX < 0 || seedY < 0 || seedX >= mosaicW || seedY >= mosaicH) {
      return null;
    }

    let imageData: ImageData;
    try {
      imageData = ctx.getImageData(0, 0, mosaicW, mosaicH);
    } catch {
      return null;
    }

    let mask = this.floodFillMask(imageData, mosaicW, mosaicH, seedX, seedY, 26, 12000);
    if (!mask) {
      return null;
    }
    mask = this.dilateMask(mask, mosaicW, mosaicH, 2);
    const ringPx = this.maskToSmoothRing(mask, mosaicW, mosaicH);
    if (!ringPx || ringPx.length < 4) {
      return null;
    }

    const originX = (tileX - radius) * tileSize;
    const originY = (tileY - radius) * tileSize;
    const ring: Array<[number, number]> = ringPx.map(([px, py]) => {
      const ll = this.map.unproject(L.point(originX + px, originY + py), zoom);
      return [ll.lat, ll.lng];
    });
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      ring.push([first[0], first[1]]);
    }
    return ring;
  }

  private loadBasemapTile(z: number, x: number, y: number): Promise<HTMLImageElement | null> {
    const url = this.basemapTileUrl.replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y));
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = 1;
          c.height = 1;
          const cx = c.getContext('2d') as CanvasRenderingContext2D | null;
          if (!cx) {
            resolve(null);
            return;
          }
          cx.drawImage(img, 0, 0, 1, 1);
          cx.getImageData(0, 0, 1, 1);
          resolve(img);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  /**
   * Flood-fill from seed pixel by RGB distance.
   * Stops at darker edge pixels (OSM building outlines) so roofs don't merge.
   */
  private floodFillMask(
    imageData: ImageData,
    width: number,
    height: number,
    seedX: number,
    seedY: number,
    tolerance: number,
    maxPixels: number,
  ): Uint8Array | null {
    const data = imageData.data;
    const idx0 = (seedY * width + seedX) * 4;
    const sr = data[idx0];
    const sg = data[idx0 + 1];
    const sb = data[idx0 + 2];

    // Reject seed on near-white roads / near-black labels.
    const seedBright = (sr + sg + sb) / 3;
    if (seedBright > 242 || seedBright < 55) {
      return null;
    }

    const mask = new Uint8Array(width * height);
    const stack: number[] = [seedX, seedY];
    let count = 0;
    const tol2 = tolerance * tolerance;

    while (stack.length) {
      const y = stack.pop();
      const x = stack.pop();
      if (x < 0 || y < 0 || x >= width || y >= height) {
        continue;
      }
      const i = y * width + x;
      if (mask[i]) {
        continue;
      }
      const p = i * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const bright = (r + g + b) / 3;
      // Building border lines are darker — treat as walls between roofs.
      if (bright < seedBright - 28) {
        continue;
      }
      // Roads / empty lots are much brighter/whiter than rooftops.
      if (bright > seedBright + 40) {
        continue;
      }
      const dr = r - sr;
      const dg = g - sg;
      const db = b - sb;
      if (dr * dr + dg * dg + db * db > tol2) {
        continue;
      }
      mask[i] = 1;
      count++;
      if (count > maxPixels) {
        return null; // spilled — not a discrete building
      }
      stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }

    // Too tiny = noise / label.
    if (count < 100) {
      return null;
    }
    return mask;
  }

  /** Morphological dilate — nudge outline to roof edge. */
  private dilateMask(mask: Uint8Array, width: number, height: number, times: number): Uint8Array {
    let cur = mask;
    for (let t = 0; t < times; t++) {
      const next = new Uint8Array(cur.length);
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const i = y * width + x;
          if (cur[i] || cur[i - 1] || cur[i + 1] || cur[i - width] || cur[i + width]) {
            next[i] = 1;
          }
        }
      }
      cur = next;
    }
    return cur;
  }

  /**
   * Contour of mask → Douglas–Peucker smooth ring.
   * Keeps L/T/irregular roofs; removes pixel stair-steps.
   */
  private maskToSmoothRing(
    mask: Uint8Array,
    width: number,
    height: number,
  ): Array<[number, number]> | null {
    const contour = this.traceContour(mask, width, height);
    if (!contour || contour.length < 4) {
      return null;
    }
    // Close before simplify if needed.
    const closed = contour.slice();
    const a = closed[0];
    const b = closed[closed.length - 1];
    if (a[0] !== b[0] || a[1] !== b[1]) {
      closed.push([a[0], a[1]]);
    }
    // ~4px: kills stair-steps, keeps building corners / L-shapes.
    const simplified = this.douglasPeucker(closed, 4);
    if (simplified.length < 4) {
      return null;
    }
    return this.mergeNearCollinear(simplified, 12);
  }

  private traceContour(mask: Uint8Array, width: number, height: number): Array<[number, number]> | null {
    let start = -1;
    for (let i = 0; i < mask.length; i++) {
      if (mask[i]) {
        start = i;
        break;
      }
    }
    if (start < 0) {
      return null;
    }

    const sx = start % width;
    const sy = (start / width) | 0;
    const dx = [1, 1, 0, -1, -1, -1, 0, 1];
    const dy = [0, 1, 1, 1, 0, -1, -1, -1];
    const points: Array<[number, number]> = [];
    let x = sx;
    let y = sy;
    let dir = 0;

    for (let step = 0; step < width * height; step++) {
      points.push([x, y]);
      let found = false;
      for (let k = 0; k < 8; k++) {
        const nd = (dir + 6 + k) % 8;
        const nx = x + dx[nd];
        const ny = y + dy[nd];
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) {
          continue;
        }
        if (mask[ny * width + nx]) {
          x = nx;
          y = ny;
          dir = nd;
          found = true;
          break;
        }
      }
      if (!found) {
        break;
      }
      if (x === sx && y === sy && points.length > 8) {
        break;
      }
    }
    return points.length >= 4 ? points : null;
  }

  private douglasPeucker(
    points: Array<[number, number]>,
    epsilon: number,
  ): Array<[number, number]> {
    if (points.length < 3) {
      return points.slice();
    }
    const first = points[0];
    const last = points[points.length - 1];
    let index = -1;
    let maxDist = 0;
    for (let i = 1; i < points.length - 1; i++) {
      const d = this.perpDist(points[i], first, last);
      if (d > maxDist) {
        maxDist = d;
        index = i;
      }
    }
    if (maxDist > epsilon && index > 0) {
      const left = this.douglasPeucker(points.slice(0, index + 1), epsilon);
      const right = this.douglasPeucker(points.slice(index), epsilon);
      return left.slice(0, -1).concat(right);
    }
    return [first, last];
  }

  private perpDist(
    p: [number, number],
    a: [number, number],
    b: [number, number],
  ): number {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len2 = dx * dx + dy * dy;
    if (len2 === 0) {
      return Math.hypot(p[0] - a[0], p[1] - a[1]);
    }
    return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / Math.sqrt(len2);
  }

  /** Drop mid-points that nearly lie on a straight edge. */
  private mergeNearCollinear(
    points: Array<[number, number]>,
    angleDeg: number,
  ): Array<[number, number]> {
    if (points.length < 5) {
      return points;
    }
    const thr = (angleDeg * Math.PI) / 180;
    const out: Array<[number, number]> = [points[0]];
    for (let i = 1; i < points.length - 1; i++) {
      const prev = out[out.length - 1];
      const cur = points[i];
      const next = points[i + 1];
      const ax = cur[0] - prev[0];
      const ay = cur[1] - prev[1];
      const bx = next[0] - cur[0];
      const by = next[1] - cur[1];
      const la = Math.hypot(ax, ay) || 1;
      const lb = Math.hypot(bx, by) || 1;
      const dot = (ax / la) * (bx / lb) + (ay / la) * (by / lb);
      const ang = Math.acos(Math.max(-1, Math.min(1, dot)));
      // Keep corner if turn is significant.
      if (ang > thr) {
        out.push(cur);
      }
    }
    out.push(points[points.length - 1]);
    return out.length >= 4 ? out : points;
  }

  /** Remove custom polygons/pins that heavily overlap the new building box. */
  private removeOverlappingCustoms(newBounds: L.LatLngBounds): void {
    const keepPolygons: L.Polygon[] = [];
    const removeMarkersAt: L.LatLng[] = [];

    this.customPolygons.forEach((p) => {
      const b = p.getBounds();
      const overlap = this.boundsOverlapRatio(b, newBounds);
      if (overlap > 0.35) {
        removeMarkersAt.push(b.getCenter());
        this.map?.removeLayer(p);
        if (this.selectedPolygon === p) {
          this.selectedPolygon = null;
        }
      } else {
        keepPolygons.push(p);
      }
    });
    this.customPolygons = keepPolygons;

    this.customMarkers = this.customMarkers.filter((m) => {
      const near = removeMarkersAt.some((c) => m.getLatLng().distanceTo(c) < 25);
      if (near) {
        this.map?.removeLayer(m);
        return false;
      }
      return true;
    });
  }

  private boundsOverlapRatio(a: L.LatLngBounds, b: L.LatLngBounds): number {
    if (!a.intersects(b)) {
      return 0;
    }
    const west = Math.max(a.getWest(), b.getWest());
    const east = Math.min(a.getEast(), b.getEast());
    const south = Math.max(a.getSouth(), b.getSouth());
    const north = Math.min(a.getNorth(), b.getNorth());
    if (east <= west || north <= south) {
      return 0;
    }
    const inter = (east - west) * (north - south);
    const areaA = Math.max(1e-18, (a.getEast() - a.getWest()) * (a.getNorth() - a.getSouth()));
    const areaB = Math.max(1e-18, (b.getEast() - b.getWest()) * (b.getNorth() - b.getSouth()));
    return inter / Math.min(areaA, areaB);
  }

  private registerDrawnPolygon(layer: L.Polygon): void {
    this.customPinCount += 1;
    const label = this.translate.instant('other.menu_admission.admission_report.school_map_custom_pin');
    const title = `${label} #${this.customPinCount}`;
    const areaM2 = this.polygonAreaM2(layer);
    const areaLabel = this.translate.instant('other.menu_admission.admission_report.school_map_area');
    const areaText = `${areaLabel}: ± ${Math.round(areaM2).toLocaleString('id-ID')} m²`;
    (layer as any)._buildingAreaM2 = areaM2;

    // Disable edit handles by default — Geoman red box was stacking on top of green fill.
    if ((layer as any).pm) {
      try {
        (layer as any).pm.disable();
      } catch {
        // ignore
      }
    }

    layer.setStyle({ ...this.polygonStyle });
    (layer as any)._pinTitle = title;
    this.bindPolygonAreaLabels(layer, title, areaText);
    layer.on('click', (ev: L.LeafletMouseEvent) => {
      L.DomEvent.stopPropagation(ev);
      this.selectSchoolPolygon(layer);
      // Click existing kotakan → enter adjust mode.
      this.colorPickMode = false;
      this.editModeActive = true;
      this.enablePmEdit(layer);
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_edit_hint';
      this.fitMapToBuilding(layer);
      this.ref.markForCheck();
    });
    this.customPolygons.push(layer);

    const center = layer.getBounds().getCenter();
    const marker = L.marker(center, { draggable: true }).addTo(this.map);
    (layer as any)._pinMarker = marker;
    marker.bindPopup(
      `<strong>${title}</strong><br/>${areaText}<br/>${center.lat.toFixed(5)}, ${center.lng.toFixed(5)}`,
    );
    marker.openPopup();
    marker.on('click', (ev: L.LeafletMouseEvent) => {
      L.DomEvent.stopPropagation(ev);
      this.selectSchoolPolygon(layer);
      this.colorPickMode = false;
      this.editModeActive = true;
      this.enablePmEdit(layer);
      this.mapHintKey = 'other.menu_admission.admission_report.school_map_edit_hint';
      this.fitMapToBuilding(layer);
      this.ref.markForCheck();
    });
    this.customMarkers.push(marker);

    this.selectSchoolPolygon(layer);
    this.fitMapToBuilding(layer);

    // Right after auto-detect / draw → ready to drag corners.
    this.colorPickMode = false;
    this.editModeActive = true;
    this.enablePmEdit(layer);
    this.mapHintKey = 'other.menu_admission.admission_report.school_map_edit_hint';
    this.ref.markForCheck();
  }

  private bindPolygonAreaLabels(layer: L.Polygon, title: string, areaText: string): void {
    layer.bindTooltip(`${title}<br/>${areaText}`, {
      sticky: true,
      direction: 'top',
      opacity: 0.95,
    });
  }

  private refreshPolygonArea(layer: L.Polygon): void {
    if (!layer) {
      return;
    }
    const areaM2 = this.polygonAreaM2(layer);
    (layer as any)._buildingAreaM2 = areaM2;
    const title =
      (layer as any)._pinTitle ||
      this.translate.instant('other.menu_admission.admission_report.school_map_custom_pin');
    const areaLabel = this.translate.instant('other.menu_admission.admission_report.school_map_area');
    const areaText = `${areaLabel}: ± ${Math.round(areaM2).toLocaleString('id-ID')} m²`;
    this.bindPolygonAreaLabels(layer, title, areaText);

    const marker: L.Marker = (layer as any)._pinMarker;
    if (marker) {
      const center = layer.getBounds().getCenter();
      marker.setLatLng(center);
      marker.setPopupContent(
        `<strong>${title}</strong><br/>${areaText}<br/>${center.lat.toFixed(5)}, ${center.lng.toFixed(5)}`,
      );
    }
  }

  /** Geodesic polygon area in m² (spherical excess). */
  private polygonAreaM2(layer: L.Polygon): number {
    const latlngs = layer.getLatLngs();
    const ring: L.LatLng[] = Array.isArray(latlngs[0])
      ? (latlngs[0] as L.LatLng[])
      : (latlngs as L.LatLng[]);
    if (!ring || ring.length < 3) {
      return 0;
    }
    const R = 6378137; // WGS84
    let area = 0;
    for (let i = 0; i < ring.length; i++) {
      const p1 = ring[i];
      const p2 = ring[(i + 1) % ring.length];
      area +=
        this.degToRad(p2.lng - p1.lng) *
        (2 + Math.sin(this.degToRad(p1.lat)) + Math.sin(this.degToRad(p2.lat)));
    }
    return Math.abs((area * R * R) / 2);
  }

  private degToRad(deg: number): number {
    return (deg * Math.PI) / 180;
  }

  private addBuildingPolygon(
    ring: Array<[number, number]>,
    name: string,
    isCustom = false,
  ): L.Polygon {
    const polygon = L.polygon(ring, { ...this.polygonStyle }).addTo(this.map);
    polygon.bindTooltip(name, { sticky: true, direction: 'top' });
    polygon.on('click', (e: L.LeafletMouseEvent) => {
      L.DomEvent.stopPropagation(e);
      this.selectSchoolPolygon(polygon);
      this.fitMapToBuilding(polygon);
      this.ref.markForCheck();
    });
    if (isCustom) {
      this.customPolygons.push(polygon);
    } else {
      this.schoolPolygons.push(polygon);
    }
    return polygon;
  }

  /** Starter box only — user should reshape with Geoman handles to match roof. */
  private buildDefaultBox(lat: number, lng: number, half = 0.00012): Array<[number, number]> {
    return [
      [lat - half, lng - half * 1.15],
      [lat - half, lng + half * 1.15],
      [lat + half, lng + half * 1.15],
      [lat + half, lng - half * 1.15],
      [lat - half, lng - half * 1.15],
    ];
  }

  private selectSchoolPolygon(polygon: L.Polygon): void {
    const all = [...this.schoolPolygons, ...this.customPolygons];
    all.forEach((p) => {
      p.setStyle({ ...this.polygonStyle });
      if ((p as any).pm && p !== polygon) {
        try {
          (p as any).pm.disable();
        } catch {
          // ignore
        }
      }
    });
    this.selectedPolygon = polygon;
    if (polygon) {
      polygon.setStyle({
        color: '#15803d',
        weight: 2,
        fillColor: '#22c55e',
        fillOpacity: 0.62,
      });
      polygon.bringToFront();
      if (this.editModeActive) {
        this.enablePmEdit(polygon);
      }
    }
  }

  /** Fit tightly to a building polygon (kotakan gedung). */
  fitMapToBuilding(polygon?: L.Polygon): void {
    if (!this.map) {
      return;
    }
    const target =
      polygon || this.selectedPolygon || this.customPolygons[0] || this.schoolPolygons[0];
    if (!target) {
      this.map.setView([-6.1914, 106.7696], 18);
      return;
    }
    this.map.fitBounds(target.getBounds().pad(0.4), {
      maxZoom: 19,
      animate: true,
    });
  }

  fitMapToMarkers(): void {
    if (!this.map) {
      return;
    }
    const layers: L.Layer[] = [...this.schoolPolygons, ...this.customPolygons];
    if (layers.length === 0) {
      this.map.setView([-6.1914, 106.7696], 18);
      return;
    }
    const group = L.featureGroup(layers);
    this.map.fitBounds(group.getBounds().pad(0.25), {
      maxZoom: 18,
      animate: true,
    });
  }

  onFitMapToObjects(): void {
    if (this.selectedPolygon) {
      this.fitMapToBuilding(this.selectedPolygon);
    } else {
      this.fitMapToMarkers();
    }
  }

  onClearCustomPins(): void {
    this.customMarkers.forEach((m) => this.map?.removeLayer(m));
    this.customPolygons.forEach((p) => this.map?.removeLayer(p));
    this.customMarkers = [];
    this.customPolygons = [];
    this.customPinCount = 0;
    this.selectedPolygon = this.schoolPolygons[0] || null;
    if (this.selectedPolygon) {
      this.selectSchoolPolygon(this.selectedPolygon);
    }
    this.fitMapToBuilding(this.selectedPolygon);
    this.mapHintKey = 'other.menu_admission.admission_report.school_map_hint';
    this.ref.markForCheck();
  }

  check(): void {
    this.loading.me = true;

    if (this.subscription.me) {
      this.subscription.me.unsubscribe();
    }

    this.subscription.me = this.auth.check('dashboard-list').subscribe(
      (res) => {
        if (res.status) {
          this.profile = res.data;
          // sementara ini asumsinya kalo ga ada roles ya berarti parent
          this.isParent = !res.data.roles || res.data.roles.includes('ORANGTUA');
          this.isSuperadmin = res.data.roles.includes('SUPERADMIN');
        } else {
          this.toastr.danger(res.message, code.error.error);
        }

        if (this.isParent) {
          this.router.navigate(['/pages/admission/registration/ppdb/parent-v2'], { relativeTo: this.route });
        }

        this.loading.me = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.loading.me = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      },
    );
  }

  initParamForm(): void {
    this.paramForm = new FormGroup({
      academic_year: new FormControl(null),
      school_level_id: new FormControl(null),
      school_level_name: new FormControl(null),
      school_location_id: new FormControl(null),
      school_location_name: new FormControl(null),
    });
  }

  filter(): void {
    if (this.subscription.search) {
      this.subscription.search.unsubscribe();
    }
    this.subscription.search = this.search.valueChanges.pipe(debounceTime(1000)).subscribe((res) => {
      this.setPage(null, true);
    });
  }

  getCandidateReportChart(): void {
    if (!this.paramForm.controls['academic_year'].value) {
      return;
    }

    if (this.subscription.report) {
      this.subscription.report.unsubscribe();
    }

    this.loading.report = true;
    this.subscription.report = this.admissionService.reportChart(this.paramForm.value).subscribe(
      (res) => {
        if (res.status) {
          this.reportData = res.data;

          this.categoryChartOptions.series = this.reportData.categories.map((i) => +i.total);
          this.categoryChartOptions.labels = this.reportData.categories.map((i) => i.participant_category);

          this.genderChartOptions.series = this.reportData.genders.map((i) => +i.total);
          this.genderChartOptions.labels = this.reportData.genders.map((i) => i.gender || 'Unknown');

          this.originSchoolChartOptions.series = this.reportData.origin_schools.map((i) => +i.total);
          this.originSchoolChartOptions.labels = this.reportData.origin_schools.map(
            (i) => i.origin_school || 'Unknown',
          );

          this.yearLevelChartOptions.series = this.reportData.year_levels.map((i) => +i.total);
          let index = 0;
          this.yearLevelChartOptions.labels = this.reportData.year_levels.map(
            (i) => i.year_level_name || `Unknown-${++index}`,
          );
        } else {
          this.toastr.danger(res.message, code.error.error);
        }
        this.loading.report = false;
        this.ref.detectChanges();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.loading.report = false;
        this.ref.detectChanges();
      },
    );
  }

  initChartCategory(): void {
    this.categoryChartOptions = {
      series: [],
      chart: {
        width: 400,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
  }

  initChartGender(): void {
    this.genderChartOptions = {
      series: [],
      chart: {
        width: 400,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
  }

  initChartSchoolOrigin(): void {
    this.originSchoolChartOptions = {
      series: [],
      chart: {
        width: 500,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: 'bottom',
              verticalAlign: 'center',
              containerMargin: {
                left: 35,
                right: 60,
              },
            },
          },
        },
      ],
    };
  }

  initChartYearLevel(): void {
    this.yearLevelChartOptions = {
      series: [],
      chart: {
        width: 400,
        type: 'pie',
        fontFamily: 'Inter, sans-serif',
      },
      labels: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    };
  }

  onChangeAcademicYear(item): void {
    this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);

    this.paramForm.controls['school_level_id'].setValue(null);
    this.paramForm.controls['school_level_name'].setValue(null);
    this.paramForm.controls['school_location_id'].setValue(null);
    this.paramForm.controls['school_location_name'].setValue(null);

    this.getCandidateReportChart();
  }

  onChangeSchoolLevelAndLocation(item): void {
    this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
    this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);

    this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
    this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);

    this.getCandidateReportChart();
  }

  onClickViewCandidates(template: TemplateRef<any>): void {
    this.modal = this.dialogService.open(template, {
      closeOnBackdropClick: false,
      closeOnEsc: true,
    });
    this.setPage(null, true);
  }

  onCloseViewCandidates() {
    this.modal.close();
  }

  onSort(event: SortEvent) {
    if (!event) {
      return;
    }
    // set sorting
    this.pageParam.sorts = [
      { prop: event.prop, dir: event.dir === SortDirection.desc ? SortDirection.desc : SortDirection.asc },
    ];
    // get data & reset page
    this.setPage(1, true);
  }

  onExportExcel(): void {
    if (this.subscription.export_excel && this.subscription.export_excel.closed) {
      this.subscription.export_excel.unsubscribe();
    }

    this.subscription.export_excel = this.admissionService.reportExportExcel(this.paramForm.value).subscribe(
      (res) => {
        saveAs(res, 'Candidate-Report.xlsx');
        this.ref.markForCheck();
      },
      (err) => {
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.markForCheck();
      },
    );
  }

  getCandidateReports(): Observable<PagedData<any>> {
    return this.admissionService
      .reportList({
        ...PageParam.encode(this.pageParam),
        search: this.search.value,
        academic_year: this.paramForm.value.academic_year,
        school_level_id: this.paramForm.value.school_level_id,
        school_location_id: this.paramForm.value.school_location_id,
      })
      .pipe(
        map((i) => {
          if (i.status) {
            return {
              data: i.data,
              page: {
                offset: i.meta.page.offset,
                size: i.meta.page.size,
                page_number: i.meta.page.page_number,
                total_elements: i.meta.page.total_elements,
              },
            };
          } else {
            this.error = i.message;
            this.toastr.danger(i.message, code.error.error);
          }
        }),
      );
  }

  setPage(pageNumber: number = 1, reset: boolean = false) {
    pageNumber = reset ? 1 : (pageNumber || this.currentPage || 1);
    if (reset) {
      this.datatableHide = true;
      this.loading.table = 0;
      this.pageParam.resetPage(50);
      this.rows = [];
      this.currentPage = 1;
    }

    this.currentPage = pageNumber;
    this.pageParam.page_number = pageNumber - 1;
    this.pageParam.size = 50;
    this.pageParam.offset = (pageNumber - 1) * 15;

    this.loading.table++;
    this.ref.detectChanges();

    if (this.subscription.table) {
      this.subscription.table.unsubscribe();
    }

    this.subscription.table = this.getCandidateReports().subscribe(
      (pagedData) => {
        if (!pagedData) {
          this.loading.table--;
          this.ref.detectChanges();
          return;
        }

        // update total count
        this.pageParam.total_elements = pagedData.page.total_elements;

        this.rows = pagedData.data || [];

        this.loading.table--;

        this.datatableHide = false;

        // detect changes
        this.ref.detectChanges();

        this.scrollTableToTop();
      },
      (error) => {
        this.datatableHide = false;

        this.loading.table--;
        // detect changes
        this.ref.detectChanges();
      },
    );
  }

  scrollTableToTop(): void {
    scrollLayoutToTop();
  }

  openModal(): void {
    this.open = !this.open;
  }

  closeModal(item) {
    this.open = !item;
  }

  onRedirectToCandidateDetail(item: any): void {
    this.modal.close();
    this.router.navigate([`../candidate/information/${item.candidate_id}/profile`], { relativeTo: this.route });
  }
}
