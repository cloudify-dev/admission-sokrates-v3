import { Component, OnInit } from '@angular/core';
import {FormControl} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-school-gallery-filtered-list',
  templateUrl: './school-gallery-filtered-list.component.html',
  styleUrls: ['./school-gallery-filtered-list.component.scss'],
})
export class SchoolGalleryFilteredListComponent implements OnInit {

  data = [
    {
      option_id: 1,
      option_name: 'Photos',
    },
    {
      option_id: 2,
      option_name: 'Newsletters',
    },
  ];

  showPhoto: boolean = false;
  showNewsletter: boolean = false;
  selectForm = new FormControl();
  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
  }

  showForm() {
    if (this.selectForm.value === 1) {
      this.showPhoto = true;
      this.showNewsletter = false;
    } else if (this.selectForm.value === 2) {
      this.showPhoto = false;
      this.showNewsletter = true;
    }
  }
  onCLickAddAlbum() {
    this.router.navigate([`./add-album`], {relativeTo: this.route});
  }
  onCLickAddNewsletter() {
    this.router.navigate([`./add-newsletter`], {relativeTo: this.route});
  }
}
