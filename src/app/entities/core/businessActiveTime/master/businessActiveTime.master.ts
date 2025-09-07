import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessActiveTime, BusinessActiveTimeService } from '..';



@Component({
  selector: 'core-businessActiveTime-master',
  templateUrl: './businessActiveTime.master.html',
  styleUrls: ['./businessActiveTime.master.scss'],
  providers: [
    BusinessActiveTimeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessActiveTimeEditUI,        
    //BusinessActiveTimeDeleteUI,
    // No Item...
  ]
})
export class BusinessActiveTimeMasterUI extends MasterUI<BusinessActiveTime> implements IMasterUI<BusinessActiveTime> {

  constructor() {
    super(inject(BusinessActiveTimeService))
  }


}
