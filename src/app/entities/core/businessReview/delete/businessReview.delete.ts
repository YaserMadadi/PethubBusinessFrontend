

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessReview, BusinessReviewService } from '..';


@Component({
  selector: 'core-businessReview-delete',
  templateUrl: './businessReview.delete.html',
  styleUrls: ['./businessReview.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessReviewDeleteUI extends DeleteUI<BusinessReview> implements IDeleteUI<BusinessReview> {

  constructor() {
    super(inject(BusinessReviewService));
  }

}
