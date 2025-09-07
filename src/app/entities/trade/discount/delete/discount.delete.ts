

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Discount, DiscountService } from '..';


@Component({
  selector: 'trade-discount-delete',
  templateUrl: './discount.delete.html',
  styleUrls: ['./discount.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class DiscountDeleteUI extends DeleteUI<Discount> implements IDeleteUI<Discount> {

  constructor() {
    super(inject(DiscountService));
  }

}
