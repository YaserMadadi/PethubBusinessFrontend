import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { UserCredential, UserCredentialService } from '..';
import { UserCredential_CredentialConfirmation_DetailUI } from '../detail/userCredential-credentialConfirmation.detail';
import { UserCredential_BusinessOwnerProfile_DetailUI } from '../detail/userCredential-businessOwnerProfile.detail';
import { UserCredential_Staff_DetailUI } from '../detail/userCredential-staff.detail';



@Component({
  selector: 'app-userCredential-master',
  templateUrl: './userCredential.master.html',
  styleUrls: ['./userCredential.master.scss'],
  providers: [
    UserCredentialService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //UserCredentialEditUI,        
    //UserCredentialDeleteUI,
    UserCredential_CredentialConfirmation_DetailUI,
				UserCredential_BusinessOwnerProfile_DetailUI,
				UserCredential_Staff_DetailUI
  ]
})
export class UserCredentialMasterUI extends MasterUI<UserCredential> implements IMasterUI<UserCredential> {

  constructor() {
    super(inject(UserCredentialService))
  }


}
