
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { BusinessReview, BusinessReviewBuilder } from '../../businessReview';
import { BusinessReviewEditUI } from '../../businessReview/edit/businessReview.edit'
import { BusinessReviewDeleteUI } from '../../businessReview/delete/businessReview.delete'
import { UserProfile, UserProfileService } from '../../userProfile';



@Component({
  selector: 'core-business-businessReview-detail',
  templateUrl: './business-businessReview.detail.html',
  styleUrls: ['./business-businessReview.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessReviewEditUI,        
    BusinessReviewDeleteUI,
  ]
}) 
export class Business_BusinessReview_DetailUI extends DetailUI<Business, BusinessReview> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessReview.bind(serviceCollection), inject(BusinessReviewBuilder));
    this.currentInstance = new BusinessReview();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  public userProfileLinker: ForeignkeyLinker<UserProfile> = new ForeignkeyLinker<UserProfile>(inject(UserProfileService), true);

}
