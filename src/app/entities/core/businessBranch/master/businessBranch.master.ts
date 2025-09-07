import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessBranch, BusinessBranchService } from '..';



@Component({
  selector: 'core-businessBranch-master',
  templateUrl: './businessBranch.master.html',
  styleUrls: ['./businessBranch.master.scss'],
  providers: [
    BusinessBranchService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessBranchEditUI,        
    //BusinessBranchDeleteUI,
    // No Item...
  ]
})
export class BusinessBranchMasterUI extends MasterUI<BusinessBranch> implements IMasterUI<BusinessBranch> {

  constructor() {
    super(inject(BusinessBranchService))
  }


}
