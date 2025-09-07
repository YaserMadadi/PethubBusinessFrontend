import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Invoice, InvoiceService } from '..';
import { Invoice_ApplyDiscountCredit_DetailUI } from '../detail/invoice-applyDiscountCredit.detail';
import { Invoice_Payment_DetailUI } from '../detail/invoice-payment.detail';



@Component({
  selector: 'trade-invoice-master',
  templateUrl: './invoice.master.html',
  styleUrls: ['./invoice.master.scss'],
  providers: [
    InvoiceService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //InvoiceEditUI,        
    //InvoiceDeleteUI,
    Invoice_ApplyDiscountCredit_DetailUI,
				Invoice_Payment_DetailUI
  ]
})
export class InvoiceMasterUI extends MasterUI<Invoice> implements IMasterUI<Invoice> {

  constructor() {
    super(inject(InvoiceService))
  }


}
