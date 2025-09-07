import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Gender, GenderService } from '..';
import { Gender_BusinessOwnerProfile_DetailUI } from '../detail/gender-businessOwnerProfile.detail';
import { Gender_Staff_DetailUI } from '../detail/gender-staff.detail';
import { Gender_UserProfile_DetailUI } from '../detail/gender-userProfile.detail';



@Component({
  selector: 'core-gender-master',
  templateUrl: './gender.master.html',
  styleUrls: ['./gender.master.scss'],
  providers: [
    GenderService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //GenderEditUI,        
    //GenderDeleteUI,
    Gender_BusinessOwnerProfile_DetailUI,
				Gender_Staff_DetailUI,
				Gender_UserProfile_DetailUI
  ]
})
export class GenderMasterUI extends MasterUI<Gender> implements IMasterUI<Gender> {

  constructor() {
    super(inject(GenderService))
  }


}
