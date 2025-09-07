

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { ApplyDiscountCredit, ApplyDiscountCreditService } from '..';
import { DiscountCredit } from '../../discountCredit';
import { Invoice } from '../../invoice';



@Component({
  selector: 'trade-applyDiscountCredit-edit',
  templateUrl: './applyDiscountCredit.edit.html',
  styleUrls: ['./applyDiscountCredit.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class ApplyDiscountCreditEditUI extends EditUI<ApplyDiscountCredit> {
    
  constructor(public override service: ApplyDiscountCreditService = inject(ApplyDiscountCreditService )) {
    super(service); 
    this.discountCreditLinker = new ForeignkeyLinker<DiscountCredit>(this.service.discountCreditService, true);
		this.invoiceLinker = new ForeignkeyLinker<Invoice>(this.service.invoiceService, true);
  }

  @Input() 
  set discountCreditLocked(value: boolean) {
    this.discountCreditLinker.locked = value;
  }

	@Input() 
  set invoiceLocked(value: boolean) {
    this.invoiceLinker.locked = value;
  }

  public discountCreditLinker: ForeignkeyLinker<DiscountCredit>;

	public invoiceLinker: ForeignkeyLinker<Invoice>;

}
