import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessReview, BusinessReviewService } from '..';



@Component({
  selector: 'core-businessReview-master',
  templateUrl: './businessReview.master.html',
  styleUrls: ['./businessReview.master.scss'],
  providers: [
    BusinessReviewService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessReviewEditUI,        
    //BusinessReviewDeleteUI,
    // No Item...
  ]
})
export class BusinessReviewMasterUI extends MasterUI<BusinessReview> implements IMasterUI<BusinessReview> {

  constructor() {
    super(inject(BusinessReviewService))
  }


}
