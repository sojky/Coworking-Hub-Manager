"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var space_controller_1 = require("../controllers/space.controller");
var spaceRouter = express_1.default.Router();
spaceRouter.route('/getTop5').get(function (req, res) { return new space_controller_1.SpaceController().getTop5(req, res); });
spaceRouter.route('/getAllSpaces').get(function (req, res) { return new space_controller_1.SpaceController().getAllSpaces(req, res); });
spaceRouter.route('/getSpace/:id').get(function (req, res) { return new space_controller_1.SpaceController().getSpace(req, res); });
exports.default = spaceRouter;
