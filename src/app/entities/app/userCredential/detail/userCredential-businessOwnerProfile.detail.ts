
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { UserCredential, UserCredentialServiceCollection } from '../../../app/userCredential';
import { BusinessOwnerProfile, BusinessOwnerProfileBuilder } from '../../../core/businessOwnerProfile';
import { BusinessOwnerProfileEditUI } from '../../../core/businessOwnerProfile/edit/businessOwnerProfile.edit'
import { BusinessOwnerProfileDeleteUI } from '../../../core/businessOwnerProfile/delete/businessOwnerProfile.delete'
import { Gender, GenderService } from '../../../core/gender';



@Component({
  selector: 'app-userCredential-businessOwnerProfile-detail',
  templateUrl: './userCredential-businessOwnerProfile.detail.html',
  styleUrls: ['./userCredential-businessOwnerProfile.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessOwnerProfileEditUI,        
    BusinessOwnerProfileDeleteUI,
  ]
}) 
export class UserCredential_BusinessOwnerProfile_DetailUI extends DetailUI<UserCredential, BusinessOwnerProfile> {

  constructor(private serviceCollection: UserCredentialServiceCollection = inject(UserCredentialServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessOwnerProfile.bind(serviceCollection), inject(BusinessOwnerProfileBuilder));
    this.currentInstance = new BusinessOwnerProfile();
  }

  @Input()
  public set userCredential(value: UserCredential) {
    this.masterInstance = { ...value };
    //this.currentInstance.userCredential = { ...value };
    this.sourceInstance.userCredential = { ...value };
  }

  public genderLinker: ForeignkeyLinker<Gender> = new ForeignkeyLinker<Gender>(inject(GenderService), true);

}
