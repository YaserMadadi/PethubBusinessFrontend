

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Staff, StaffService } from '..';
import { StaffEditUI } from '../edit/staff.edit'
import { StaffDeleteUI } from '../delete/staff.delete'
import { Gender } from '../../gender';
import { UserCredential } from '../../../app/userCredential';
import { StaffPermission } from '../../staffPermission';
import { StaffPermissionEditUI } from '../../staffPermission/edit/staffPermission.edit';
import { StaffRole } from '../../staffRole';
import { StaffRoleEditUI } from '../../staffRole/edit/staffRole.edit';



@Component({
  selector: 'core-staff-index',
  templateUrl: './staff.hub.html',
  styleUrls: ['./staff.hub.scss'],
  providers: [StaffService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    StaffEditUI,
    StaffDeleteUI,
    LookupComponent,
		StaffPermissionEditUI,
		StaffRoleEditUI,
  ]
})
export class StaffHubUI extends HubUI<Staff> implements IHubUI<Staff> {

  constructor(public override service: StaffService = inject(StaffService)) {
    super(service);
    this.genderLinker = new ForeignkeyLinker<Gender>(this.service.genderService, true);
		this.userCredentialLinker = new ForeignkeyLinker<UserCredential>(this.service.userCredentialService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  مجوز پرسنل', () => this.onAddStaffPermission()),
			new DropdownMenuItem('افزودن  گروه های کاربری پرسنل', () => this.onAddStaffRole()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  جنسیت', () => this.navigateToUrl('/core/gender')),
			new DropdownMenuItem('مدیریت  اطلاعات امنیتی', () => this.navigateToUrl('/app/userCredential')),
		];
  }

  public genderLinker: ForeignkeyLinker<Gender>;

	public userCredentialLinker: ForeignkeyLinker<UserCredential>;

  
  @ViewChild('staffPermissionEditUI')
  public staffPermissionEditUI!: StaffPermissionEditUI;

  onAddStaffPermission() {
    let staffPermission = new StaffPermission();
    staffPermission.staff = this.currentInstance;
    this.staffPermissionEditUI.Show(staffPermission);
  }


	
  @ViewChild('staffRoleEditUI')
  public staffRoleEditUI!: StaffRoleEditUI;

  onAddStaffRole() {
    let staffRole = new StaffRole();
    staffRole.staff = this.currentInstance;
    this.staffRoleEditUI.Show(staffRole);
  }


}
