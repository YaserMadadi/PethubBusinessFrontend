
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { MenuSection, MenuSectionServiceCollection } from '../../menuSection';
import { Menu, MenuBuilder } from '../../menu';
import { MenuEditUI } from '../../menu/edit/menu.edit'
import { MenuDeleteUI } from '../../menu/delete/menu.delete'



@Component({
  selector: 'app-menuSection-menu-detail',
  templateUrl: './menuSection-menu.detail.html',
  styleUrls: ['./menuSection-menu.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    MenuEditUI,        
    MenuDeleteUI,
  ]
}) 
export class MenuSection_Menu_DetailUI extends DetailUI<MenuSection, Menu> {

  constructor(private serviceCollection: MenuSectionServiceCollection = inject(MenuSectionServiceCollection)) {
    super(serviceCollection.CollectionOfMenu.bind(serviceCollection), inject(MenuBuilder));
    this.currentInstance = new Menu();
  }

  @Input()
  public set menuSection(value: MenuSection) {
    this.masterInstance = { ...value };
    //this.currentInstance.menuSection = { ...value };
    this.sourceInstance.menuSection = { ...value };
  }

  

}
