
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Invoice, InvoiceServiceCollection } from '../../invoice';
import { ApplyDiscountCredit, ApplyDiscountCreditBuilder } from '../../applyDiscountCredit';
import { ApplyDiscountCreditEditUI } from '../../applyDiscountCredit/edit/applyDiscountCredit.edit'
import { ApplyDiscountCreditDeleteUI } from '../../applyDiscountCredit/delete/applyDiscountCredit.delete'
import { DiscountCredit, DiscountCreditService } from '../../discountCredit';



@Component({
  selector: 'trade-invoice-applyDiscountCredit-detail',
  templateUrl: './invoice-applyDiscountCredit.detail.html',
  styleUrls: ['./invoice-applyDiscountCredit.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    ApplyDiscountCreditEditUI,        
    ApplyDiscountCreditDeleteUI,
  ]
}) 
export class Invoice_ApplyDiscountCredit_DetailUI extends DetailUI<Invoice, ApplyDiscountCredit> {

  constructor(private serviceCollection: InvoiceServiceCollection = inject(InvoiceServiceCollection)) {
    super(serviceCollection.CollectionOfApplyDiscountCredit.bind(serviceCollection), inject(ApplyDiscountCreditBuilder));
    this.currentInstance = new ApplyDiscountCredit();
  }

  @Input()
  public set invoice(value: Invoice) {
    this.masterInstance = { ...value };
    //this.currentInstance.invoice = { ...value };
    this.sourceInstance.invoice = { ...value };
  }

  public discountCreditLinker: ForeignkeyLinker<DiscountCredit> = new ForeignkeyLinker<DiscountCredit>(inject(DiscountCreditService), true);

}
