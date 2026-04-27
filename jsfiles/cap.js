$(document).ready(function(){
	$(document).on("keydown", function (event) {
        if (event.key === "Enter") {
            $("#btnsubmit").trigger("click"); // Simulate a button click
        }
    });
$("#btnsubmit").click(
function(){
var num=$("#num").val();
var input="";
$("#btnsubmit").html("");
$("#pico").html("");
$("#nano").html("");
$("#micro").html("");
if(num=="")
{
	alert("Enter value of capacitor");
}
if(num<0){
	num=0
}
let d=num.toString();
let c=d.length;
let st=d[0]+d[1];
if(num==0)
{
		alert("Capacitor code must is not negative and 0");
}
else if(c<3)
{
	alert("Capacitor code must be 3 digit");
}
else{
let r=num%10;
if(r>6)
{
	alert("Last digit should be less than 6");
}
if(num!="" && r<=6 && c==3)
{
input="<input type='text' value=" +(st*(10**r))+ " disabled >";
$("#pico").append(input);

input="<input type='text' value=" +((st*(10**r))/1000)+ " disabled >";
$("#nano").append(input);

input="<input type='text' value=" +((st*(10**r))/1000000)+ " disabled >";
$("#micro").append(input);
}
}



$("#btnclear").click(
function(){
var num=$("#num").val(" ");
$("#pico").html("");
$("#nano").html("");
$("#micro").html("");


});
});
});