export type CollectionCard={id:string;name:string;priceVnd:string;image:string;panel:number;alt:string};
export type CollectionChoice={categoryId:string|null;items:CollectionCard[]};
export type CollectionSelections={state:"ready"|"unavailable";men:CollectionChoice;women:CollectionChoice;onesies:CollectionChoice};
