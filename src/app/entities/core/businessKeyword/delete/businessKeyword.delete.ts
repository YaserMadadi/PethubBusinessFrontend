

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { BusinessKeyword, BusinessKeywordService } from '..';


@Component({
  selector: 'core-businessKeyword-delete',
  templateUrl: './businessKeyword.delete.html',
  styleUrls: ['./businessKeyword.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class BusinessKeywordDeleteUI extends DeleteUI<BusinessKeyword> implements IDeleteUI<BusinessKeyword> {

  constructor() {
    super(inject(BusinessKeywordService));
  }

}
