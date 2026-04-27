$(document).ready(function(){
    setTimeout(function(){
        $("#preloader").fadeOut("slow",function()
    {
        $(".content").fadeIn("slow");

    });
    },2000);
});
