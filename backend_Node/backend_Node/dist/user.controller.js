"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
var users_1 = require("./users");
var UserController = /** @class */ (function () {
    function UserController() {
        this.login = function (req, res) {
            var username = req.body.username;
            var password = req.body.password;
            var found = false;
            for (var i = 0; i < users_1.users.length; i++) {
                if (users_1.users[i].username === username && users_1.users[i].password === password) {
                    res.json(users_1.users[i]);
                    found = true;
                }
            }
            if (!found) {
                res.json(null);
            }
        };
    }
    return UserController;
}());
exports.UserController = UserController;
