import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Role, RoleService } from '..';
import { Role_RolePermission_DetailUI } from '../detail/role-rolePermission.detail';
import { Role_StaffRole_DetailUI } from '../detail/role-staffRole.detail';



@Component({
  selector: 'core-role-master',
  templateUrl: './role.master.html',
  styleUrls: ['./role.master.scss'],
  providers: [
    RoleService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //RoleEditUI,        
    //RoleDeleteUI,
    Role_RolePermission_DetailUI,
				Role_StaffRole_DetailUI
  ]
})
export class RoleMasterUI extends MasterUI<Role> implements IMasterUI<Role> {

  constructor() {
    super(inject(RoleService))
  }


}
