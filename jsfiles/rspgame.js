$(document).ready(function(){
    $(document).on("click",".gametoplay",function(){
        var count=0;
        $(".total").val(count);
        var plywon=0;
        $(".won").val(plywon);
        var syswon=0;
        $(".syswon").val(syswon);
        var tie=0;
        $(".tie").val(tie);
        var userip="";
        var comip="";
        var c=$("select").val();
        $("select").prop("disabled",true);
        $(".gametoplay").prop("disabled",true);
        $(".optuse").prop("disabled",false);
        let nolimit="<button id='end'>END</button>"
        if(c=="no"){
            $(".gametoplay").replaceWith(nolimit);
        }
        $("#end").click(function(){
            Restart(count,tie,plywon,syswon);
        });
            $(".optuse").click(function(){
                count+=1;
                let options=["rock","paper","scissor"];
                var n =$(this).val();
                var outuser=$(this).css("background-image");
                $("#optuseout").css("background-image",outuser);
                var comopt=["cssfiles/images/rock.jpg","cssfiles/images/paper.jpg","cssfiles/images/scissor.jpeg"]
                var v=Math.floor(Math.random()*3);
                $("#optout").css("background-image","url("+comopt[v]+")");
                userip=options[n-1];
                comip=options[v];
                $(".total").val(count);
                if(userip==comip){
                    tie+=1;
                }
                else if(userip==options[0]&&comip==options[2] || userip==options[1]&&comip==options[0] || userip==options[2]&&comip==options[1]){
                    plywon+=1;
                }
                else if(comip==options[0]&&userip==options[2] || comip==options[1]&&userip==options[0] || comip==options[2]&&userip==options[1]){
                    syswon+=1;
                }
                $(".tie").val(tie);
                $(".won").val(plywon);
                $(".syswon").val(syswon);
                if(count==c){
                    $(".total").val(count);
                    $(".tie").val(tie);
                    $(".won").val(plywon);
                    $(".syswon").val(syswon);
                    Restart(count,tie,plywon,syswon);
                }
            });
        function Restart(count,tie,plywon,syswon){
            $("select").prop("disabled",false);
            $(".gametoplay").prop("disabled",false);
            $(".optuse").prop("disabled",true);
            if(count==0){
                alert("Game not yet started");
                if(nolimit="<button id='end'>END</button>"){
                    again="<button class='gametoplay'>Start</button>";
                    $("#end").replaceWith(again); 
                 }
            }
            else if(tie>=plywon && tie>=syswon){
                showCelebration("TIE");
            }
            else if(plywon>syswon){
                showCelebration("YOU WON");
            }
            else{
                showCelebration("SYSTEM WON");
            }
            count=0;
            $(".total").val(count);
            tie=0;
            $(".tie").val(tie);
            plywon=0;
            $(".won").val(plywon);
            syswon=0;
            $(".syswon").val(syswon);
            userip="";
            $("#optuseout").css("background-image","url()");
            comip="";
            $("#optout").css("background-image","url()");
            if(c=="no"){
               again="<button class='gametoplay'>Start</button>";
               $("#end").replaceWith(again); 
            }
            c="";
        }
    });
    function showCelebration(message) {
        $("#winnerText").text(message);
        $("#celebration").fadeIn();
    
        for (let i = 0; i < 100; i++) {
            const confetti = $('<div class="confetti"></div>').css({
                left: Math.random() * window.innerWidth + 'px',
                backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
                animationDuration: (Math.random() * 2 + 2) + 's',
                top: '-20px'
            });
            $('body').append(confetti);
        }
    }
    $("#closeCelebration").click(function () {
        $("#celebration").fadeOut();
        $(".confetti").remove();
    });   
});