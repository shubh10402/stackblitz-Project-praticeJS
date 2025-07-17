const buttons=document.querySelectorAll('.button');
const body=document.querySelector("body");

                                        //using arrow 
// buttons.forEach(function(button){
//   console.log(button);
// }); 
buttons.forEach((button) => {
  // console.log(button);
                                 // Event Listner on click
  button.addEventListener('click',function(e){
    console.log(e);
    console.log(e.target)
    if(e.target.id === "red"){
      // console.log(e.target.id)
      body.style.backgroundColor=e.target.id
     }
     if(e.target.id === "green"){
      
      body.style.backgroundColor=e.target.id
     }
     if(e.target.id === "blue"){
      
      body.style.backgroundColor=e.target.id
     }
     if(e.target.id === "yellow"){
 
      body.style.backgroundColor=e.target.id
     }
    
  })
                                  //Using Arrow of event listner
//   button.addEventListener('click', () => {
//   console.log(button);
// });
                                  //check the id of an event 
  
});
