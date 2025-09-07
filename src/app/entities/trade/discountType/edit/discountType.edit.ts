

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { DiscountType, DiscountTypeService } from '..';



@Component({
  selector: 'trade-discountType-edit',
  templateUrl: './discountType.edit.html',
  styleUrls: ['./discountType.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class DiscountTypeEditUI extends EditUI<DiscountType> {
    
  constructor(public override service: DiscountTypeService = inject(DiscountTypeService )) {
    super(service); 
    
  }

  

  

}
