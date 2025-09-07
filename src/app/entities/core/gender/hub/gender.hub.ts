

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Gender, GenderService } from '..';
import { GenderEditUI } from '../edit/gender.edit'
import { GenderDeleteUI } from '../delete/gender.delete'
import { BusinessOwnerProfile } from '../../businessOwnerProfile';
import { BusinessOwnerProfileEditUI } from '../../businessOwnerProfile/edit/businessOwnerProfile.edit';
import { Staff } from '../../staff';
import { StaffEditUI } from '../../staff/edit/staff.edit';
import { UserProfile } from '../../userProfile';
import { UserProfileEditUI } from '../../userProfile/edit/userProfile.edit';



@Component({
  selector: 'core-gender-index',
  templateUrl: './gender.hub.html',
  styleUrls: ['./gender.hub.scss'],
  providers: [GenderService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    GenderEditUI,
    GenderDeleteUI,
    BusinessOwnerProfileEditUI,
		StaffEditUI,
		UserProfileEditUI,
  ]
})
export class GenderHubUI extends HubUI<Gender> implements IHubUI<Gender> {

  constructor(public override service: GenderService = inject(GenderService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  پروفایل صاحب بیزینس', () => this.onAddBusinessOwnerProfile()),
			new DropdownMenuItem('افزودن  پرسنل', () => this.onAddStaff()),
			new DropdownMenuItem('افزودن  پروفایل کاربر', () => this.onAddUserProfile()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('businessOwnerProfileEditUI')
  public businessOwnerProfileEditUI!: BusinessOwnerProfileEditUI;

  onAddBusinessOwnerProfile() {
    let businessOwnerProfile = new BusinessOwnerProfile();
    businessOwnerProfile.gender = this.currentInstance;
    this.businessOwnerProfileEditUI.Show(businessOwnerProfile);
  }


	
  @ViewChild('staffEditUI')
  public staffEditUI!: StaffEditUI;

  onAddStaff() {
    let staff = new Staff();
    staff.gender = this.currentInstance;
    this.staffEditUI.Show(staff);
  }


	
  @ViewChild('userProfileEditUI')
  public userProfileEditUI!: UserProfileEditUI;

  onAddUserProfile() {
    let userProfile = new UserProfile();
    userProfile.gender = this.currentInstance;
    this.userProfileEditUI.Show(userProfile);
  }


}
