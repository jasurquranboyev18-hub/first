// 1 masala
// function palindromSon(palindrom){
//   let pal="";
//   for(let i=0;i<palindrom.length;i++)
//     for(let j=i;j<palindrom.length;j++){
//       let p=palindrom.slice(i,j+1);
//       if(p===[...p].reverse().join("")&&p.length>pal.length)pal=p;
//     }
//   return pal;
// }

// console.log(palindromSon("babad"));

// 2 masala

// function splicet(son,n) {
//  let a = son.splice(0,n)
//      son.push(...a)
// return son;
// }

// console.log(splicet([1,2,3,4,5],2));

// 3 masala

// function argument(son,n) {
//     let resul =[]
//    for (let i = 0; i < son.length; i++) {
//     for (let j = i; j <son.length; j++) {
//   if (son[i] +son[j]===n) {
//     resul.push([i,j])
//   }

//     }
// }

// return resul
// }
// console.log(argument([1,2,3,4,5],9));

// 4 masala

// // 4 masala
// function arr(son,n) {
//    let sum = 0
//    for (let i = 0; i < son.length; i++) {
//    sum += son[i]

//    }
//    return sum >= n
// }

// console.log(arr([1,2,3,4,5],5));

// 5 masala

// function farq(a, b) {
//   let c = [];

//   for (let i = 0; i < a.length; i++) {
//     if (!b.includes(a[i])) {
//         c.push(a[i])
//     }
//     } 
//     for (let i = 0; i < b.length; i++) {
//     if (!a.includes(b[i])) {
//         c.push(b[i])
//     }
// }
// return c
//   }

// console.log(farq([1, 2, 3, 4], [3, 4, 5, 6])); 

// 6 masala 


// function takrorlangan(arr) {
//   let takrorlangan = arr[0];
//   let max = 0;

//   for (let i = 0; i < arr.length; i++) {
//     let san = 0;
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] == arr[j]) {
//         san++;
//       }
//     }
//     if (san > max) {
//       max = san;
//       takrorlangan[i];
//     }
//   }

//   return takrorlangan;
// }

// console.log(takrorlangan([1,2,3,1,1,2])); 



// 7 masala

// function oshir(str) {
//     let res = ""
//     for (let i = 0; i < str.length; i++) {
//         let s = str[i]
//         if (s>= "0" && s <= "9") {
//             res += Number(s)+1
//         } else {
//             res += s
//         }
//     }
//     return res
// }

// console.log(oshir("q2r4e1g1"));

// 8 masala

// function max(arr) {
//   let max= 1, current = 1;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[i - 1]) current++;
//     else current = 1;
//     if (current > max) max = current;
//   }

//   return max;
// }

// console.log(max([10, 20, 30, 10, 40, 50, 52, 55, 62,71, 6]));

// 9 masala

// function coun(arr) {
//   let obj = {};
//   for (let i = 0; i < arr.length; i++) {
//     let el = arr[i];
//     obj[el] = (obj[el] || 0) + 1;
//   }
//   return obj;
// }

// console.log(coun([1, 2, 2, 3, 4, 4, 5]));

// 10 masala

// function son(arr) {
//     let sons = 0
//     for (let i = 0; i < arr.length; i++) {
//        for (let j = 0; j < arr.length; j++) {
//         songs +=arr[i][j]
//        }
//     }
//     return sons
// }
// console.log(son([[1,2,3],[3,4,0]]));

