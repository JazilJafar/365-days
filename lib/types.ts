export type Color = 'butter' | 'rose' | 'blue' | 'green' | 'lilac';
export type Note = { id:string; title:string; body:string; author:string; color:Color; stars:number; starred:boolean; mine:boolean; done:boolean; created_at:string };
export type Viewer = { id:string; name:string };
