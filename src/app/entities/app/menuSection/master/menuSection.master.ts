import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { MenuSection, MenuSectionService } from '..';
import { MenuSection_Menu_DetailUI } from '../detail/menuSection-menu.detail';



@Component({
  selector: 'app-menuSection-master',
  templateUrl: './menuSection.master.html',
  styleUrls: ['./menuSection.master.scss'],
  providers: [
    MenuSectionService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //MenuSectionEditUI,        
    //MenuSectionDeleteUI,
    MenuSection_Menu_DetailUI
  ]
})
export class MenuSectionMasterUI extends MasterUI<MenuSection> implements IMasterUI<MenuSection> {

  constructor() {
    super(inject(MenuSectionService))
  }


}
