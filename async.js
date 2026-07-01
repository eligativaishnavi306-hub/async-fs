const fs = require('fs');
const readline = require('readline');

fs.readFile('./starter.txt' , 'utf-8' , (error1 , data1) => {
    console.log(data1)

   fs.readFile(`./${data1}.txt` , 'utf-8' , (error2 , data2) => {
    console.log(data2)

     fs.readFile('./append.txt', 'utf-8' , (error3 , data3) => {
        console.log(data3)

        fs.writeFile('./output.txt' ,  `${data2}\n${data3}\nDate created: ${new Date()}` , 'utf-8' , (error4) => {
            console.log('File has been created successfully')
    
     });
});
});
});