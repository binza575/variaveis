let a = 40;
let b = 10;
let c = 20;
let total = 0;
let totald = 0;
let x = c;
x = 5;
total = a + b + c;      
totald = (a + b + c) / x;  
console.log("valor do total é:", total);
console.log("valor do totald é:", totald);

console.log(outraconta());
console.log(media())
console.log(carro())
console.log(triangulo())
console.log(frutas())

//inicio da function

function outraconta(){
    var d=10;
    var e=20;
    var f=30;
    var tot=0;
    var totd=0;
    var xx=100;
    tot= d+e+f;
    totd = (d+e+f)/xx;
    //console.log ("valor de tot é", tot);
    //console.log ("valor de totd é", totd);
    return tot;
    return totd;
}


function media(){
    let nfinal= 0;
    n1= 30;
    n2= 90;
    n3= 100;
    nfinal= (n1+n2+n3)/3;

    //console.log("a media final do aluno é", nfinal.toFixed(1));
    return nfinal.toFixed(1);
    
}

function carro() {
let carro1="gol";
let km1=53;
let preco1=20;
let carro2="savero";
let km2=78;
let preco2=25;

console.log("o custo do gol é",km1*preco1);
console.log("o custo do savero é",km2*preco2);
}

function triangulo(){
let b=5;
let a=12;
let t=b*a/2;

console.log("valor da área é:",t);
}

function frutas() {
    let frutas=["maçã","banana", "laranja"];
console.log(frutas.length);
console.log(frutas);
frutas.push("manga");
console.log(frutas);
console.log(frutas.length);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.push("uva");
frutas.push("amora");
frutas.push("mechirica","abacate","abacaxi")
console.log(frutas);
console.log("a fruta na posição 1 é ", frutas [1])
console.log(frutas.length)
console.log("O total de registros é de ",frutas.length+1, "frutas." );
}
