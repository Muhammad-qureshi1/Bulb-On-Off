function changes(){
    // alert('hi');
    const img = document.getElementById('off');
    // console.log(img);
    
    if(img.src.includes('images/on.png')){
        
        document.getElementById('off').src = 'images/off.png';   // 1st way 
       // img.src = 'images/on.png';                           // 2nd way
       document.getElementById('image').src = './images/bulb-on.png';
    }
    else{
        document.getElementById('off').src =  'images/on.png';
        document.getElementById('image').src = './images/bulb-off.png';
    }
}