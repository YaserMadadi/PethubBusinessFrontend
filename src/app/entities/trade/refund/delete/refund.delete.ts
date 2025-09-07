

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Refund, RefundService } from '..';


@Component({
  selector: 'trade-refund-delete',
  templateUrl: './refund.delete.html',
  styleUrls: ['./refund.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class RefundDeleteUI extends DeleteUI<Refund> implements IDeleteUI<Refund> {

  constructor() {
    super(inject(RefundService));
  }

}
