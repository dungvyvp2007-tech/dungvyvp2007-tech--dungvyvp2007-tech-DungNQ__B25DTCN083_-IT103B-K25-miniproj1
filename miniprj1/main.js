let n = prompt("Nhập một số nguyên n");

if(n < 0 ){
    console.log(` Số ${n} là số âm`);
    
}else if(n===0){
    console.log(`Số ${n} bằng 0`);
    
}else{
    console.log(`Số ${n} là số dương`);
    
}

if(n % 2 === 1){
    console.log(`"Số ${n} là số lẻ`);
    
}else{
    console.log(`Số ${n} là số chẵn`);

}
for(let i = 1; i <= n; i++){
    if (n>0){
        console.log(i);
        
    }else if( n <= 0){
        console.log( "Giá trị n không hợp lệ để tạo dãy số");
        
    }

}
let sum = 0;
for(i=1;i<=50;i++){
    if(i % 3 === 0 ){
        console.log("Fizz",i);
        sum += i;
    }else if(i % 5 === 0){
        console.log("Buzz",i);
        
    }else if( i % 3 ===0 && i % 5===0){
        console.log("FizzBuzz",i);
        
    }else{
        console.log("Các số còn lại :",i);
        
    }
}
console.log("Tổng của tất cả các số đã in ra chữ 'Fizz'",sum);


