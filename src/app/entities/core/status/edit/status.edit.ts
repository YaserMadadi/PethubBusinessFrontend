

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Status, StatusService } from '..';



@Component({
  selector: 'core-status-edit',
  templateUrl: './status.edit.html',
  styleUrls: ['./status.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class StatusEditUI extends EditUI<Status> {
    
  constructor(public override service: StatusService = inject(StatusService )) {
    super(service); 
    
  }

  

  

}
