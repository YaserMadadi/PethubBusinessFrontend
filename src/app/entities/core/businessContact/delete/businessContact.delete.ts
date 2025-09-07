

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessContact, BusinessContactService } from '..';


@Component({
  selector: 'core-businessContact-delete',
  templateUrl: './businessContact.delete.html',
  styleUrls: ['./businessContact.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessContactDeleteUI extends DeleteUI<BusinessContact> implements IDeleteUI<BusinessContact> {

  constructor() {
    super(inject(BusinessContactService));
  }

}
