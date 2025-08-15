
const strong =  [1,2,3,4,4,4,5]




const count = strong.reduce((acc,num)=> {acc[num]  = (acc[num] || 0) + 1;return acc},{})

for (let con in count){
    if(count[con] > 1){
        console.log(con)
        break;
    }

}

