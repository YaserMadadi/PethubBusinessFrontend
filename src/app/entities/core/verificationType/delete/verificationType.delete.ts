

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { VerificationType, VerificationTypeService } from '..';


@Component({
  selector: 'core-verificationType-delete',
  templateUrl: './verificationType.delete.html',
  styleUrls: ['./verificationType.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class VerificationTypeDeleteUI extends DeleteUI<VerificationType> implements IDeleteUI<VerificationType> {

  constructor() {
    super(inject(VerificationTypeService));
  }

}
