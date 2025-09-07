import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { VerificationType, VerificationTypeService } from '..';
import { VerificationType_BusinessVerificationCode_DetailUI } from '../detail/verificationType-businessVerificationCode.detail';



@Component({
  selector: 'core-verificationType-master',
  templateUrl: './verificationType.master.html',
  styleUrls: ['./verificationType.master.scss'],
  providers: [
    VerificationTypeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //VerificationTypeEditUI,        
    //VerificationTypeDeleteUI,
    VerificationType_BusinessVerificationCode_DetailUI
  ]
})
export class VerificationTypeMasterUI extends MasterUI<VerificationType> implements IMasterUI<VerificationType> {

  constructor() {
    super(inject(VerificationTypeService))
  }


}
