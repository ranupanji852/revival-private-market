export function vexaHead(title:string,description:string,image?:string|null){
 return {meta:[{title:`${title} | VexaGame`},{name:'description',content:description},{property:'og:title',content:`${title} | VexaGame`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},...(image?.startsWith('https://')?[{property:'og:image',content:image},{name:'twitter:image',content:image}]:[])]};
}
