import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessVerificationCode, BusinessVerificationCodeService } from '..';



@Component({
  selector: 'core-businessVerificationCode-master',
  templateUrl: './businessVerificationCode.master.html',
  styleUrls: ['./businessVerificationCode.master.scss'],
  providers: [
    BusinessVerificationCodeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessVerificationCodeEditUI,        
    //BusinessVerificationCodeDeleteUI,
    // No Item...
  ]
})
export class BusinessVerificationCodeMasterUI extends MasterUI<BusinessVerificationCode> implements IMasterUI<BusinessVerificationCode> {

  constructor() {
    super(inject(BusinessVerificationCodeService))
  }


}
