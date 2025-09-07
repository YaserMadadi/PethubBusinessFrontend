

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Placement, PlacementService } from '..';



@Component({
  selector: 'core-placement-edit',
  templateUrl: './placement.edit.html',
  styleUrls: ['./placement.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class PlacementEditUI extends EditUI<Placement> {
    
  constructor(public override service: PlacementService = inject(PlacementService )) {
    super(service); 
    
  }

  

  

}
