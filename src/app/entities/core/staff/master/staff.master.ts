import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Staff, StaffService } from '..';
import { Staff_StaffPermission_DetailUI } from '../detail/staff-staffPermission.detail';
import { Staff_StaffRole_DetailUI } from '../detail/staff-staffRole.detail';



@Component({
  selector: 'core-staff-master',
  templateUrl: './staff.master.html',
  styleUrls: ['./staff.master.scss'],
  providers: [
    StaffService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //StaffEditUI,        
    //StaffDeleteUI,
    Staff_StaffPermission_DetailUI,
				Staff_StaffRole_DetailUI
  ]
})
export class StaffMasterUI extends MasterUI<Staff> implements IMasterUI<Staff> {

  constructor() {
    super(inject(StaffService))
  }


}
