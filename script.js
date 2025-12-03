let box1=document.getElementById('digit1')
let box2=document.getElementById('digit2')
let box3=document.getElementById('digit3')
function splitNumber(){
    let inp1=Number(document.getElementById('numberInput').value)
    if (inp1<100 || inp1>999){
        alert("Iltimos 3 xonali son kiriting")
    }
    else{
        let one=Math.floor(inp1/100)
        let two=Math.floor((inp1%100)/10)
        let three=inp1%10
        box1.textContent=`${one}`
        box2.textContent=`${two}`
        box3.textContent=`${three}`
    }
    
}