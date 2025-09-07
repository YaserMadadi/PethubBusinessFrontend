
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { DiscountType, DiscountTypeServiceCollection } from '../../discountType';
import { Discount, DiscountBuilder } from '../../discount';
import { DiscountEditUI } from '../../discount/edit/discount.edit'
import { DiscountDeleteUI } from '../../discount/delete/discount.delete'



@Component({
  selector: 'trade-discountType-discount-detail',
  templateUrl: './discountType-discount.detail.html',
  styleUrls: ['./discountType-discount.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    DiscountEditUI,        
    DiscountDeleteUI,
  ]
}) 
export class DiscountType_Discount_DetailUI extends DetailUI<DiscountType, Discount> {

  constructor(private serviceCollection: DiscountTypeServiceCollection = inject(DiscountTypeServiceCollection)) {
    super(serviceCollection.CollectionOfDiscount.bind(serviceCollection), inject(DiscountBuilder));
    this.currentInstance = new Discount();
  }

  @Input()
  public set discountType(value: DiscountType) {
    this.masterInstance = { ...value };
    //this.currentInstance.discountType = { ...value };
    this.sourceInstance.discountType = { ...value };
  }

  

}
