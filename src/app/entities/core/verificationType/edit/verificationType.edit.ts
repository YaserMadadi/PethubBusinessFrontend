

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { VerificationType, VerificationTypeService } from '..';



@Component({
  selector: 'core-verificationType-edit',
  templateUrl: './verificationType.edit.html',
  styleUrls: ['./verificationType.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class VerificationTypeEditUI extends EditUI<VerificationType> {
    
  constructor(public override service: VerificationTypeService = inject(VerificationTypeService )) {
    super(service); 
    
  }

  

  

}
