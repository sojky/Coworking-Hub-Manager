import express from 'express'
import userRouter from './routers/user.router'
import cors from 'cors'
import mongoose from 'mongoose'
import spaceRouter from './routers/space.router'
import reservationRouter from './routers/reservation.router'
import path from 'path'
import reviewRouter from './routers/review.router'


const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

const router = express.Router()
router.use('/users', userRouter)    
router.use('/space', spaceRouter)
router.use('/reservations', reservationRouter)
router.use('/reviews', reviewRouter)
app.use('/', router);

mongoose.connect('mongodb://127.0.0.1:27017/coworkinghub')
const connection = mongoose.connection
connection.once('open', () => {
console.log('db connection ok')
})

app.get('/', (req, res)=> {res.send("Hello world!")})
app.listen(4000, ()=>console.log("Express running on port 4000!"))