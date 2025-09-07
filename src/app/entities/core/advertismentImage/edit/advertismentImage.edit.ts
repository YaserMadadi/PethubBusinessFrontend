

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { AdvertismentImage, AdvertismentImageService } from '..';
import { Advertisement } from '../../advertisement';



@Component({
  selector: 'core-advertismentImage-edit',
  templateUrl: './advertismentImage.edit.html',
  styleUrls: ['./advertismentImage.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class AdvertismentImageEditUI extends EditUI<AdvertismentImage> {
    
  constructor(public override service: AdvertismentImageService = inject(AdvertismentImageService )) {
    super(service); 
    this.advertisementLinker = new ForeignkeyLinker<Advertisement>(this.service.advertisementService, true);
  }

  @Input() 
  set advertisementLocked(value: boolean) {
    this.advertisementLinker.locked = value;
  }

  public advertisementLinker: ForeignkeyLinker<Advertisement>;

}
