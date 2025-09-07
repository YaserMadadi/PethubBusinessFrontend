
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Category } from '../category';

import { Industry } from '../industry';



export class SubCategory extends BaseEntity implements IBaseEntity<SubCategory> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, SubCategory.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'subCategory', 'زیرگروه بیزینس');

  //endregion

  //#region Fields

	public category?: Category = new Category();
	
	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfIndustry: Industry[] = [];

  //#endregion

  public static Validate(subCategory: SubCategory) : boolean {
    let result = 
      Validator.Validate(subCategory.category) &&
		Validator.Validate(subCategory.title) &&
		Validator.Validate(subCategory.descriptor);

    if(result === false)
      console.log('SubCategory is unvalid : ', subCategory);

    return result;
  }
}
