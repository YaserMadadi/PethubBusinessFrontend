
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Gender, GenderServiceCollection } from '../../gender';
import { Staff, StaffBuilder } from '../../staff';
import { StaffEditUI } from '../../staff/edit/staff.edit'
import { StaffDeleteUI } from '../../staff/delete/staff.delete'
import { UserCredential, UserCredentialService } from '../../../app/userCredential';



@Component({
  selector: 'core-gender-staff-detail',
  templateUrl: './gender-staff.detail.html',
  styleUrls: ['./gender-staff.detail.scss'],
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
export class Gender_Staff_DetailUI extends DetailUI<Gender, Staff> {

  constructor(private serviceCollection: GenderServiceCollection = inject(GenderServiceCollection)) {
    super(serviceCollection.CollectionOfStaff.bind(serviceCollection), inject(StaffBuilder));
    this.currentInstance = new Staff();
  }

  @Input()
  public set gender(value: Gender) {
    this.masterInstance = { ...value };
    //this.currentInstance.gender = { ...value };
    this.sourceInstance.gender = { ...value };
  }

  public userCredentialLinker: ForeignkeyLinker<UserCredential> = new ForeignkeyLinker<UserCredential>(inject(UserCredentialService), true);

}
