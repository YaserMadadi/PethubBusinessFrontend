

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { DiscountCredit, DiscountCreditService } from '..';
import { BusinessOwnerProfile } from '../../../core/businessOwnerProfile';
import { Discount } from '../../discount';



@Component({
  selector: 'trade-discountCredit-edit',
  templateUrl: './discountCredit.edit.html',
  styleUrls: ['./discountCredit.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class DiscountCreditEditUI extends EditUI<DiscountCredit> {
    
  constructor(public override service: DiscountCreditService = inject(DiscountCreditService )) {
    super(service); 
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.discountLinker = new ForeignkeyLinker<Discount>(this.service.discountService, true);
  }

  @Input() 
  set businessOwnerProfileLocked(value: boolean) {
    this.businessOwnerProfileLinker.locked = value;
  }

	@Input() 
  set discountLocked(value: boolean) {
    this.discountLinker.locked = value;
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public discountLinker: ForeignkeyLinker<Discount>;

}
