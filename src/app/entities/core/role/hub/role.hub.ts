

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Role, RoleService } from '..';
import { RoleEditUI } from '../edit/role.edit'
import { RoleDeleteUI } from '../delete/role.delete'
import { RolePermission } from '../../rolePermission';
import { RolePermissionEditUI } from '../../rolePermission/edit/rolePermission.edit';
import { StaffRole } from '../../staffRole';
import { StaffRoleEditUI } from '../../staffRole/edit/staffRole.edit';



@Component({
  selector: 'core-role-index',
  templateUrl: './role.hub.html',
  styleUrls: ['./role.hub.scss'],
  providers: [RoleService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    RoleEditUI,
    RoleDeleteUI,
    RolePermissionEditUI,
		StaffRoleEditUI,
  ]
})
export class RoleHubUI extends HubUI<Role> implements IHubUI<Role> {

  constructor(public override service: RoleService = inject(RoleService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  مجوز گروه کاربری', () => this.onAddRolePermission()),
			new DropdownMenuItem('افزودن  گروه های کاربری پرسنل', () => this.onAddStaffRole()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('rolePermissionEditUI')
  public rolePermissionEditUI!: RolePermissionEditUI;

  onAddRolePermission() {
    let rolePermission = new RolePermission();
    rolePermission.role = this.currentInstance;
    this.rolePermissionEditUI.Show(rolePermission);
  }


	
  @ViewChild('staffRoleEditUI')
  public staffRoleEditUI!: StaffRoleEditUI;

  onAddStaffRole() {
    let staffRole = new StaffRole();
    staffRole.role = this.currentInstance;
    this.staffRoleEditUI.Show(staffRole);
  }


}
