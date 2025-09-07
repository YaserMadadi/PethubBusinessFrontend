
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Discount, DiscountServiceCollection } from '../../discount';
import { DiscountCredit, DiscountCreditBuilder } from '../../discountCredit';
import { DiscountCreditEditUI } from '../../discountCredit/edit/discountCredit.edit'
import { DiscountCreditDeleteUI } from '../../discountCredit/delete/discountCredit.delete'
import { BusinessOwnerProfile, BusinessOwnerProfileService } from '../../../core/businessOwnerProfile';



@Component({
  selector: 'trade-discount-discountCredit-detail',
  templateUrl: './discount-discountCredit.detail.html',
  styleUrls: ['./discount-discountCredit.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    DiscountCreditEditUI,        
    DiscountCreditDeleteUI,
  ]
}) 
export class Discount_DiscountCredit_DetailUI extends DetailUI<Discount, DiscountCredit> {

  constructor(private serviceCollection: DiscountServiceCollection = inject(DiscountServiceCollection)) {
    super(serviceCollection.CollectionOfDiscountCredit.bind(serviceCollection), inject(DiscountCreditBuilder));
    this.currentInstance = new DiscountCredit();
  }

  @Input()
  public set discount(value: Discount) {
    this.masterInstance = { ...value };
    //this.currentInstance.discount = { ...value };
    this.sourceInstance.discount = { ...value };
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile> = new ForeignkeyLinker<BusinessOwnerProfile>(inject(BusinessOwnerProfileService), true);

}
