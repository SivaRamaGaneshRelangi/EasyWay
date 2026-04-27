$(document).ready(function () {
    let expression = "";
    function updateDisplay(val) {
        $("#display").text(val);
    }
    $(".num").click(function () {
        let val = $(this).val();
        if (val === "e") {
            if (/[0-9)]$/.test(expression)) {
                expression += "*Math.E";
            } else {
                expression += "Math.E";
            }
            updateDisplay(expression.replace(/Math./g,""));
        } else {
            expression += val;
            updateDisplay(expression.replace(/Math./g,""));
        }
    });

    $(".fun").click(function () {
        let val = $(this).val();
         if (/sin|cos|tan|log/.test(val)){
                if (/[0-9),E]$/.test(expression)) {
                expression += "*"+val;
            } else {
                expression += val;
            }
            updateDisplay(expression.replace(/Math./g,""));
        }
        else{
            expression += val;
            updateDisplay(expression.replace(/Math./g,""));
        }

    });

    $("button").filter(function () {
        return $(this).text() === "=";
    }).click(function () {
        try {
            let result = eval(expression);
            updateDisplay(result);
            expression = result.toString();
        } catch (e) {
            updateDisplay("Error");
            expression = "";
        }
    });

    $("button").filter(function () {
        return $(this).text() === "AC";
    }).click(function () {
        expression = "";
        updateDisplay("");
    });

    $("button").filter(function () {
        return $(this).text() === "Cl";
    }).click(function () {
        expression = expression.slice(0, -1);
        updateDisplay(expression.replace(/Math\.E/g, "e"));
        updateDisplay(expression.replace(/Math./g,""));
    });
});
