

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { SubCategory, SubCategoryService } from '..';
import { SubCategoryEditUI } from '../edit/subCategory.edit'
import { SubCategoryDeleteUI } from '../delete/subCategory.delete'
import { Category } from '../../category';
import { Industry } from '../../industry';
import { IndustryEditUI } from '../../industry/edit/industry.edit';



@Component({
  selector: 'core-subCategory-index',
  templateUrl: './subCategory.hub.html',
  styleUrls: ['./subCategory.hub.scss'],
  providers: [SubCategoryService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    SubCategoryEditUI,
    SubCategoryDeleteUI,
    LookupComponent,
		IndustryEditUI,
  ]
})
export class SubCategoryHubUI extends HubUI<SubCategory> implements IHubUI<SubCategory> {

  constructor(public override service: SubCategoryService = inject(SubCategoryService)) {
    super(service);
    this.categoryLinker = new ForeignkeyLinker<Category>(this.service.categoryService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  صنعت', () => this.onAddIndustry()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  گروه بیزینس', () => this.navigateToUrl('/core/category')),
		];
  }

  public categoryLinker: ForeignkeyLinker<Category>;

  
  @ViewChild('industryEditUI')
  public industryEditUI!: IndustryEditUI;

  onAddIndustry() {
    let industry = new Industry();
    industry.subCategory = this.currentInstance;
    this.industryEditUI.Show(industry);
  }


}
