$(document).ready(function(){
    const authServer = BACKEND_URL;
    $("#loginForm").attr("action", authServer + "/auth/login");
});
