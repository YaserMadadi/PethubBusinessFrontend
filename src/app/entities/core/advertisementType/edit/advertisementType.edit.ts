

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { AdvertisementType, AdvertisementTypeService } from '..';



@Component({
  selector: 'core-advertisementType-edit',
  templateUrl: './advertisementType.edit.html',
  styleUrls: ['./advertisementType.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    
    EditButtons,
  ]
})
export class AdvertisementTypeEditUI extends EditUI<AdvertisementType> {
    
  constructor(public override service: AdvertisementTypeService = inject(AdvertisementTypeService )) {
    super(service); 
    
  }

  

  

}
