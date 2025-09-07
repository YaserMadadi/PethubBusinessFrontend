
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Gender, GenderServiceCollection } from '../../gender';
import { BusinessOwnerProfile, BusinessOwnerProfileBuilder } from '../../businessOwnerProfile';
import { BusinessOwnerProfileEditUI } from '../../businessOwnerProfile/edit/businessOwnerProfile.edit'
import { BusinessOwnerProfileDeleteUI } from '../../businessOwnerProfile/delete/businessOwnerProfile.delete'
import { UserCredential, UserCredentialService } from '../../../app/userCredential';



@Component({
  selector: 'core-gender-businessOwnerProfile-detail',
  templateUrl: './gender-businessOwnerProfile.detail.html',
  styleUrls: ['./gender-businessOwnerProfile.detail.scss'],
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
export class Gender_BusinessOwnerProfile_DetailUI extends DetailUI<Gender, BusinessOwnerProfile> {

  constructor(private serviceCollection: GenderServiceCollection = inject(GenderServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessOwnerProfile.bind(serviceCollection), inject(BusinessOwnerProfileBuilder));
    this.currentInstance = new BusinessOwnerProfile();
  }

  @Input()
  public set gender(value: Gender) {
    this.masterInstance = { ...value };
    //this.currentInstance.gender = { ...value };
    this.sourceInstance.gender = { ...value };
  }

  public userCredentialLinker: ForeignkeyLinker<UserCredential> = new ForeignkeyLinker<UserCredential>(inject(UserCredentialService), true);

}
