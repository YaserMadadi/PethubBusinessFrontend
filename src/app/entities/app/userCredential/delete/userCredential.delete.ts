

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { UserCredential, UserCredentialService } from '..';


@Component({
  selector: 'app-userCredential-delete',
  templateUrl: './userCredential.delete.html',
  styleUrls: ['./userCredential.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class UserCredentialDeleteUI extends DeleteUI<UserCredential> implements IDeleteUI<UserCredential> {

  constructor() {
    super(inject(UserCredentialService));
  }

}
