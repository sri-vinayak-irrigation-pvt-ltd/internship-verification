function verifyCertificate(){

    const name =
    document.getElementById("name").value.trim();

    const code =
    document.getElementById("code").value.trim();

    const result =
    document.getElementById("result");

    const error =
    document.getElementById("error");

    if(
        name.toLowerCase() === "megha saxena"
        &&
        code === "390625"
    ){

        result.classList.remove("hidden");

        error.classList.add("hidden");

    }else{

        result.classList.add("hidden");

        error.classList.remove("hidden");
    }
}