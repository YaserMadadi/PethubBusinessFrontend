import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessOwnerMessage, BusinessOwnerMessageService } from '..';



@Component({
  selector: 'core-businessOwnerMessage-master',
  templateUrl: './businessOwnerMessage.master.html',
  styleUrls: ['./businessOwnerMessage.master.scss'],
  providers: [
    BusinessOwnerMessageService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessOwnerMessageEditUI,        
    //BusinessOwnerMessageDeleteUI,
    // No Item...
  ]
})
export class BusinessOwnerMessageMasterUI extends MasterUI<BusinessOwnerMessage> implements IMasterUI<BusinessOwnerMessage> {

  constructor() {
    super(inject(BusinessOwnerMessageService))
  }


}
