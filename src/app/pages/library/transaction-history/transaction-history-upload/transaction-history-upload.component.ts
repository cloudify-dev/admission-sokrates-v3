import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {FileService} from '../../../../@core/utils/file.service';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'skr-transaction-history-upload',
  templateUrl: './transaction-history-upload.component.html',
  styleUrls: ['./transaction-history-upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionHistoryUploadComponent implements OnInit {

  transactionHistoryForm: FormGroup;
  file = null;

  constructor(
    private fileService: FileService,
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.transactionHistoryForm = new FormGroup({
      transaction_history_pathfile: new FormControl(null, Validators.required),
    });
  }

  onFileChange(event): void {
    if (event.target.files.length > 0) {
      const name = event.target.files[0].name;
      const params = {name: name, type: event.target.files[0].type };
      this.transactionHistoryForm.controls['transaction_history_pathfile'].setValue(params);
      this.file = event.target.files[0];
    }
  }

  onCancel(): void {
    this.router.navigate([`../`], {relativeTo: this.route});
  }

}
