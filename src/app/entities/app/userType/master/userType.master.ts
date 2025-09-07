import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { UserType, UserTypeService } from '..';
import { UserType_MenuSection_DetailUI } from '../detail/userType-menuSection.detail';



@Component({
  selector: 'app-userType-master',
  templateUrl: './userType.master.html',
  styleUrls: ['./userType.master.scss'],
  providers: [
    UserTypeService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //UserTypeEditUI,        
    //UserTypeDeleteUI,
    UserType_MenuSection_DetailUI
  ]
})
export class UserTypeMasterUI extends MasterUI<UserType> implements IMasterUI<UserType> {

  constructor() {
    super(inject(UserTypeService))
  }


}
