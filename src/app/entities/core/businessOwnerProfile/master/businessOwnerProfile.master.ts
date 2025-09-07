import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessOwnerProfile, BusinessOwnerProfileService } from '..';
import { BusinessOwnerProfile_Business_DetailUI } from '../detail/businessOwnerProfile-business.detail';
import { BusinessOwnerProfile_BusinessOwnerMessage_DetailUI } from '../detail/businessOwnerProfile-businessOwnerMessage.detail';
import { BusinessOwnerProfile_BusinessVerificationCode_DetailUI } from '../detail/businessOwnerProfile-businessVerificationCode.detail';
import { BusinessOwnerProfile_DiscountCredit_DetailUI } from '../detail/businessOwnerProfile-discountCredit.detail';



@Component({
  selector: 'core-businessOwnerProfile-master',
  templateUrl: './businessOwnerProfile.master.html',
  styleUrls: ['./businessOwnerProfile.master.scss'],
  providers: [
    BusinessOwnerProfileService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessOwnerProfileEditUI,        
    //BusinessOwnerProfileDeleteUI,
    BusinessOwnerProfile_Business_DetailUI,
				BusinessOwnerProfile_BusinessOwnerMessage_DetailUI,
				BusinessOwnerProfile_BusinessVerificationCode_DetailUI,
				BusinessOwnerProfile_DiscountCredit_DetailUI
  ]
})
export class BusinessOwnerProfileMasterUI extends MasterUI<BusinessOwnerProfile> implements IMasterUI<BusinessOwnerProfile> {

  constructor() {
    super(inject(BusinessOwnerProfileService))
  }


}
