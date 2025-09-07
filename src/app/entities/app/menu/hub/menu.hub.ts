

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Menu, MenuService } from '..';
import { MenuEditUI } from '../edit/menu.edit'
import { MenuDeleteUI } from '../delete/menu.delete'
import { MenuSection } from '../../menuSection';
import { MenuItem } from '../../menuItem';
import { MenuItemEditUI } from '../../menuItem/edit/menuItem.edit';



@Component({
  selector: 'app-menu-index',
  templateUrl: './menu.hub.html',
  styleUrls: ['./menu.hub.scss'],
  providers: [MenuService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    MenuEditUI,
    MenuDeleteUI,
    LookupComponent,
		MenuItemEditUI,
  ]
})
export class MenuHubUI extends HubUI<Menu> implements IHubUI<Menu> {

  constructor(public override service: MenuService = inject(MenuService)) {
    super(service);
    this.menuSectionLinker = new ForeignkeyLinker<MenuSection>(this.service.menuSectionService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  منو آیتم', () => this.onAddMenuItem()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  گروه منو', () => this.navigateToUrl('/app/menuSection')),
		];
  }

  public menuSectionLinker: ForeignkeyLinker<MenuSection>;

  
  @ViewChild('menuItemEditUI')
  public menuItemEditUI!: MenuItemEditUI;

  onAddMenuItem() {
    let menuItem = new MenuItem();
    menuItem.menu = this.currentInstance;
    this.menuItemEditUI.Show(menuItem);
  }


}
