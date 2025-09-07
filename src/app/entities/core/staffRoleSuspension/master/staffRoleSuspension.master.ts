import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { StaffRoleSuspension, StaffRoleSuspensionService } from '..';
import { StaffRoleSuspension_StaffRoleSuspensionResolve_DetailUI } from '../detail/staffRoleSuspension-staffRoleSuspensionResolve.detail';



@Component({
  selector: 'core-staffRoleSuspension-master',
  templateUrl: './staffRoleSuspension.master.html',
  styleUrls: ['./staffRoleSuspension.master.scss'],
  providers: [
    StaffRoleSuspensionService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //StaffRoleSuspensionEditUI,        
    //StaffRoleSuspensionDeleteUI,
    StaffRoleSuspension_StaffRoleSuspensionResolve_DetailUI
  ]
})
export class StaffRoleSuspensionMasterUI extends MasterUI<StaffRoleSuspension> implements IMasterUI<StaffRoleSuspension> {

  constructor() {
    super(inject(StaffRoleSuspensionService))
  }


}
