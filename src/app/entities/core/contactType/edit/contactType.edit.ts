

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { ContactType, ContactTypeService } from '..';



@Component({
  selector: 'core-contactType-edit',
  templateUrl: './contactType.edit.html',
  styleUrls: ['./contactType.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class ContactTypeEditUI extends EditUI<ContactType> {
    
  constructor(public override service: ContactTypeService = inject(ContactTypeService )) {
    super(service); 
    
  }

  

  

}
