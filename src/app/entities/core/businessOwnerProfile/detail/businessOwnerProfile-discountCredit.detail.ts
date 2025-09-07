
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { BusinessOwnerProfile, BusinessOwnerProfileServiceCollection } from '../../../core/businessOwnerProfile';
import { DiscountCredit, DiscountCreditBuilder } from '../../../trade/discountCredit';
import { DiscountCreditEditUI } from '../../../trade/discountCredit/edit/discountCredit.edit'
import { DiscountCreditDeleteUI } from '../../../trade/discountCredit/delete/discountCredit.delete'
import { Discount, DiscountService } from '../../../trade/discount';



@Component({
  selector: 'core-businessOwnerProfile-discountCredit-detail',
  templateUrl: './businessOwnerProfile-discountCredit.detail.html',
  styleUrls: ['./businessOwnerProfile-discountCredit.detail.scss'],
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
export class BusinessOwnerProfile_DiscountCredit_DetailUI extends DetailUI<BusinessOwnerProfile, DiscountCredit> {

  constructor(private serviceCollection: BusinessOwnerProfileServiceCollection = inject(BusinessOwnerProfileServiceCollection)) {
    super(serviceCollection.CollectionOfDiscountCredit.bind(serviceCollection), inject(DiscountCreditBuilder));
    this.currentInstance = new DiscountCredit();
  }

  @Input()
  public set businessOwnerProfile(value: BusinessOwnerProfile) {
    this.masterInstance = { ...value };
    //this.currentInstance.businessOwnerProfile = { ...value };
    this.sourceInstance.businessOwnerProfile = { ...value };
  }

  public discountLinker: ForeignkeyLinker<Discount> = new ForeignkeyLinker<Discount>(inject(DiscountService), true);

}
