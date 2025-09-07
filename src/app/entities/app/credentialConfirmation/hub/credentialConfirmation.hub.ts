

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { CredentialConfirmation, CredentialConfirmationService } from '..';
import { CredentialConfirmationEditUI } from '../edit/credentialConfirmation.edit'
import { CredentialConfirmationDeleteUI } from '../delete/credentialConfirmation.delete'
import { UserCredential } from '../../userCredential';



@Component({
  selector: 'app-credentialConfirmation-index',
  templateUrl: './credentialConfirmation.hub.html',
  styleUrls: ['./credentialConfirmation.hub.scss'],
  providers: [CredentialConfirmationService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    CredentialConfirmationEditUI,
    CredentialConfirmationDeleteUI,
    LookupComponent,
  ]
})
export class CredentialConfirmationHubUI extends HubUI<CredentialConfirmation> implements IHubUI<CredentialConfirmation> {

  constructor(public override service: CredentialConfirmationService = inject(CredentialConfirmationService)) {
    super(service);
    this.userCredentialLinker = new ForeignkeyLinker<UserCredential>(this.service.userCredentialService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  اطلاعات امنیتی', () => this.navigateToUrl('/app/userCredential')),
		];
  }

  public userCredentialLinker: ForeignkeyLinker<UserCredential>;

  

}
