

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessReview, BusinessReviewService } from '..';
import { BusinessReviewEditUI } from '../edit/businessReview.edit'
import { BusinessReviewDeleteUI } from '../delete/businessReview.delete'
import { Business } from '../../business';
import { UserProfile } from '../../userProfile';



@Component({
  selector: 'core-businessReview-index',
  templateUrl: './businessReview.hub.html',
  styleUrls: ['./businessReview.hub.scss'],
  providers: [BusinessReviewService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessReviewEditUI,
    BusinessReviewDeleteUI,
    LookupComponent,
  ]
})
export class BusinessReviewHubUI extends HubUI<BusinessReview> implements IHubUI<BusinessReview> {

  constructor(public override service: BusinessReviewService = inject(BusinessReviewService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.userProfileLinker = new ForeignkeyLinker<UserProfile>(this.service.userProfileService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
			new DropdownMenuItem('مدیریت  پروفایل کاربر', () => this.navigateToUrl('/core/userProfile')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public userProfileLinker: ForeignkeyLinker<UserProfile>;

  

}
