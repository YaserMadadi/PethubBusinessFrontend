

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Discount, DiscountService } from '..';
import { DiscountType } from '../../discountType';



@Component({
  selector: 'trade-discount-edit',
  templateUrl: './discount.edit.html',
  styleUrls: ['./discount.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class DiscountEditUI extends EditUI<Discount> {
    
  constructor(public override service: DiscountService = inject(DiscountService )) {
    super(service); 
    this.discountTypeLinker = new ForeignkeyLinker<DiscountType>(this.service.discountTypeService, true);
  }

  @Input() 
  set discountTypeLocked(value: boolean) {
    this.discountTypeLinker.locked = value;
  }

  public discountTypeLinker: ForeignkeyLinker<DiscountType>;

}
