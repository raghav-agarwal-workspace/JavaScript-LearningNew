let num = [1,2,3,4,5,6,7,8,9];
let double= num.map((el)=>{
   return el*2;
});
console.log(double);
let even = num.filter((i)=>{
    return i%2==0;
});
console.log(even);