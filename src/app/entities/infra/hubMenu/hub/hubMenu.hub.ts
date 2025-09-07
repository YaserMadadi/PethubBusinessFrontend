

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { HubMenu, HubMenuService } from '..';
import { HubMenuEditUI } from '../edit/hubMenu.edit'
import { HubMenuDeleteUI } from '../delete/hubMenu.delete'



@Component({
  selector: 'infra-hubMenu-index',
  templateUrl: './hubMenu.hub.html',
  styleUrls: ['./hubMenu.hub.scss'],
  providers: [HubMenuService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    HubMenuEditUI,
    HubMenuDeleteUI,
    
  ]
})
export class HubMenuHubUI extends HubUI<HubMenu> implements IHubUI<HubMenu> {

  constructor(public override service: HubMenuService = inject(HubMenuService)) {
    super(service);
    

    this.quickAddItems = [];

    this.linkedEntityItems = [
		];
  }

  

  

}
