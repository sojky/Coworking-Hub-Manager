"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var review_controller_1 = require("../controllers/review.controller");
var reviewRouter = express_1.default.Router();
reviewRouter.route('/getSpaceReviews/:spaceId').get(function (req, res) { return new review_controller_1.ReviewController().getSpaceReviews(req, res); });
reviewRouter.route('/add').post(function (req, res) { return new review_controller_1.ReviewController().addReview(req, res); });
reviewRouter.route('/status/:memberId/:spaceId').get(function (req, res) { return new review_controller_1.ReviewController().getMemberReviewStatus(req, res); });
exports.default = reviewRouter;
