

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { DiscountCredit, DiscountCreditService } from '..';


@Component({
  selector: 'trade-discountCredit-delete',
  templateUrl: './discountCredit.delete.html',
  styleUrls: ['./discountCredit.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class DiscountCreditDeleteUI extends DeleteUI<DiscountCredit> implements IDeleteUI<DiscountCredit> {

  constructor() {
    super(inject(DiscountCreditService));
  }

}
