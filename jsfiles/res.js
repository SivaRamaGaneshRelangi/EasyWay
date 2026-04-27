$(document).ready(function(){
	$(document).on("keydown", function (event) {
        if (event.key === "Enter") {
            $("#btnsubmit").trigger("click"); // Simulate a button click
        }
    });
$("#btnsubmit").click(function(){
var num=$("#num").val();
var mul=$("#sel").val();
var v=num*mul;
$("#btnsubmit").html("");
if(num=="" || mul==null)
{
	alert("Enter the resistor values");
	v=null;
	$(".ban1").css("background-color","");
	$(".ban2").css("background-color","");
	$(".ban3").css("background-color","");
}

let r=v.toString();
var l=(r.length);

if(l>11)
{
	alert("exceeds the 4 band resistor");
	$(".ban1").css("background-color","");
	$(".ban2").css("background-color","");
	$(".ban3").css("background-color","");
}

else

{

let arr=['black','brown','red','orange','yellow','green','blue','#8f00ff','grey','#fffaf0','gold','silver'];


if(l==1)
{
	$(".ban1").css("background-color","black");
	$(".ban2").css("background-color",arr[r[0]]);
	$(".ban3").css("background-color","black");	
}

if(r[1]=="." && r[0]!="0" && l==3)
{
	$(".ban1").css("background-color",arr[r[0]]);
	$(".ban2").css("background-color",arr[r[2]]);
	$(".ban3").css("background-color",arr[10]);
		
}

if(r[1]=="." && r[0]=="0" && l==4)
{
	$(".ban1").css("background-color",arr[r[2]]);
	$(".ban2").css("background-color",arr[r[3]]);
	$(".ban3").css("background-color",arr[11]);
}

if(l>1 && r[1]!=".")
{
	let muc=l-2;
	$(".ban1").css("background-color",arr[r[0]]);
	$(".ban2").css("background-color",arr[r[1]]);
	$(".ban3").css("background-color",arr[muc]);
}

if(r[1]!=".")
{
for(i=2;i<=l+1;i++)
{
	if(r[i]>0)
	{
		alert("You are entering 5 band value");
		$(".ban1").css("background-color","");
		$(".ban2").css("background-color","");
		$(".ban3").css("background-color","");
	break;
	}
	
}
}

if((r[1]=="." && r[0]=="0" && l>4) || (r[1]=="." && r[0]!="0" && l>3))
{
	alert("You are entering 5 band value");
		$(".ban1").css("background-color","");
		$(".ban2").css("background-color","");
		$(".ban3").css("background-color","");
}
}

$("#btnclear").click(
function(){
var num=$("#num").val(" ");
var mul=$("#sel").val("1");
	$(".ban1").css("background-color","");
	$(".ban2").css("background-color","");
	$(".ban3").css("background-color","");



});
});
});