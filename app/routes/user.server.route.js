const users = require("../controllers/user.server.controllers");
const auth= require("../libs/middleware")

module.exports = function(app){
    app.route("/users")
        .post(users.create_account)
        .delete(auth.isAuthenticated, users.delete_account);
    
    app.route("/login")
        .post(users.login);

     app.route("/logout")
         .post(auth.isAuthenticated,users.logout);   
}