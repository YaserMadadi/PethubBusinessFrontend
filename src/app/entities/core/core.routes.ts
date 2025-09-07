

import { Routes } from '@angular/router';

import { AuthGuard } from '../../../core/security/auth.gaurd';


export const core_routes : Routes = [
  
    { 
        path: 'advertisement', 
        loadComponent: () => import('./advertisement/hub/advertisement.hub').then(m => m.AdvertisementHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Advertisement' }  
    },
    {
        path: 'advertisement/:id',
        loadComponent: () => import('./advertisement/master/advertisement.master').then(m => m.AdvertisementMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'advertisementplan', 
        loadComponent: () => import('./advertisementPlan/hub/advertisementPlan.hub').then(m => m.AdvertisementPlanHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'AdvertisementPlan' }  
    },
    {
        path: 'advertisementplan/:id',
        loadComponent: () => import('./advertisementPlan/master/advertisementPlan.master').then(m => m.AdvertisementPlanMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'advertisementtype', 
        loadComponent: () => import('./advertisementType/hub/advertisementType.hub').then(m => m.AdvertisementTypeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'AdvertisementType' }  
    },
    {
        path: 'advertisementtype/:id',
        loadComponent: () => import('./advertisementType/master/advertisementType.master').then(m => m.AdvertisementTypeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'advertismentimage', 
        loadComponent: () => import('./advertismentImage/hub/advertismentImage.hub').then(m => m.AdvertismentImageHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'AdvertismentImage' }  
    },
    {
        path: 'advertismentimage/:id',
        loadComponent: () => import('./advertismentImage/master/advertismentImage.master').then(m => m.AdvertismentImageMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'business', 
        loadComponent: () => import('./business/hub/business.hub').then(m => m.BusinessHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Business' }  
    },
    {
        path: 'business/:id',
        loadComponent: () => import('./business/master/business.master').then(m => m.BusinessMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessactivetime', 
        loadComponent: () => import('./businessActiveTime/hub/businessActiveTime.hub').then(m => m.BusinessActiveTimeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessActiveTime' }  
    },
    {
        path: 'businessactivetime/:id',
        loadComponent: () => import('./businessActiveTime/master/businessActiveTime.master').then(m => m.BusinessActiveTimeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessbranch', 
        loadComponent: () => import('./businessBranch/hub/businessBranch.hub').then(m => m.BusinessBranchHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessBranch' }  
    },
    {
        path: 'businessbranch/:id',
        loadComponent: () => import('./businessBranch/master/businessBranch.master').then(m => m.BusinessBranchMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businesscontact', 
        loadComponent: () => import('./businessContact/hub/businessContact.hub').then(m => m.BusinessContactHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessContact' }  
    },
    {
        path: 'businesscontact/:id',
        loadComponent: () => import('./businessContact/master/businessContact.master').then(m => m.BusinessContactMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessimage', 
        loadComponent: () => import('./businessImage/hub/businessImage.hub').then(m => m.BusinessImageHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessImage' }  
    },
    {
        path: 'businessimage/:id',
        loadComponent: () => import('./businessImage/master/businessImage.master').then(m => m.BusinessImageMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businesskeyword', 
        loadComponent: () => import('./businessKeyword/hub/businessKeyword.hub').then(m => m.BusinessKeywordHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessKeyword' }  
    },
    {
        path: 'businesskeyword/:id',
        loadComponent: () => import('./businessKeyword/master/businessKeyword.master').then(m => m.BusinessKeywordMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessownermessage', 
        loadComponent: () => import('./businessOwnerMessage/hub/businessOwnerMessage.hub').then(m => m.BusinessOwnerMessageHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessOwnerMessage' }  
    },
    {
        path: 'businessownermessage/:id',
        loadComponent: () => import('./businessOwnerMessage/master/businessOwnerMessage.master').then(m => m.BusinessOwnerMessageMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessownerprofile', 
        loadComponent: () => import('./businessOwnerProfile/hub/businessOwnerProfile.hub').then(m => m.BusinessOwnerProfileHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessOwnerProfile' }  
    },
    {
        path: 'businessownerprofile/:id',
        loadComponent: () => import('./businessOwnerProfile/master/businessOwnerProfile.master').then(m => m.BusinessOwnerProfileMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessreview', 
        loadComponent: () => import('./businessReview/hub/businessReview.hub').then(m => m.BusinessReviewHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessReview' }  
    },
    {
        path: 'businessreview/:id',
        loadComponent: () => import('./businessReview/master/businessReview.master').then(m => m.BusinessReviewMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessverificationcode', 
        loadComponent: () => import('./businessVerificationCode/hub/businessVerificationCode.hub').then(m => m.BusinessVerificationCodeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessVerificationCode' }  
    },
    {
        path: 'businessverificationcode/:id',
        loadComponent: () => import('./businessVerificationCode/master/businessVerificationCode.master').then(m => m.BusinessVerificationCodeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'businessview', 
        loadComponent: () => import('./businessView/hub/businessView.hub').then(m => m.BusinessViewHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'BusinessView' }  
    },
    {
        path: 'businessview/:id',
        loadComponent: () => import('./businessView/master/businessView.master').then(m => m.BusinessViewMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'category', 
        loadComponent: () => import('./category/hub/category.hub').then(m => m.CategoryHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Category' }  
    },
    {
        path: 'category/:id',
        loadComponent: () => import('./category/master/category.master').then(m => m.CategoryMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'city', 
        loadComponent: () => import('./city/hub/city.hub').then(m => m.CityHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'City' }  
    },
    {
        path: 'city/:id',
        loadComponent: () => import('./city/master/city.master').then(m => m.CityMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'contacttype', 
        loadComponent: () => import('./contactType/hub/contactType.hub').then(m => m.ContactTypeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'ContactType' }  
    },
    {
        path: 'contacttype/:id',
        loadComponent: () => import('./contactType/master/contactType.master').then(m => m.ContactTypeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'country', 
        loadComponent: () => import('./country/hub/country.hub').then(m => m.CountryHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Country' }  
    },
    {
        path: 'country/:id',
        loadComponent: () => import('./country/master/country.master').then(m => m.CountryMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'dailyviewreport', 
        loadComponent: () => import('./dailyViewReport/hub/dailyViewReport.hub').then(m => m.DailyViewReportHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'DailyViewReport' }  
    },
    {
        path: 'dailyviewreport/:id',
        loadComponent: () => import('./dailyViewReport/master/dailyViewReport.master').then(m => m.DailyViewReportMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'duration', 
        loadComponent: () => import('./duration/hub/duration.hub').then(m => m.DurationHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Duration' }  
    },
    {
        path: 'duration/:id',
        loadComponent: () => import('./duration/master/duration.master').then(m => m.DurationMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'gender', 
        loadComponent: () => import('./gender/hub/gender.hub').then(m => m.GenderHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Gender' }  
    },
    {
        path: 'gender/:id',
        loadComponent: () => import('./gender/master/gender.master').then(m => m.GenderMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'industry', 
        loadComponent: () => import('./industry/hub/industry.hub').then(m => m.IndustryHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Industry' }  
    },
    {
        path: 'industry/:id',
        loadComponent: () => import('./industry/master/industry.master').then(m => m.IndustryMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'placement', 
        loadComponent: () => import('./placement/hub/placement.hub').then(m => m.PlacementHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Placement' }  
    },
    {
        path: 'placement/:id',
        loadComponent: () => import('./placement/master/placement.master').then(m => m.PlacementMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'plan', 
        loadComponent: () => import('./plan/hub/plan.hub').then(m => m.PlanHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Plan' }  
    },
    {
        path: 'plan/:id',
        loadComponent: () => import('./plan/master/plan.master').then(m => m.PlanMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'promotion', 
        loadComponent: () => import('./promotion/hub/promotion.hub').then(m => m.PromotionHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Promotion' }  
    },
    {
        path: 'promotion/:id',
        loadComponent: () => import('./promotion/master/promotion.master').then(m => m.PromotionMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'province', 
        loadComponent: () => import('./province/hub/province.hub').then(m => m.ProvinceHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Province' }  
    },
    {
        path: 'province/:id',
        loadComponent: () => import('./province/master/province.master').then(m => m.ProvinceMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'role', 
        loadComponent: () => import('./role/hub/role.hub').then(m => m.RoleHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Role' }  
    },
    {
        path: 'role/:id',
        loadComponent: () => import('./role/master/role.master').then(m => m.RoleMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'rolepermission', 
        loadComponent: () => import('./rolePermission/hub/rolePermission.hub').then(m => m.RolePermissionHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'RolePermission' }  
    },
    {
        path: 'rolepermission/:id',
        loadComponent: () => import('./rolePermission/master/rolePermission.master').then(m => m.RolePermissionMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'staff', 
        loadComponent: () => import('./staff/hub/staff.hub').then(m => m.StaffHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Staff' }  
    },
    {
        path: 'staff/:id',
        loadComponent: () => import('./staff/master/staff.master').then(m => m.StaffMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'staffpermission', 
        loadComponent: () => import('./staffPermission/hub/staffPermission.hub').then(m => m.StaffPermissionHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'StaffPermission' }  
    },
    {
        path: 'staffpermission/:id',
        loadComponent: () => import('./staffPermission/master/staffPermission.master').then(m => m.StaffPermissionMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'staffrole', 
        loadComponent: () => import('./staffRole/hub/staffRole.hub').then(m => m.StaffRoleHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'StaffRole' }  
    },
    {
        path: 'staffrole/:id',
        loadComponent: () => import('./staffRole/master/staffRole.master').then(m => m.StaffRoleMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'staffrolesuspension', 
        loadComponent: () => import('./staffRoleSuspension/hub/staffRoleSuspension.hub').then(m => m.StaffRoleSuspensionHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'StaffRoleSuspension' }  
    },
    {
        path: 'staffrolesuspension/:id',
        loadComponent: () => import('./staffRoleSuspension/master/staffRoleSuspension.master').then(m => m.StaffRoleSuspensionMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'staffrolesuspensionresolve', 
        loadComponent: () => import('./staffRoleSuspensionResolve/hub/staffRoleSuspensionResolve.hub').then(m => m.StaffRoleSuspensionResolveHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'StaffRoleSuspensionResolve' }  
    },
    {
        path: 'staffrolesuspensionresolve/:id',
        loadComponent: () => import('./staffRoleSuspensionResolve/master/staffRoleSuspensionResolve.master').then(m => m.StaffRoleSuspensionResolveMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'status', 
        loadComponent: () => import('./status/hub/status.hub').then(m => m.StatusHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Status' }  
    },
    {
        path: 'status/:id',
        loadComponent: () => import('./status/master/status.master').then(m => m.StatusMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'subcategory', 
        loadComponent: () => import('./subCategory/hub/subCategory.hub').then(m => m.SubCategoryHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'SubCategory' }  
    },
    {
        path: 'subcategory/:id',
        loadComponent: () => import('./subCategory/master/subCategory.master').then(m => m.SubCategoryMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'testimonial', 
        loadComponent: () => import('./testimonial/hub/testimonial.hub').then(m => m.TestimonialHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Testimonial' }  
    },
    {
        path: 'testimonial/:id',
        loadComponent: () => import('./testimonial/master/testimonial.master').then(m => m.TestimonialMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'usermessage', 
        loadComponent: () => import('./userMessage/hub/userMessage.hub').then(m => m.UserMessageHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'UserMessage' }  
    },
    {
        path: 'usermessage/:id',
        loadComponent: () => import('./userMessage/master/userMessage.master').then(m => m.UserMessageMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'userprofile', 
        loadComponent: () => import('./userProfile/hub/userProfile.hub').then(m => m.UserProfileHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'UserProfile' }  
    },
    {
        path: 'userprofile/:id',
        loadComponent: () => import('./userProfile/master/userProfile.master').then(m => m.UserProfileMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'verificationtype', 
        loadComponent: () => import('./verificationType/hub/verificationType.hub').then(m => m.VerificationTypeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'VerificationType' }  
    },
    {
        path: 'verificationtype/:id',
        loadComponent: () => import('./verificationType/master/verificationType.master').then(m => m.VerificationTypeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'weekday', 
        loadComponent: () => import('./weekDay/hub/weekDay.hub').then(m => m.WeekDayHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'WeekDay' }  
    },
    {
        path: 'weekday/:id',
        loadComponent: () => import('./weekDay/master/weekDay.master').then(m => m.WeekDayMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
];

//   ****    should be added into root.routes.ts
//  { path: 'Core', loadChildren: () => import('./entities/core/core.routes').then(x => x.core_routes) }