
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { SubCategory } from '../subCategory';



export class Category extends BaseEntity implements IBaseEntity<Category> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Category.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'category', 'گروه بیزینس');

  //endregion

  //#region Fields

	public title: string = '';
	
	public description: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfSubCategory: SubCategory[] = [];

  //#endregion

  public static Validate(category: Category) : boolean {
    let result = 
      Validator.Validate(category.title) &&
		Validator.Validate(category.descriptor);

    if(result === false)
      console.log('Category is unvalid : ', category);

    return result;
  }
}
