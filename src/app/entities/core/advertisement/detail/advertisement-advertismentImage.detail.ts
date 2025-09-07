
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Advertisement, AdvertisementServiceCollection } from '../../advertisement';
import { AdvertismentImage, AdvertismentImageBuilder } from '../../advertismentImage';
import { AdvertismentImageEditUI } from '../../advertismentImage/edit/advertismentImage.edit'
import { AdvertismentImageDeleteUI } from '../../advertismentImage/delete/advertismentImage.delete'



@Component({
  selector: 'core-advertisement-advertismentImage-detail',
  templateUrl: './advertisement-advertismentImage.detail.html',
  styleUrls: ['./advertisement-advertismentImage.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    AdvertismentImageEditUI,        
    AdvertismentImageDeleteUI,
  ]
}) 
export class Advertisement_AdvertismentImage_DetailUI extends DetailUI<Advertisement, AdvertismentImage> {

  constructor(private serviceCollection: AdvertisementServiceCollection = inject(AdvertisementServiceCollection)) {
    super(serviceCollection.CollectionOfAdvertismentImage.bind(serviceCollection), inject(AdvertismentImageBuilder));
    this.currentInstance = new AdvertismentImage();
  }

  @Input()
  public set advertisement(value: Advertisement) {
    this.masterInstance = { ...value };
    //this.currentInstance.advertisement = { ...value };
    this.sourceInstance.advertisement = { ...value };
  }

  

}
