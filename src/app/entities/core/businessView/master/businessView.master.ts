import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessView, BusinessViewService } from '..';



@Component({
  selector: 'core-businessView-master',
  templateUrl: './businessView.master.html',
  styleUrls: ['./businessView.master.scss'],
  providers: [
    BusinessViewService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessViewEditUI,        
    //BusinessViewDeleteUI,
    // No Item...
  ]
})
export class BusinessViewMasterUI extends MasterUI<BusinessView> implements IMasterUI<BusinessView> {

  constructor() {
    super(inject(BusinessViewService))
  }


}
