

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { DiscountCredit, DiscountCreditService } from '..';
import { DiscountCreditEditUI } from '../edit/discountCredit.edit'
import { DiscountCreditDeleteUI } from '../delete/discountCredit.delete'
import { BusinessOwnerProfile } from '../../../core/businessOwnerProfile';
import { Discount } from '../../discount';
import { ApplyDiscountCredit } from '../../applyDiscountCredit';
import { ApplyDiscountCreditEditUI } from '../../applyDiscountCredit/edit/applyDiscountCredit.edit';



@Component({
  selector: 'trade-discountCredit-index',
  templateUrl: './discountCredit.hub.html',
  styleUrls: ['./discountCredit.hub.scss'],
  providers: [DiscountCreditService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    DiscountCreditEditUI,
    DiscountCreditDeleteUI,
    LookupComponent,
		ApplyDiscountCreditEditUI,
  ]
})
export class DiscountCreditHubUI extends HubUI<DiscountCredit> implements IHubUI<DiscountCredit> {

  constructor(public override service: DiscountCreditService = inject(DiscountCreditService)) {
    super(service);
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.discountLinker = new ForeignkeyLinker<Discount>(this.service.discountService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  اعمال کد تخفیف', () => this.onAddApplyDiscountCredit()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  پروفایل صاحب بیزینس', () => this.navigateToUrl('/core/businessOwnerProfile')),
			new DropdownMenuItem('مدیریت  تخفیفات', () => this.navigateToUrl('/trade/discount')),
		];
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public discountLinker: ForeignkeyLinker<Discount>;

  
  @ViewChild('applyDiscountCreditEditUI')
  public applyDiscountCreditEditUI!: ApplyDiscountCreditEditUI;

  onAddApplyDiscountCredit() {
    let applyDiscountCredit = new ApplyDiscountCredit();
    applyDiscountCredit.discountCredit = this.currentInstance;
    this.applyDiscountCreditEditUI.Show(applyDiscountCredit);
  }


}
