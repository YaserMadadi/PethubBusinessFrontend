
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { SubCategory } from '../subCategory';

import { Business } from '../business';
import { Testimonial } from '../testimonial';



export class Industry extends BaseEntity implements IBaseEntity<Industry> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Industry.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'industry', 'صنعت');

  //endregion

  //#region Fields

	public subCategory?: SubCategory = new SubCategory();
	
	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfBusiness: Business[] = [];
	
	public listOfTestimonial: Testimonial[] = [];

  //#endregion

  public static Validate(industry: Industry) : boolean {
    let result = 
      Validator.Validate(industry.subCategory) &&
		Validator.Validate(industry.title) &&
		Validator.Validate(industry.descriptor);

    if(result === false)
      console.log('Industry is unvalid : ', industry);

    return result;
  }
}
