//way to access the object:1) dot notation 2)box notation (or) bracket notation

let details =
{
    productName:"Phone",
    productPrice:30000,
};
// console.log(details.productName);//dot Notaition
// console.log(details.productPrice);

// console.log(details["productName"]);//box notation
// console.log(details["productPrice"]);

for (let i in details)
{
    console.log(details[i]);//mutiple data print at a time //output:phone 30000
    //console.log(details.i);//undefine

}


let details1 = {
     productName:"Phone",
    productPrice:30000,
    
}
console.log(details1);
