

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { DiscountType, DiscountTypeService } from '..';


@Component({
  selector: 'trade-discountType-delete',
  templateUrl: './discountType.delete.html',
  styleUrls: ['./discountType.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class DiscountTypeDeleteUI extends DeleteUI<DiscountType> implements IDeleteUI<DiscountType> {

  constructor() {
    super(inject(DiscountTypeService));
  }

}
