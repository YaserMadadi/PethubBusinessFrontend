

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Promotion, PromotionService } from '..';


@Component({
  selector: 'core-promotion-delete',
  templateUrl: './promotion.delete.html',
  styleUrls: ['./promotion.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class PromotionDeleteUI extends DeleteUI<Promotion> implements IDeleteUI<Promotion> {

  constructor() {
    super(inject(PromotionService));
  }

}
