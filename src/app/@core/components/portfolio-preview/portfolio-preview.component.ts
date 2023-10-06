import {ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit, ViewChild} from '@angular/core';
import {NbToastrService} from '@nebular/theme';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import { faMeh, faSmile, faFrown } from '@fortawesome/free-regular-svg-icons';
import {StudentService} from '../../api/student.service';
import {code} from '../../data/code';



@Component({
  selector: 'skr-portfolio-preview',
  templateUrl: './portfolio-preview.component.html',
  styleUrls: ['./portfolio-preview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioPreviewComponent implements OnInit {

  @ViewChild('tableStudentPortfolio') tableStudentPortfolio;

  @Input() studentId = null;

  @Input() subjectId = null;

  @Input() userDetail = null;

  @Input() portfolioId = null;

  @Input() list = false;

  loading = {
    get_portfolio_list: false,
    post_comment: false,
    rating: false,
    delete_comment: false,
    edit_comment: false,
  };

  subscriber = {
    get_studentPortfolioList: null,
    post_comment: null,
    rating: null,
    delete_comment: null,
    edit_comment: null,
  };

  studentPortfolioList = null;

  newComment = null;

  faMeh = faMeh;
  faSmile = faSmile;
  faFrown = faFrown;

  tempComment = [];
  showEdit = [];

  constructor(
    private toastr: NbToastrService,
    private ref: ChangeDetectorRef,
    private studentService: StudentService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    this.getStudentPortfolioList();
  }

  sanitizeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  getStudentPortfolioList() {
    this.loading.get_portfolio_list = true;

    const data = {
      subject_id: this.subjectId,
      student_id: this.studentId,
      portfolio_id: this.portfolioId,
      list: this.list,
    };

    this.subscriber.get_studentPortfolioList =
      this.studentService.getStudentPortfolioListPublished(data)
        .subscribe(response => {
          if (response.status) {
            this.studentPortfolioList = response.data;
            this.showEdit = [];
            this.tempComment = [];
            for (let i = 0; i < this.studentPortfolioList.length; i ++) {
              this.showEdit[i] = [];
              this.tempComment[i] = [];
              for (let j = 0; j < this.studentPortfolioList[i].attachments.length; j++) {
                if (!this.studentPortfolioList[i].attachments[j].attachment_file_format) {
                  this.studentPortfolioList[i].attachments[j].attachment_url = this.sanitizeUrl(this.studentPortfolioList[i].attachments[j].attachment_url);
                }
              }
              for (let j = 0; j < this.studentPortfolioList[i].comments.length; j++) {
                this.showEdit[i].push(false);
                this.tempComment[i].push(null);
              }
            }
          } else {
            this.toastr.danger(response.message, code.error.error);
          }
          this.loading.get_portfolio_list = false;
          this.ref.detectChanges();
        }, error => {
          this.loading.get_portfolio_list = false;
          this.toastr.danger(error, code.error.error);
          this.ref.detectChanges();
        });
  }

  onClickPostComment(index) {
    this.loading.post_comment = true;

    const data = {
      portfolio_id: this.studentPortfolioList[index].portfolio_id,
      user_id: this.userDetail.user_id,
      comment: this.newComment,
      user_uuid: this.userDetail.user_uuid,
    };
    this.subscriber.post_comment = this.studentService.postNewComment(data)
      .subscribe(response => {
        if (response.status) {
          this.newComment = null;
          this.getStudentPortfolioList();
          this.ref.detectChanges();
        }
        this.loading.post_comment = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.post_comment = false;
        this.toastr.danger(error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onChangeRating(index, rating = null) {
    if (this.userDetail.roles === 'STUDENT' || this.userDetail === 'ORANGTUA') {
      this.studentPortfolioList[index].rating = rating;
      this.onUpdateRating(index);
    }
  }

  onUpdateRating(index) {
    this.loading.rating = true;

    const data = {
      portfolio_id: this.studentPortfolioList[index].portfolio_id,
      rating: this.studentPortfolioList[index].rating,
    };

    this.subscriber.rating = this.studentService.updateRating(data)
      .subscribe(response => {
        if (response.status) {
          this.getStudentPortfolioList();
          this.ref.detectChanges();
        }
        this.loading.rating = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.rating = false;
        this.toastr.danger(error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onDelete(id) {
    this.loading.delete_comment = true;

    this.subscriber.delete_comment = this.studentService.deleteComment(id)
      .subscribe(response => {
        if (response.status) {
          this.getStudentPortfolioList();
          this.ref.detectChanges();
        }
        this.loading.delete_comment = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.delete_comment = false;
        this.toastr.danger(error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onEdit(index, indexComment, comment) {
    if (this.showEdit[index][indexComment] === false) {
      this.showEdit[index][indexComment] = true;
      this.tempComment[index][indexComment] = comment;
    } else {
      this.showEdit[index][indexComment] = false;
    }
  }


  onUpdate(portfolioCommentId, index, indexComment) {
    this.loading.edit_comment = true;
    const data = {
      comment: this.tempComment[index][indexComment],
      portfolio_comment_id: portfolioCommentId,
    };

    this.subscriber.edit_comment = this.studentService.updateComment(data)
      .subscribe(response => {
        if (response.status) {
          this.getStudentPortfolioList();
          this.ref.detectChanges();
        }
        this.loading.edit_comment = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.edit_comment = false;
        this.toastr.danger(error, code.error.error);
        this.ref.detectChanges();
      });
    this.tempComment = null;
  }
}
