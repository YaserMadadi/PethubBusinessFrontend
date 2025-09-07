import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { CredentialConfirmation, CredentialConfirmationService } from '..';



@Component({
  selector: 'app-credentialConfirmation-master',
  templateUrl: './credentialConfirmation.master.html',
  styleUrls: ['./credentialConfirmation.master.scss'],
  providers: [
    CredentialConfirmationService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //CredentialConfirmationEditUI,        
    //CredentialConfirmationDeleteUI,
    // No Item...
  ]
})
export class CredentialConfirmationMasterUI extends MasterUI<CredentialConfirmation> implements IMasterUI<CredentialConfirmation> {

  constructor() {
    super(inject(CredentialConfirmationService))
  }


}
