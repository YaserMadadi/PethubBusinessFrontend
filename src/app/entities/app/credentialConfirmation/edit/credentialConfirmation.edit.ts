

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { CredentialConfirmation, CredentialConfirmationService } from '..';
import { UserCredential } from '../../userCredential';



@Component({
  selector: 'app-credentialConfirmation-edit',
  templateUrl: './credentialConfirmation.edit.html',
  styleUrls: ['./credentialConfirmation.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class CredentialConfirmationEditUI extends EditUI<CredentialConfirmation> {
    
  constructor(public override service: CredentialConfirmationService = inject(CredentialConfirmationService )) {
    super(service); 
    this.userCredentialLinker = new ForeignkeyLinker<UserCredential>(this.service.userCredentialService, true);
  }

  @Input() 
  set userCredentialLocked(value: boolean) {
    this.userCredentialLinker.locked = value;
  }

  public userCredentialLinker: ForeignkeyLinker<UserCredential>;

}
