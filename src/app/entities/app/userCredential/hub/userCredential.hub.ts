

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { UserCredential, UserCredentialService } from '..';
import { UserCredentialEditUI } from '../edit/userCredential.edit'
import { UserCredentialDeleteUI } from '../delete/userCredential.delete'
import { CredentialConfirmation } from '../../credentialConfirmation';
import { CredentialConfirmationEditUI } from '../../credentialConfirmation/edit/credentialConfirmation.edit';
import { BusinessOwnerProfile } from '../../../core/businessOwnerProfile';
import { BusinessOwnerProfileEditUI } from '../../../core/businessOwnerProfile/edit/businessOwnerProfile.edit';
import { Staff } from '../../../core/staff';
import { StaffEditUI } from '../../../core/staff/edit/staff.edit';



@Component({
  selector: 'app-userCredential-index',
  templateUrl: './userCredential.hub.html',
  styleUrls: ['./userCredential.hub.scss'],
  providers: [UserCredentialService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    UserCredentialEditUI,
    UserCredentialDeleteUI,
    CredentialConfirmationEditUI,
		BusinessOwnerProfileEditUI,
		StaffEditUI,
  ]
})
export class UserCredentialHubUI extends HubUI<UserCredential> implements IHubUI<UserCredential> {

  constructor(public override service: UserCredentialService = inject(UserCredentialService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  Credential Confirmation', () => this.onAddCredentialConfirmation()),
			new DropdownMenuItem('افزودن  پروفایل صاحب بیزینس', () => this.onAddBusinessOwnerProfile()),
			new DropdownMenuItem('افزودن  پرسنل', () => this.onAddStaff()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('credentialConfirmationEditUI')
  public credentialConfirmationEditUI!: CredentialConfirmationEditUI;

  onAddCredentialConfirmation() {
    let credentialConfirmation = new CredentialConfirmation();
    credentialConfirmation.userCredential = this.currentInstance;
    this.credentialConfirmationEditUI.Show(credentialConfirmation);
  }


	
  @ViewChild('businessOwnerProfileEditUI')
  public businessOwnerProfileEditUI!: BusinessOwnerProfileEditUI;

  onAddBusinessOwnerProfile() {
    let businessOwnerProfile = new BusinessOwnerProfile();
    businessOwnerProfile.userCredential = this.currentInstance;
    this.businessOwnerProfileEditUI.Show(businessOwnerProfile);
  }


	
  @ViewChild('staffEditUI')
  public staffEditUI!: StaffEditUI;

  onAddStaff() {
    let staff = new Staff();
    staff.userCredential = this.currentInstance;
    this.staffEditUI.Show(staff);
  }


}
