function adminlogin(username,password) {
 if(checker(username,password)) {
    window.location.href ="Admin page.html"
 }
}
function checker (username,password) {
    if (username == "admin" && password == "admin") {
        
        return true; 
    } else {
        return false;
    }   
}