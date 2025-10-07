const box1 = document.querySelector('.box1');
const box2 = document.querySelector('.box2');
const items = document.getElementsByClassName('innerBox');
for(item of items){
    item.addEventListener('dragstart', (event)=>{
        let data  = event.target;
        box2.addEventListener('dragover', (e)=>{
           e.preventDefault();
         });
        box2.addEventListener('drop', (e)=>{
              e.target.append(data);
              data='';    
         }); 

        box1.addEventListener('dragover', (e)=>{
           e.preventDefault();
        });
        box1.addEventListener('drop', (e)=>{
            e.target.append(data);
            data=''; 
         });  
    });

    
}
