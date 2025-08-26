<h2> Javascript error handling and array function</h2>;
<p> This example demonstrates how to use <b> catch </b> to display error</p>;
<p id ="result "> </p>;
<script>
    product = (a,b) =  a*b ;
    try {
        document.getElementById("result").innerHTML = a
    }

    catch (err){
        document.getElementById("result").innerHTML = err.message
    }
     </script>;