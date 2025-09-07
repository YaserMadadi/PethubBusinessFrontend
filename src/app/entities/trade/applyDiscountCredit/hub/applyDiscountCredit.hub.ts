

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { ApplyDiscountCredit, ApplyDiscountCreditService } from '..';
import { ApplyDiscountCreditEditUI } from '../edit/applyDiscountCredit.edit'
import { ApplyDiscountCreditDeleteUI } from '../delete/applyDiscountCredit.delete'
import { DiscountCredit } from '../../discountCredit';
import { Invoice } from '../../invoice';



@Component({
  selector: 'trade-applyDiscountCredit-index',
  templateUrl: './applyDiscountCredit.hub.html',
  styleUrls: ['./applyDiscountCredit.hub.scss'],
  providers: [ApplyDiscountCreditService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    ApplyDiscountCreditEditUI,
    ApplyDiscountCreditDeleteUI,
    LookupComponent,
  ]
})
export class ApplyDiscountCreditHubUI extends HubUI<ApplyDiscountCredit> implements IHubUI<ApplyDiscountCredit> {

  constructor(public override service: ApplyDiscountCreditService = inject(ApplyDiscountCreditService)) {
    super(service);
    this.discountCreditLinker = new ForeignkeyLinker<DiscountCredit>(this.service.discountCreditService, true);
		this.invoiceLinker = new ForeignkeyLinker<Invoice>(this.service.invoiceService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  تخفیفات اختصاص یافته', () => this.navigateToUrl('/trade/discountCredit')),
			new DropdownMenuItem('مدیریت  فاکتور', () => this.navigateToUrl('/trade/invoice')),
		];
  }

  public discountCreditLinker: ForeignkeyLinker<DiscountCredit>;

	public invoiceLinker: ForeignkeyLinker<Invoice>;

  

}
