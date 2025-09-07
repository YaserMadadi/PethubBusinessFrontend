

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessView, BusinessViewService } from '..';


@Component({
  selector: 'core-businessView-delete',
  templateUrl: './businessView.delete.html',
  styleUrls: ['./businessView.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessViewDeleteUI extends DeleteUI<BusinessView> implements IDeleteUI<BusinessView> {

  constructor() {
    super(inject(BusinessViewService));
  }

}
