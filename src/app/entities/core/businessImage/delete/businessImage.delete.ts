

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessImage, BusinessImageService } from '..';


@Component({
  selector: 'core-businessImage-delete',
  templateUrl: './businessImage.delete.html',
  styleUrls: ['./businessImage.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessImageDeleteUI extends DeleteUI<BusinessImage> implements IDeleteUI<BusinessImage> {

  constructor() {
    super(inject(BusinessImageService));
  }

}
