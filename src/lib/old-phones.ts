/**
 * Small functions that older phones (iPhones before iOS 16, old Android browsers) don't have
 * and that the router and the Radix components use. Written in old style JavaScript, because it
 * runs as it is, before all other code. It changes nothing on phones that already have them.
 */
export const OLD_PHONE_HELPERS = `(function(){
function add(o,n,f){if(!o[n])Object.defineProperty(o,n,{value:f,writable:true,configurable:true});}
function at(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return i<0||i>=this.length?undefined:this[i];}
add(Object,"hasOwn",function(o,k){return Object.prototype.hasOwnProperty.call(o,k);});
add(Array.prototype,"at",at);
add(String.prototype,"at",at);
add(Array.prototype,"toSorted",function(f){return Array.prototype.slice.call(this).sort(f);});
add(Array.prototype,"toReversed",function(){return Array.prototype.slice.call(this).reverse();});
add(Array.prototype,"toSpliced",function(){var a=Array.prototype.slice.call(this);a.splice.apply(a,arguments);return a;});
add(Array.prototype,"findLast",function(f,t){for(var i=this.length-1;i>=0;i--)if(f.call(t,this[i],i,this))return this[i];});
})();`;
