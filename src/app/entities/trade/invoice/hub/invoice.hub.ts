

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Invoice, InvoiceService } from '..';
import { InvoiceEditUI } from '../edit/invoice.edit'
import { InvoiceDeleteUI } from '../delete/invoice.delete'
import { AdvertisementPlan } from '../../../core/advertisementPlan';
import { ApplyDiscountCredit } from '../../applyDiscountCredit';
import { ApplyDiscountCreditEditUI } from '../../applyDiscountCredit/edit/applyDiscountCredit.edit';
import { Payment } from '../../payment';
import { PaymentEditUI } from '../../payment/edit/payment.edit';



@Component({
  selector: 'trade-invoice-index',
  templateUrl: './invoice.hub.html',
  styleUrls: ['./invoice.hub.scss'],
  providers: [InvoiceService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    InvoiceEditUI,
    InvoiceDeleteUI,
    LookupComponent,
		ApplyDiscountCreditEditUI,
		PaymentEditUI,
  ]
})
export class InvoiceHubUI extends HubUI<Invoice> implements IHubUI<Invoice> {

  constructor(public override service: InvoiceService = inject(InvoiceService)) {
    super(service);
    this.advertisementPlanLinker = new ForeignkeyLinker<AdvertisementPlan>(this.service.advertisementPlanService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  اعمال کد تخفیف', () => this.onAddApplyDiscountCredit()),
			new DropdownMenuItem('افزودن  پرداخت', () => this.onAddPayment()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  پلن آگهی', () => this.navigateToUrl('/core/advertisementPlan')),
		];
  }

  public advertisementPlanLinker: ForeignkeyLinker<AdvertisementPlan>;

  
  @ViewChild('applyDiscountCreditEditUI')
  public applyDiscountCreditEditUI!: ApplyDiscountCreditEditUI;

  onAddApplyDiscountCredit() {
    let applyDiscountCredit = new ApplyDiscountCredit();
    applyDiscountCredit.invoice = this.currentInstance;
    this.applyDiscountCreditEditUI.Show(applyDiscountCredit);
  }


	
  @ViewChild('paymentEditUI')
  public paymentEditUI!: PaymentEditUI;

  onAddPayment() {
    let payment = new Payment();
    payment.invoice = this.currentInstance;
    this.paymentEditUI.Show(payment);
  }


}
