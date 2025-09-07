import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessContact, BusinessContactService } from '..';



@Component({
  selector: 'core-businessContact-master',
  templateUrl: './businessContact.master.html',
  styleUrls: ['./businessContact.master.scss'],
  providers: [
    BusinessContactService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessContactEditUI,        
    //BusinessContactDeleteUI,
    // No Item...
  ]
})
export class BusinessContactMasterUI extends MasterUI<BusinessContact> implements IMasterUI<BusinessContact> {

  constructor() {
    super(inject(BusinessContactService))
  }


}
