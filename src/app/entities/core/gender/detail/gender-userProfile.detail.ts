
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Gender, GenderServiceCollection } from '../../gender';
import { UserProfile, UserProfileBuilder } from '../../userProfile';
import { UserProfileEditUI } from '../../userProfile/edit/userProfile.edit'
import { UserProfileDeleteUI } from '../../userProfile/delete/userProfile.delete'



@Component({
  selector: 'core-gender-userProfile-detail',
  templateUrl: './gender-userProfile.detail.html',
  styleUrls: ['./gender-userProfile.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    UserProfileEditUI,        
    UserProfileDeleteUI,
  ]
}) 
export class Gender_UserProfile_DetailUI extends DetailUI<Gender, UserProfile> {

  constructor(private serviceCollection: GenderServiceCollection = inject(GenderServiceCollection)) {
    super(serviceCollection.CollectionOfUserProfile.bind(serviceCollection), inject(UserProfileBuilder));
    this.currentInstance = new UserProfile();
  }

  @Input()
  public set gender(value: Gender) {
    this.masterInstance = { ...value };
    //this.currentInstance.gender = { ...value };
    this.sourceInstance.gender = { ...value };
  }

  

}
