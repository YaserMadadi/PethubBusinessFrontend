

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessOwnerProfile, BusinessOwnerProfileService } from '..';


@Component({
  selector: 'core-businessOwnerProfile-delete',
  templateUrl: './businessOwnerProfile.delete.html',
  styleUrls: ['./businessOwnerProfile.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessOwnerProfileDeleteUI extends DeleteUI<BusinessOwnerProfile> implements IDeleteUI<BusinessOwnerProfile> {

  constructor() {
    super(inject(BusinessOwnerProfileService));
  }

}
