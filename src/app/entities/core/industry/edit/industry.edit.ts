

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Industry, IndustryService } from '..';
import { SubCategory } from '../../subCategory';



@Component({
  selector: 'core-industry-edit',
  templateUrl: './industry.edit.html',
  styleUrls: ['./industry.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class IndustryEditUI extends EditUI<Industry> {
    
  constructor(public override service: IndustryService = inject(IndustryService )) {
    super(service); 
    this.subCategoryLinker = new ForeignkeyLinker<SubCategory>(this.service.subCategoryService, true);
  }

  @Input() 
  set subCategoryLocked(value: boolean) {
    this.subCategoryLinker.locked = value;
  }

  public subCategoryLinker: ForeignkeyLinker<SubCategory>;

}
