

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { StaffRole, StaffRoleService } from '..';
import { StaffRoleEditUI } from '../edit/staffRole.edit'
import { StaffRoleDeleteUI } from '../delete/staffRole.delete'
import { Role } from '../../role';
import { Staff } from '../../staff';
import { StaffRoleSuspension } from '../../staffRoleSuspension';
import { StaffRoleSuspensionEditUI } from '../../staffRoleSuspension/edit/staffRoleSuspension.edit';



@Component({
  selector: 'core-staffRole-index',
  templateUrl: './staffRole.hub.html',
  styleUrls: ['./staffRole.hub.scss'],
  providers: [StaffRoleService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    StaffRoleEditUI,
    StaffRoleDeleteUI,
    LookupComponent,
		StaffRoleSuspensionEditUI,
  ]
})
export class StaffRoleHubUI extends HubUI<StaffRole> implements IHubUI<StaffRole> {

  constructor(public override service: StaffRoleService = inject(StaffRoleService)) {
    super(service);
    this.roleLinker = new ForeignkeyLinker<Role>(this.service.roleService, true);
		this.staffLinker = new ForeignkeyLinker<Staff>(this.service.staffService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  تعلیق عضویت در گروه', () => this.onAddStaffRoleSuspension()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  گروه کاربری', () => this.navigateToUrl('/core/role')),
			new DropdownMenuItem('مدیریت  پرسنل', () => this.navigateToUrl('/core/staff')),
		];
  }

  public roleLinker: ForeignkeyLinker<Role>;

	public staffLinker: ForeignkeyLinker<Staff>;

  
  @ViewChild('staffRoleSuspensionEditUI')
  public staffRoleSuspensionEditUI!: StaffRoleSuspensionEditUI;

  onAddStaffRoleSuspension() {
    let staffRoleSuspension = new StaffRoleSuspension();
    staffRoleSuspension.staffRole = this.currentInstance;
    this.staffRoleSuspensionEditUI.Show(staffRoleSuspension);
  }


}
