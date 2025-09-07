

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { HubMenu, HubMenuService } from '..';



@Component({
  selector: 'infra-hubMenu-edit',
  templateUrl: './hubMenu.edit.html',
  styleUrls: ['./hubMenu.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class HubMenuEditUI extends EditUI<HubMenu> {
    
  constructor(public override service: HubMenuService = inject(HubMenuService )) {
    super(service); 
    
  }

  

  

}
