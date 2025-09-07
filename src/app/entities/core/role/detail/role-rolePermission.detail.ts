
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Role, RoleServiceCollection } from '../../role';
import { RolePermission, RolePermissionBuilder } from '../../rolePermission';
import { RolePermissionEditUI } from '../../rolePermission/edit/rolePermission.edit'
import { RolePermissionDeleteUI } from '../../rolePermission/delete/rolePermission.delete'
import { Entity, EntityService } from '../../../infra/entity';



@Component({
  selector: 'core-role-rolePermission-detail',
  templateUrl: './role-rolePermission.detail.html',
  styleUrls: ['./role-rolePermission.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    RolePermissionEditUI,        
    RolePermissionDeleteUI,
  ]
}) 
export class Role_RolePermission_DetailUI extends DetailUI<Role, RolePermission> {

  constructor(private serviceCollection: RoleServiceCollection = inject(RoleServiceCollection)) {
    super(serviceCollection.CollectionOfRolePermission.bind(serviceCollection), inject(RolePermissionBuilder));
    this.currentInstance = new RolePermission();
  }

  @Input()
  public set role(value: Role) {
    this.masterInstance = { ...value };
    //this.currentInstance.role = { ...value };
    this.sourceInstance.role = { ...value };
  }

  public entityLinker: ForeignkeyLinker<Entity> = new ForeignkeyLinker<Entity>(inject(EntityService), true);

}
