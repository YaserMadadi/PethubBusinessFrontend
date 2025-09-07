

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { RolePermission, RolePermissionService } from '..';
import { RolePermissionEditUI } from '../edit/rolePermission.edit'
import { RolePermissionDeleteUI } from '../delete/rolePermission.delete'
import { Entity } from '../../../infra/entity';
import { Role } from '../../role';



@Component({
  selector: 'core-rolePermission-index',
  templateUrl: './rolePermission.hub.html',
  styleUrls: ['./rolePermission.hub.scss'],
  providers: [RolePermissionService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    RolePermissionEditUI,
    RolePermissionDeleteUI,
    LookupComponent,
  ]
})
export class RolePermissionHubUI extends HubUI<RolePermission> implements IHubUI<RolePermission> {

  constructor(public override service: RolePermissionService = inject(RolePermissionService)) {
    super(service);
    this.entityLinker = new ForeignkeyLinker<Entity>(this.service.entityService, true);
		this.roleLinker = new ForeignkeyLinker<Role>(this.service.roleService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  Entity', () => this.navigateToUrl('/infra/entity')),
			new DropdownMenuItem('مدیریت  گروه کاربری', () => this.navigateToUrl('/core/role')),
		];
  }

  public entityLinker: ForeignkeyLinker<Entity>;

	public roleLinker: ForeignkeyLinker<Role>;

  

}
