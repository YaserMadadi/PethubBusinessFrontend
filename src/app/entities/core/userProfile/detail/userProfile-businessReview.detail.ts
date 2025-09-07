
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { UserProfile, UserProfileServiceCollection } from '../../userProfile';
import { BusinessReview, BusinessReviewBuilder } from '../../businessReview';
import { BusinessReviewEditUI } from '../../businessReview/edit/businessReview.edit'
import { BusinessReviewDeleteUI } from '../../businessReview/delete/businessReview.delete'
import { Business, BusinessService } from '../../business';



@Component({
  selector: 'core-userProfile-businessReview-detail',
  templateUrl: './userProfile-businessReview.detail.html',
  styleUrls: ['./userProfile-businessReview.detail.scss'],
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
export class UserProfile_BusinessReview_DetailUI extends DetailUI<UserProfile, BusinessReview> {

  constructor(private serviceCollection: UserProfileServiceCollection = inject(UserProfileServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessReview.bind(serviceCollection), inject(BusinessReviewBuilder));
    this.currentInstance = new BusinessReview();
  }

  @Input()
  public set userProfile(value: UserProfile) {
    this.masterInstance = { ...value };
    //this.currentInstance.userProfile = { ...value };
    this.sourceInstance.userProfile = { ...value };
  }

  public businessLinker: ForeignkeyLinker<Business> = new ForeignkeyLinker<Business>(inject(BusinessService), true);

}
