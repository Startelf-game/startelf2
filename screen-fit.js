"use strict";

const fitLayouts=new Map();
let fitFrame=0;
const fitObserver=typeof ResizeObserver==="function"?new ResizeObserver(scheduleFitScreens):null;

function layoutFitScreen({root,viewport,content}){
  const modal=root.classList.contains("modal");
  if(modal)root.style.removeProperty("height");
  const width=viewport.clientWidth, height=viewport.clientHeight;
  if(!width||!height)return;
  const maxWidth=width*2.6;
  function sizeAt(scale){
    const layoutWidth=Math.min(width/scale,maxWidth);
    content.style.width=`${layoutWidth}px`;
    const contentHeight=Math.max(content.scrollHeight,content.offsetHeight)*scale;
    const contentWidth=Math.max(content.scrollWidth,layoutWidth)*scale;
    return {layoutWidth,contentHeight,contentWidth};
  }
  let scale=1, size=sizeAt(1);
  if(size.contentHeight>height||size.contentWidth>width+.25){
    let low=0,high=1;
    // Allow dense layouts to reflow into more columns before reducing their visual size.
    for(let i=0;i<10;i++){
      const candidate=(high+low)/2;
      const footprint=sizeAt(candidate);
      if(footprint.contentHeight<=height-1&&footprint.contentWidth<=width+.25)low=candidate;
      else high=candidate;
    }
    scale=low||.0005;
    size=sizeAt(scale);
  }
  const inset=Math.max(0,(width-size.contentWidth)/2);
  content.style.transform=`translateX(${inset}px) scale(${scale})`;
  if(modal)root.style.height=`${root.offsetHeight-height+Math.ceil(size.contentHeight)}px`;
}

function scheduleFitScreens(){
  cancelAnimationFrame(fitFrame);
  fitFrame=requestAnimationFrame(()=>{
    for(const [root,layout] of fitLayouts){
      if(root.isConnected)layoutFitScreen(layout);
      else{
        fitObserver?.unobserve(root);
        fitObserver?.unobserve(layout.content);
        fitLayouts.delete(root);
      }
    }
  });
}

function syncFitHeight(){
  const viewport=window.visualViewport;
  if(viewport?.scale===1)document.documentElement.style.setProperty("--app-height",`${viewport.height}px`);
  scheduleFitScreens();
}
function fitScreen(root){
  if(!root)return;
  const viewport=document.createElement("div");
  viewport.className="fit-viewport";
  const content=document.createElement("div");
  content.className="fit-flow";
  const title=root.classList.contains("modal")?root.firstElementChild:null;
  for(const node of [...root.childNodes])if(node!==title)content.append(node);
  root.classList.add("fixed-fit");
  viewport.append(content);
  root.append(viewport);
  const layout={root,viewport,content};
  for(const [element,previous] of fitLayouts)if(!element.isConnected){
    fitObserver?.unobserve(element);
    fitObserver?.unobserve(previous.content);
    fitLayouts.delete(element);
  }
  fitLayouts.set(root,layout);
  layoutFitScreen(layout);
  fitObserver?.observe(root);
  fitObserver?.observe(content);
}

window.addEventListener("resize",scheduleFitScreens);
window.visualViewport?.addEventListener("resize",syncFitHeight);
syncFitHeight();
document.addEventListener("toggle",event=>{
  if(event.target.matches?.("details"))scheduleFitScreens();
},true);
for (const name of ['gesturestart','gesturechange']) {
  document.addEventListener(name, event => event.preventDefault(), {passive:false});
}
document.addEventListener('touchstart', event => {
  if (event.touches.length > 1) event.preventDefault();
}, {passive:false});
document.addEventListener('wheel', event => {
  if (event.ctrlKey || event.metaKey) event.preventDefault();
}, {passive:false});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && ['+','=','-','0'].includes(event.key)) event.preventDefault();
});
