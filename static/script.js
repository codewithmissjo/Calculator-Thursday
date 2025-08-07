// get input value(s)
// process with complex python magic
// update HTML with result

function factorial() {
    //$("#factorial").val()
    // start process
    fetch("/factorial/" + $("#factorial").val())

    .then( (response) => {
        return response.text();
    } )
    
    .then( (text) => {
        console.log(text);
    } )

    // end process
    $("#result").html("SOMETHING");
}