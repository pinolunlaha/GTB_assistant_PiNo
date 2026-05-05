const str='030190041000019 9';
const bol='2201300';

// console.log(str.replace(/\s+/g, ''));
// if(str.includes(' ')){
//    console.log("yes");
//    return;
// }
if(/\s/.test(str)){
   console.log("yes");
   return;
}

console.log("no");
