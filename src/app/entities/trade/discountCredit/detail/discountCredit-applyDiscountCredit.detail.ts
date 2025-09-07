
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { DiscountCredit, DiscountCreditServiceCollection } from '../../discountCredit';
import { ApplyDiscountCredit, ApplyDiscountCreditBuilder } from '../../applyDiscountCredit';
import { ApplyDiscountCreditEditUI } from '../../applyDiscountCredit/edit/applyDiscountCredit.edit'
import { ApplyDiscountCreditDeleteUI } from '../../applyDiscountCredit/delete/applyDiscountCredit.delete'
import { Invoice, InvoiceService } from '../../invoice';



@Component({
  selector: 'trade-discountCredit-applyDiscountCredit-detail',
  templateUrl: './discountCredit-applyDiscountCredit.detail.html',
  styleUrls: ['./discountCredit-applyDiscountCredit.detail.scss'],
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
export class DiscountCredit_ApplyDiscountCredit_DetailUI extends DetailUI<DiscountCredit, ApplyDiscountCredit> {

  constructor(private serviceCollection: DiscountCreditServiceCollection = inject(DiscountCreditServiceCollection)) {
    super(serviceCollection.CollectionOfApplyDiscountCredit.bind(serviceCollection), inject(ApplyDiscountCreditBuilder));
    this.currentInstance = new ApplyDiscountCredit();
  }

  @Input()
  public set discountCredit(value: DiscountCredit) {
    this.masterInstance = { ...value };
    //this.currentInstance.discountCredit = { ...value };
    this.sourceInstance.discountCredit = { ...value };
  }

  public invoiceLinker: ForeignkeyLinker<Invoice> = new ForeignkeyLinker<Invoice>(inject(InvoiceService), true);

}
