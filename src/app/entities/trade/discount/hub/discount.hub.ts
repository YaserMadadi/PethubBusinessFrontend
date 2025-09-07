

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Discount, DiscountService } from '..';
import { DiscountEditUI } from '../edit/discount.edit'
import { DiscountDeleteUI } from '../delete/discount.delete'
import { DiscountType } from '../../discountType';
import { DiscountCredit } from '../../discountCredit';
import { DiscountCreditEditUI } from '../../discountCredit/edit/discountCredit.edit';



@Component({
  selector: 'trade-discount-index',
  templateUrl: './discount.hub.html',
  styleUrls: ['./discount.hub.scss'],
  providers: [DiscountService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    DiscountEditUI,
    DiscountDeleteUI,
    LookupComponent,
		DiscountCreditEditUI,
  ]
})
export class DiscountHubUI extends HubUI<Discount> implements IHubUI<Discount> {

  constructor(public override service: DiscountService = inject(DiscountService)) {
    super(service);
    this.discountTypeLinker = new ForeignkeyLinker<DiscountType>(this.service.discountTypeService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  تخفیفات اختصاص یافته', () => this.onAddDiscountCredit()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  نوع تخفیف', () => this.navigateToUrl('/trade/discountType')),
		];
  }

  public discountTypeLinker: ForeignkeyLinker<DiscountType>;

  
  @ViewChild('discountCreditEditUI')
  public discountCreditEditUI!: DiscountCreditEditUI;

  onAddDiscountCredit() {
    let discountCredit = new DiscountCredit();
    discountCredit.discount = this.currentInstance;
    this.discountCreditEditUI.Show(discountCredit);
  }


}
