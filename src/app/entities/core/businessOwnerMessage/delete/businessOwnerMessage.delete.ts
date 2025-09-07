

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessOwnerMessage, BusinessOwnerMessageService } from '..';


@Component({
  selector: 'core-businessOwnerMessage-delete',
  templateUrl: './businessOwnerMessage.delete.html',
  styleUrls: ['./businessOwnerMessage.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessOwnerMessageDeleteUI extends DeleteUI<BusinessOwnerMessage> implements IDeleteUI<BusinessOwnerMessage> {

  constructor() {
    super(inject(BusinessOwnerMessageService));
  }

}
