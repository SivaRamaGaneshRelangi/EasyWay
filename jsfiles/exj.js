$(document).ready(function(){
	$(document).on("keydown", function (event) {
        if (event.key === "Enter") {
            $("#btnsubmitt").trigger("click"); 
        }
    });
$("#btnsubmitt").click(
function(){
var num=$("#num").val();
var all=$(".it").is(":checked");
var even=$(".itt").is(":checked");
var odd=$(".ittt").is(":checked");
var prime=$(".itttt").is(":checked");
var sum=$(".ittttt").is(":checked");
var fib=$(".itttttt").is(":checked");
var fact=$(".ittttttt").is(":checked");
var tableRow="";
$("#submit").html("");
$("#submit").css("border","solid");
$("#submit").css("padding","5px");
if(num=="" || num<=0)
{
alert("enter any positive number");
$("#num").focus();
return;
}

if(all==false&&even==false&&odd==false&&prime==false&&sum==false&&fib==false&&fact==false)
{
alert("select any mode");
return;
}

if(all==true)
{
tableRow+="<tr><td class=title>All&nbsp&nbspnumbers&nbsp:&nbsp</td><td><div class=data>";
for(var i=1;i<=num;i++)
{
	tableRow+=i+"&nbsp";
	if(i%10==0)
	{
		tableRow+="<br>"
	}
}
tableRow+="</div></td></tr>";
}

if(even==true)
{
tableRow+="<tr><td class=title>Even&nbspNumbers&nbsp:&nbsp</td><td><div class=data>";
for(i=1;i<=num;i++)
{
	if(i%2==0)
{
	tableRow+=i+"&nbsp";
}
	if(i%10==0)
		{
			tableRow+="<br>"
		}
}
tableRow+="</div></td></tr>";
}

if(odd==true)
{
tableRow+="<tr><td class=title>Odd&nbspNumbers&nbsp:&nbsp</td><td><div class=data>";

for(i=1;i<=num;i++)
{
	if(i%2!=0)
{
	tableRow+=i+"&nbsp";

}
	if(i%10==0)
		{
			tableRow+="<br>"
		}
}
tableRow+="</div></td></tr>";
}

if(prime==true)
{
tableRow+="<tr><td class=title>Prime&nbspNumbers&nbsp:&nbsp</td><td><div class=data>";
for(i=2;i<=num;i++)
{
	c=0;
	for(j=2;j<=num;j++)
{
	if(i%j==0)
{
	c++;
}
}
	if(c==1)
{
	tableRow+=i+"&nbsp";
}
	if(i%10==0)
		{
			tableRow+="<br>"
		}
}
tableRow+="</div></td></tr>";
}

if(sum==true)
{
tableRow+="<tr><td class=title>Sum&nbsp:&nbsp</td> ";
sum=0;
	sum=num*((parseInt(num)+1)/2);
	tableRow=tableRow+"<td><div class=data>"+sum+"</div></td></tr>";
}

if(fib==true)
{
tableRow+="<tr><td class=title>Fibnacci&nbsp:&nbsp </td>";
c=0;a=0;b=1;
for(i=2;i<=num;i++)
{
	c=a+b;
	a=b;
	b=c;	
}
tableRow+="<td><div class=data>"+c+"</div></td></tr>";
}

if(fact==true)
{
tableRow+="<tr><td class=title>Factorial&nbsp:&nbsp </td>";
fac=1;
for(i=1;i<=num;i++)
{
	fac*=i;
}
tableRow+="<td><div class=data>"+fac+"</div></td></tr>";
}
$("#submit").append(tableRow);


$("#btnclear").click(
function(){
$("#num").val(" ");
$(".rad").prop('checked',false);
$("#submit").html("");

});
});
});
