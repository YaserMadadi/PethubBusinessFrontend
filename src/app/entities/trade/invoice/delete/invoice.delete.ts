

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { Invoice, InvoiceService } from '..';


@Component({
  selector: 'trade-invoice-delete',
  templateUrl: './invoice.delete.html',
  styleUrls: ['./invoice.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class InvoiceDeleteUI extends DeleteUI<Invoice> implements IDeleteUI<Invoice> {

  constructor() {
    super(inject(InvoiceService));
  }

}
