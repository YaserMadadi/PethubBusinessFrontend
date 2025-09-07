import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { MenuItem, MenuItemService } from '..';



@Component({
  selector: 'app-menuItem-master',
  templateUrl: './menuItem.master.html',
  styleUrls: ['./menuItem.master.scss'],
  providers: [
    MenuItemService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //MenuItemEditUI,        
    //MenuItemDeleteUI,
    // No Item...
  ]
})
export class MenuItemMasterUI extends MasterUI<MenuItem> implements IMasterUI<MenuItem> {

  constructor() {
    super(inject(MenuItemService))
  }


}
