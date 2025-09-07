import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { StaffRoleSuspensionResolve, StaffRoleSuspensionResolveService } from '..';



@Component({
  selector: 'core-staffRoleSuspensionResolve-master',
  templateUrl: './staffRoleSuspensionResolve.master.html',
  styleUrls: ['./staffRoleSuspensionResolve.master.scss'],
  providers: [
    StaffRoleSuspensionResolveService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //StaffRoleSuspensionResolveEditUI,        
    //StaffRoleSuspensionResolveDeleteUI,
    // No Item...
  ]
})
export class StaffRoleSuspensionResolveMasterUI extends MasterUI<StaffRoleSuspensionResolve> implements IMasterUI<StaffRoleSuspensionResolve> {

  constructor() {
    super(inject(StaffRoleSuspensionResolveService))
  }


}
