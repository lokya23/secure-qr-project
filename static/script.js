function scanQR(){

let file=document.getElementById("qrfile").files[0]

if(!file){
alert("Please select a file")
return
}

let formData=new FormData()
formData.append("qrimage",file)

fetch("/scan",{
method:"POST",
body:formData
})
.then(res=>res.json())
.then(showResult)

}


function showResult(data){

let result=document.getElementById("result")

if(data.status=="safe"){

result.innerHTML=
"<p class='safe'>✔ Safe URL</p><p>"+data.url+"</p>"

}

else if(data.status=="malicious"){

result.innerHTML=
"<p class='danger'>⚠ Malicious URL</p><p>"+data.url+"</p>"

}

else if(data.status=="text"){

result.innerHTML=
"<p>No URL detected</p><p>"+data.data+"</p>"

}

else{

result.innerHTML=
"<p class='danger'>Unreadable QR Code</p>"

}

}


function generateQR(){

let text=document.getElementById("qrtext").value

if(!text){
alert("Enter text or URL")
return
}

document.getElementById("qrcode").innerHTML=""

new QRCode(document.getElementById("qrcode"), text)

}


// Camera scanner
function onScanSuccess(decodedText){

document.getElementById("result").innerHTML=
"<p>Scanned:</p><p>"+decodedText+"</p>"

}

let scanner=new Html5QrcodeScanner(
"reader",
{fps:10,qrbox:250}
)

scanner.render(onScanSuccess)