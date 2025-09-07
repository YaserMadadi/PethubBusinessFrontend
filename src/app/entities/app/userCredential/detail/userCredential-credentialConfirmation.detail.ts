
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { UserCredential, UserCredentialServiceCollection } from '../../userCredential';
import { CredentialConfirmation, CredentialConfirmationBuilder } from '../../credentialConfirmation';
import { CredentialConfirmationEditUI } from '../../credentialConfirmation/edit/credentialConfirmation.edit'
import { CredentialConfirmationDeleteUI } from '../../credentialConfirmation/delete/credentialConfirmation.delete'



@Component({
  selector: 'app-userCredential-credentialConfirmation-detail',
  templateUrl: './userCredential-credentialConfirmation.detail.html',
  styleUrls: ['./userCredential-credentialConfirmation.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    CredentialConfirmationEditUI,        
    CredentialConfirmationDeleteUI,
  ]
}) 
export class UserCredential_CredentialConfirmation_DetailUI extends DetailUI<UserCredential, CredentialConfirmation> {

  constructor(private serviceCollection: UserCredentialServiceCollection = inject(UserCredentialServiceCollection)) {
    super(serviceCollection.CollectionOfCredentialConfirmation.bind(serviceCollection), inject(CredentialConfirmationBuilder));
    this.currentInstance = new CredentialConfirmation();
  }

  @Input()
  public set userCredential(value: UserCredential) {
    this.masterInstance = { ...value };
    //this.currentInstance.userCredential = { ...value };
    this.sourceInstance.userCredential = { ...value };
  }

  

}
