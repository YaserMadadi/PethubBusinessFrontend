

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { CredentialConfirmation, CredentialConfirmationService } from '..';


@Component({
  selector: 'app-credentialConfirmation-delete',
  templateUrl: './credentialConfirmation.delete.html',
  styleUrls: ['./credentialConfirmation.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class CredentialConfirmationDeleteUI extends DeleteUI<CredentialConfirmation> implements IDeleteUI<CredentialConfirmation> {

  constructor() {
    super(inject(CredentialConfirmationService));
  }

}
