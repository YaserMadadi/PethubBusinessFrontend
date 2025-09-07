

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { MenuSection, MenuSectionService } from '..';
import { MenuSectionEditUI } from '../edit/menuSection.edit'
import { MenuSectionDeleteUI } from '../delete/menuSection.delete'
import { UserType } from '../../userType';
import { Menu } from '../../menu';
import { MenuEditUI } from '../../menu/edit/menu.edit';



@Component({
  selector: 'app-menuSection-index',
  templateUrl: './menuSection.hub.html',
  styleUrls: ['./menuSection.hub.scss'],
  providers: [MenuSectionService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    MenuSectionEditUI,
    MenuSectionDeleteUI,
    LookupComponent,
		MenuEditUI,
  ]
})
export class MenuSectionHubUI extends HubUI<MenuSection> implements IHubUI<MenuSection> {

  constructor(public override service: MenuSectionService = inject(MenuSectionService)) {
    super(service);
    this.userTypeLinker = new ForeignkeyLinker<UserType>(this.service.userTypeService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  منو', () => this.onAddMenu()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  نوع دسترسی', () => this.navigateToUrl('/app/userType')),
		];
  }

  public userTypeLinker: ForeignkeyLinker<UserType>;

  
  @ViewChild('menuEditUI')
  public menuEditUI!: MenuEditUI;

  onAddMenu() {
    let menu = new Menu();
    menu.menuSection = this.currentInstance;
    this.menuEditUI.Show(menu);
  }


}
