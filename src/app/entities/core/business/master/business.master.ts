import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Business, BusinessService } from '..';
import { Business_Advertisement_DetailUI } from '../detail/business-advertisement.detail';
import { Business_BusinessActiveTime_DetailUI } from '../detail/business-businessActiveTime.detail';
import { Business_BusinessBranch_DetailUI } from '../detail/business-businessBranch.detail';
import { Business_BusinessContact_DetailUI } from '../detail/business-businessContact.detail';
import { Business_BusinessImage_DetailUI } from '../detail/business-businessImage.detail';
import { Business_BusinessKeyword_DetailUI } from '../detail/business-businessKeyword.detail';
import { Business_BusinessReview_DetailUI } from '../detail/business-businessReview.detail';
import { Business_BusinessView_DetailUI } from '../detail/business-businessView.detail';
import { Business_DailyViewReport_DetailUI } from '../detail/business-dailyViewReport.detail';
import { Business_Testimonial_DetailUI } from '../detail/business-testimonial.detail';



@Component({
  selector: 'core-business-master',
  templateUrl: './business.master.html',
  styleUrls: ['./business.master.scss'],
  providers: [
    BusinessService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessEditUI,        
    //BusinessDeleteUI,
    Business_Advertisement_DetailUI,
				Business_BusinessActiveTime_DetailUI,
				Business_BusinessBranch_DetailUI,
				Business_BusinessContact_DetailUI,
				Business_BusinessImage_DetailUI,
				Business_BusinessKeyword_DetailUI,
				Business_BusinessReview_DetailUI,
				Business_BusinessView_DetailUI,
				Business_DailyViewReport_DetailUI,
				Business_Testimonial_DetailUI
  ]
})
export class BusinessMasterUI extends MasterUI<Business> implements IMasterUI<Business> {

  constructor() {
    super(inject(BusinessService))
  }


}
