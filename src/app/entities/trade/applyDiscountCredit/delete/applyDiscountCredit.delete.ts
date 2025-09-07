

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { ApplyDiscountCredit, ApplyDiscountCreditService } from '..';


@Component({
  selector: 'trade-applyDiscountCredit-delete',
  templateUrl: './applyDiscountCredit.delete.html',
  styleUrls: ['./applyDiscountCredit.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class ApplyDiscountCreditDeleteUI extends DeleteUI<ApplyDiscountCredit> implements IDeleteUI<ApplyDiscountCredit> {

  constructor() {
    super(inject(ApplyDiscountCreditService));
  }

}
