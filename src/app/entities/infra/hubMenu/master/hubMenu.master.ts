import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { HubMenu, HubMenuService } from '..';



@Component({
  selector: 'infra-hubMenu-master',
  templateUrl: './hubMenu.master.html',
  styleUrls: ['./hubMenu.master.scss'],
  providers: [
    HubMenuService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //HubMenuEditUI,        
    //HubMenuDeleteUI,
    // No Item...
  ]
})
export class HubMenuMasterUI extends MasterUI<HubMenu> implements IMasterUI<HubMenu> {

  constructor() {
    super(inject(HubMenuService))
  }


}
