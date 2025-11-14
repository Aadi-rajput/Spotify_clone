console.log("loading...")
async function main(){
    let a= await fetch("http://127.0.0.1:5500/music/")
    let response= await a.text();
    console.log(response);

    let div=document.createElement("div");
    div.innerHTML=response;
    let as=div.getElements("a")
    let songs=blank=[]
}

main();
