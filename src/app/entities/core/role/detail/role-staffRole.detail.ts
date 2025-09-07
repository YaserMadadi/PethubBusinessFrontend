
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Role, RoleServiceCollection } from '../../role';
import { StaffRole, StaffRoleBuilder } from '../../staffRole';
import { StaffRoleEditUI } from '../../staffRole/edit/staffRole.edit'
import { StaffRoleDeleteUI } from '../../staffRole/delete/staffRole.delete'
import { Staff, StaffService } from '../../staff';



@Component({
  selector: 'core-role-staffRole-detail',
  templateUrl: './role-staffRole.detail.html',
  styleUrls: ['./role-staffRole.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    StaffRoleEditUI,        
    StaffRoleDeleteUI,
  ]
}) 
export class Role_StaffRole_DetailUI extends DetailUI<Role, StaffRole> {

  constructor(private serviceCollection: RoleServiceCollection = inject(RoleServiceCollection)) {
    super(serviceCollection.CollectionOfStaffRole.bind(serviceCollection), inject(StaffRoleBuilder));
    this.currentInstance = new StaffRole();
  }

  @Input()
  public set role(value: Role) {
    this.masterInstance = { ...value };
    //this.currentInstance.role = { ...value };
    this.sourceInstance.role = { ...value };
  }

  public staffLinker: ForeignkeyLinker<Staff> = new ForeignkeyLinker<Staff>(inject(StaffService), true);

}
