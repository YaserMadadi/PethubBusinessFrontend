
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { UserType, UserTypeServiceCollection } from '../../userType';
import { MenuSection, MenuSectionBuilder } from '../../menuSection';
import { MenuSectionEditUI } from '../../menuSection/edit/menuSection.edit'
import { MenuSectionDeleteUI } from '../../menuSection/delete/menuSection.delete'



@Component({
  selector: 'app-userType-menuSection-detail',
  templateUrl: './userType-menuSection.detail.html',
  styleUrls: ['./userType-menuSection.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    MenuSectionEditUI,        
    MenuSectionDeleteUI,
  ]
}) 
export class UserType_MenuSection_DetailUI extends DetailUI<UserType, MenuSection> {

  constructor(private serviceCollection: UserTypeServiceCollection = inject(UserTypeServiceCollection)) {
    super(serviceCollection.CollectionOfMenuSection.bind(serviceCollection), inject(MenuSectionBuilder));
    this.currentInstance = new MenuSection();
  }

  @Input()
  public set userType(value: UserType) {
    this.masterInstance = { ...value };
    //this.currentInstance.userType = { ...value };
    this.sourceInstance.userType = { ...value };
  }

  

}
