

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { BusinessImage, BusinessImageService } from '..';
import { Business } from '../../business';



@Component({
  selector: 'core-businessImage-edit',
  templateUrl: './businessImage.edit.html',
  styleUrls: ['./businessImage.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessImageEditUI extends EditUI<BusinessImage> {
    
  constructor(public override service: BusinessImageService = inject(BusinessImageService )) {
    super(service); 
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
  }

  @Input() 
  set businessLocked(value: boolean) {
    this.businessLinker.locked = value;
  }

  public businessLinker: ForeignkeyLinker<Business>;

}
