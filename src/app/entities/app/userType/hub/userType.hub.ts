

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { UserType, UserTypeService } from '..';
import { UserTypeEditUI } from '../edit/userType.edit'
import { UserTypeDeleteUI } from '../delete/userType.delete'
import { MenuSection } from '../../menuSection';
import { MenuSectionEditUI } from '../../menuSection/edit/menuSection.edit';



@Component({
  selector: 'app-userType-index',
  templateUrl: './userType.hub.html',
  styleUrls: ['./userType.hub.scss'],
  providers: [UserTypeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    UserTypeEditUI,
    UserTypeDeleteUI,
    MenuSectionEditUI,
  ]
})
export class UserTypeHubUI extends HubUI<UserType> implements IHubUI<UserType> {

  constructor(public override service: UserTypeService = inject(UserTypeService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  گروه منو', () => this.onAddMenuSection()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('menuSectionEditUI')
  public menuSectionEditUI!: MenuSectionEditUI;

  onAddMenuSection() {
    let menuSection = new MenuSection();
    menuSection.userType = this.currentInstance;
    this.menuSectionEditUI.Show(menuSection);
  }


}
