

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessVerificationCode, BusinessVerificationCodeService } from '..';


@Component({
  selector: 'core-businessVerificationCode-delete',
  templateUrl: './businessVerificationCode.delete.html',
  styleUrls: ['./businessVerificationCode.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessVerificationCodeDeleteUI extends DeleteUI<BusinessVerificationCode> implements IDeleteUI<BusinessVerificationCode> {

  constructor() {
    super(inject(BusinessVerificationCodeService));
  }

}
