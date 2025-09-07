

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { DiscountType, DiscountTypeService } from '..';
import { DiscountTypeEditUI } from '../edit/discountType.edit'
import { DiscountTypeDeleteUI } from '../delete/discountType.delete'
import { Discount } from '../../discount';
import { DiscountEditUI } from '../../discount/edit/discount.edit';



@Component({
  selector: 'trade-discountType-index',
  templateUrl: './discountType.hub.html',
  styleUrls: ['./discountType.hub.scss'],
  providers: [DiscountTypeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    DiscountTypeEditUI,
    DiscountTypeDeleteUI,
    DiscountEditUI,
  ]
})
export class DiscountTypeHubUI extends HubUI<DiscountType> implements IHubUI<DiscountType> {

  constructor(public override service: DiscountTypeService = inject(DiscountTypeService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  تخفیفات', () => this.onAddDiscount()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('discountEditUI')
  public discountEditUI!: DiscountEditUI;

  onAddDiscount() {
    let discount = new Discount();
    discount.discountType = this.currentInstance;
    this.discountEditUI.Show(discount);
  }


}
