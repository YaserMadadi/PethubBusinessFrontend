
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { UserCredential, UserCredentialServiceCollection } from '../../../app/userCredential';
import { Staff, StaffBuilder } from '../../../core/staff';
import { StaffEditUI } from '../../../core/staff/edit/staff.edit'
import { StaffDeleteUI } from '../../../core/staff/delete/staff.delete'
import { Gender, GenderService } from '../../../core/gender';



@Component({
  selector: 'app-userCredential-staff-detail',
  templateUrl: './userCredential-staff.detail.html',
  styleUrls: ['./userCredential-staff.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    StaffEditUI,        
    StaffDeleteUI,
  ]
}) 
export class UserCredential_Staff_DetailUI extends DetailUI<UserCredential, Staff> {

  constructor(private serviceCollection: UserCredentialServiceCollection = inject(UserCredentialServiceCollection)) {
    super(serviceCollection.CollectionOfStaff.bind(serviceCollection), inject(StaffBuilder));
    this.currentInstance = new Staff();
  }

  @Input()
  public set userCredential(value: UserCredential) {
    this.masterInstance = { ...value };
    //this.currentInstance.userCredential = { ...value };
    this.sourceInstance.userCredential = { ...value };
  }

  public genderLinker: ForeignkeyLinker<Gender> = new ForeignkeyLinker<Gender>(inject(GenderService), true);

}
