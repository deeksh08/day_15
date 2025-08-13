function uniqueWindow(arr,k){
    for(let i=0;i<=arr.length-k;i++){
        let unique=[];
        for(let j=i;j<i+k;j++){
            if(unique.includes(arr[j])){
                break;
            }else{
                unique.push(arr[j]);
            }
        }
        if(unique.length===k){
            return true;
        }
    }
    return false;
}
let arr = ["home", "about", "products", "home", "cart", "checkout"]
let k = 3;
console.log(uniqueWindow(arr,k))
