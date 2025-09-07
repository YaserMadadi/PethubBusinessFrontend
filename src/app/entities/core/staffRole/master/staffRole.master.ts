import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { StaffRole, StaffRoleService } from '..';
import { StaffRole_StaffRoleSuspension_DetailUI } from '../detail/staffRole-staffRoleSuspension.detail';



@Component({
  selector: 'core-staffRole-master',
  templateUrl: './staffRole.master.html',
  styleUrls: ['./staffRole.master.scss'],
  providers: [
    StaffRoleService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //StaffRoleEditUI,        
    //StaffRoleDeleteUI,
    StaffRole_StaffRoleSuspension_DetailUI
  ]
})
export class StaffRoleMasterUI extends MasterUI<StaffRole> implements IMasterUI<StaffRole> {

  constructor() {
    super(inject(StaffRoleService))
  }


}
