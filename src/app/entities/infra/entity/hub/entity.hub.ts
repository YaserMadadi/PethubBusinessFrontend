

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Entity, EntityService } from '..';
import { EntityEditUI } from '../edit/entity.edit'
import { EntityDeleteUI } from '../delete/entity.delete'
import { RolePermission } from '../../../core/rolePermission';
import { RolePermissionEditUI } from '../../../core/rolePermission/edit/rolePermission.edit';
import { StaffPermission } from '../../../core/staffPermission';
import { StaffPermissionEditUI } from '../../../core/staffPermission/edit/staffPermission.edit';



@Component({
  selector: 'infra-entity-index',
  templateUrl: './entity.hub.html',
  styleUrls: ['./entity.hub.scss'],
  providers: [EntityService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    EntityEditUI,
    EntityDeleteUI,
    RolePermissionEditUI,
		StaffPermissionEditUI,
  ]
})
export class EntityHubUI extends HubUI<Entity> implements IHubUI<Entity> {

  constructor(public override service: EntityService = inject(EntityService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  مجوز گروه کاربری', () => this.onAddRolePermission()),
			new DropdownMenuItem('افزودن  مجوز پرسنل', () => this.onAddStaffPermission()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('rolePermissionEditUI')
  public rolePermissionEditUI!: RolePermissionEditUI;

  onAddRolePermission() {
    let rolePermission = new RolePermission();
    rolePermission.entity = this.currentInstance;
    this.rolePermissionEditUI.Show(rolePermission);
  }


	
  @ViewChild('staffPermissionEditUI')
  public staffPermissionEditUI!: StaffPermissionEditUI;

  onAddStaffPermission() {
    let staffPermission = new StaffPermission();
    staffPermission.entity = this.currentInstance;
    this.staffPermissionEditUI.Show(staffPermission);
  }


}
