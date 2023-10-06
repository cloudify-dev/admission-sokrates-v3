import swal from 'sweetalert2';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NbDialogService, NbToastrService} from '@nebular/theme';
import {StoreService} from '../../../../@core/api/store.service';
import {AuthService} from '../../../../@core/api/auth.service';
import {StudentService} from '../../../../@core/api/student.service';
import {code} from '../../../../@core/data/code';

@Component({
  selector: 'skr-school-store-cart',
  templateUrl: './school-store-cart.component.html',
  styleUrls: ['./school-store-cart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolStoreCartComponent implements OnInit {

  @ViewChild('modalCheckout', {static: true}) modalCheckout: TemplateRef<any>;
  modalRef = null;

  dialogRef;

  cart = null;
  parentUuid = null;
  children = null;
  totalPrice = 0;
  checkedProduct = 0;
  orderNote = null;
  paymentMethod = null;
  emptyCart = null;

  childrenCart = [];

  subscriber: any;

  loading = {
    get_list: false,
    submit: false,
  };

  paymentMethods = [
    {
      payment_method_id: 1,
      payment_type: 'Cash On Delivery',
      checked: false,
    },
    {
      payment_method_id: 2,
      payment_type: 'Transfer Bank',
      checked: false,
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: NbToastrService,
    private storeService: StoreService,
    private ref: ChangeDetectorRef,
    private authService: AuthService,
    private studentService: StudentService,
    private dialogService: NbDialogService,
  ) {}

  ngOnInit(): void {
    this.getParent();
  }

  getParent() {
    this.authService.check()
      .subscribe(res => {
        if (res.status) {
          this.parentUuid = res.data.user_uuid;
          this.getChildren();
        }
      }, error => {
        throw Error(error);
      });
  }

  getChildren() {
    this.studentService.studentFromParent(
      {
        parent_uuid: this.parentUuid,
      },
    ).subscribe(res => {
      if (res.status) {
        this.children = res.data;
        this.getCartList();
      }
    }, error => {
      throw Error(error);
    });
  }

  getCartList() {
    this.loading.get_list = true;

    if (this.subscriber) {
      this.subscriber.unsubscribe();
    }

    this.subscriber = this.storeService.getCartList(this.children)
      .subscribe(response => {
        if (response.status) {
          this.childrenCart = response.data.cart;
          this.emptyCart = response.data.allCartEmpty;
        } else {
          this.toastr.danger(response.message, code.error.error);
        }
        this.loading.get_list = false;
        this.ref.detectChanges();
      }, error => {
        this.loading.get_list = false;
        this.toastr.danger(code.error.internal_server_error, code.error.error);
        this.ref.detectChanges();
      });
  }

  onCheckAll(i) {
    for (let j = 0; j < this.childrenCart[i].uniform.length; j++) {
      this.childrenCart[i].uniform[j].checked = this.childrenCart[i].checked;
    }
    for (let j = 0; j < this.childrenCart[i].book.length; j++) {
      this.childrenCart[i].book[j].checked = this.childrenCart[i].checked;
    }
    for (let j = 0; j < this.childrenCart[i].stationery.length; j++) {
      this.childrenCart[i].stationery[j].checked = this.childrenCart[i].checked;
    }
    for (let j = 0; j < this.childrenCart[i].otherProduct.length; j++) {
      this.childrenCart[i].otherProduct[j].checked = this.childrenCart[i].checked;
    }
    this.onValidateCheckChild();
  }

  onCheckProduct(i) {
    let checkedAll = true;
    for (let j = 0; j < this.childrenCart[i].uniform.length; j++) {
      if (!this.childrenCart[i].uniform[j].checked) {
        checkedAll = false;
        break;
      }
    }
    for (let j = 0; j < this.childrenCart[i].book.length; j++) {
      if (!this.childrenCart[i].book[j].checked) {
        checkedAll = false;
        break;
      }
    }
    for (let j = 0; j < this.childrenCart[i].stationery.length; j++) {
      if (!this.childrenCart[i].stationery[j].checked) {
        checkedAll = false;
        break;
      }
    }
    for (let j = 0; j < this.childrenCart[i].otherProduct.length; j++) {
      if (!this.childrenCart[i].otherProduct[j].checked) {
        checkedAll = false;
        break;
      }
    }

    this.childrenCart[i].checked = checkedAll;
    this.onValidateCheckChild();
  }

  onValidateCheckChild() {
    let checked = 0;
    let total_price = 0;
    let total_amount_per_child = 0;
    let total_item_per_child = 0;
    for (let i = 0; i < this.childrenCart.length; i++) {
      total_amount_per_child = 0;
      total_item_per_child = 0;
      for (let j = 0; j < this.childrenCart[i].book.length; j++) {
        if (this.childrenCart[i].book[j].checked) {
          checked++;
          total_item_per_child++;
          total_price += (this.childrenCart[i].book[j].sell_price * this.childrenCart[i].book[j].quantity);
          total_amount_per_child += (this.childrenCart[i].book[j].sell_price * this.childrenCart[i].book[j].quantity);
        }
      }
      for (let j = 0; j < this.childrenCart[i].uniform.length; j++) {
        if (this.childrenCart[i].uniform[j].checked) {
          checked++;
          total_item_per_child++;
          total_price += (this.childrenCart[i].uniform[j].price * this.childrenCart[i].uniform[j].quantity);
          total_amount_per_child += (this.childrenCart[i].uniform[j].price * this.childrenCart[i].uniform[j].quantity);
        }
      }
      for (let j = 0; j < this.childrenCart[i].stationery.length; j++) {
        if (this.childrenCart[i].stationery[j].checked) {
          checked++;
          total_item_per_child++;
          total_price += (this.childrenCart[i].stationery[j].sell_price * this.childrenCart[i].stationery[j].quantity);
          total_amount_per_child += (this.childrenCart[i].stationery[j].sell_price * this.childrenCart[i].stationery[j].quantity);
        }
      }
      for (let j = 0; j < this.childrenCart[i].otherProduct.length; j++) {
        if (this.childrenCart[i].otherProduct[j].checked) {
          checked++;
          total_item_per_child++;
          total_price += (this.childrenCart[i].otherProduct[j].sell_price * this.childrenCart[i].otherProduct[j].quantity);
          total_amount_per_child += (this.childrenCart[i].otherProduct[j].sell_price * this.childrenCart[i].otherProduct[j].quantity);
        }
      }

      this.childrenCart[i].amount = total_amount_per_child;
      this.childrenCart[i].total_item = total_item_per_child;
    }

    this.checkedProduct = checked;
    this.totalPrice = total_price;
  }

  onRemoveItem(cartId) {
    swal.fire({
      text: 'Are you sure want to Remove Product?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Confirm',
    }).then((result) => {
      if (result.isConfirmed) {
        this.storeService.removeItemfromCart(cartId).subscribe(res => {
          if (res.status) {
            this.toastr.success('Product Removed');
            this.ref.detectChanges();
          }
        }, error => {
          throw Error(error);
        });
      }
    });
  }

  onManualChangeQuantity(item) {
    setTimeout(() => {
      this.onChangeQuantity(item);
    }, 1000);
  }

  onChangeQuantity(item) {
    this.storeService.changeQuantityCart({id: item.cart_id, quantity: item.quantity}).subscribe(res => {
      if (res.status) {
        this.ref.detectChanges();
      }
    }, error => {
      throw Error(error);
    });
  }

  onCheckout() {
    this.dialogRef = this.dialogService.open(this.modalCheckout, {
      hasScroll: true,
      closeOnBackdropClick: false,
    });
  }

  onCheckoutCart() {
    this.loading.submit = true;
    this.storeService.cartCheckout({
      childrenCart: this.childrenCart,
      details: {
        order_note: this.orderNote,
        payment_method_id: this.paymentMethod,
        status: 'Ordered',
      },
    }).subscribe(res => {
      if (res.status) {
        this.toastr.success('Items Ordered');
        this.onClose();
        this.ref.detectChanges();
      } else {
        this.toastr.danger(res.message, code.error.error);
      }
      this.loading.submit = false;
    }, error => {
      throw Error(error);
    });
  }

  onClose() {
    this.dialogRef.close();
  }

  onCheckPaymentMethod(i) {
    this.paymentMethod = this.paymentMethods[i].checked ? this.paymentMethods[i].payment_method_id : null;

    for (let j = 0; j < this.paymentMethods.length; j++) {
      if (j !== i) {
        this.paymentMethods[j].checked = false;
      }
    }
  }
}
