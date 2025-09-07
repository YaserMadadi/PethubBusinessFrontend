

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { UserProfile, UserProfileService } from '..';


@Component({
  selector: 'core-userProfile-delete',
  templateUrl: './userProfile.delete.html',
  styleUrls: ['./userProfile.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class UserProfileDeleteUI extends DeleteUI<UserProfile> implements IDeleteUI<UserProfile> {

  constructor() {
    super(inject(UserProfileService));
  }

}
