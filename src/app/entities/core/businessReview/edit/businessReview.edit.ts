

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { BusinessReview, BusinessReviewService } from '..';
import { Business } from '../../business';
import { UserProfile } from '../../userProfile';



@Component({
  selector: 'core-businessReview-edit',
  templateUrl: './businessReview.edit.html',
  styleUrls: ['./businessReview.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessReviewEditUI extends EditUI<BusinessReview> {
    
  constructor(public override service: BusinessReviewService = inject(BusinessReviewService )) {
    super(service); 
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.userProfileLinker = new ForeignkeyLinker<UserProfile>(this.service.userProfileService, true);
  }

  @Input() 
  set businessLocked(value: boolean) {
    this.businessLinker.locked = value;
  }

	@Input() 
  set userProfileLocked(value: boolean) {
    this.userProfileLinker.locked = value;
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public userProfileLinker: ForeignkeyLinker<UserProfile>;

}
