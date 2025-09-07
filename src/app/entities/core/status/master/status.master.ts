import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Status, StatusService } from '..';
import { Status_AdvertisementPlan_DetailUI } from '../detail/status-advertisementPlan.detail';



@Component({
  selector: 'core-status-master',
  templateUrl: './status.master.html',
  styleUrls: ['./status.master.scss'],
  providers: [
    StatusService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //StatusEditUI,        
    //StatusDeleteUI,
    Status_AdvertisementPlan_DetailUI
  ]
})
export class StatusMasterUI extends MasterUI<Status> implements IMasterUI<Status> {

  constructor() {
    super(inject(StatusService))
  }


}
