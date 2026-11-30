const express = require('express');
const userController = require('../Controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const multerMiddleware = require('../middleware/multerMiddleware');
const bookController = require('../Controllers/bookController');
const adminMiddleware = require('../middleware/adminMiddleware');
const books = require('../Model/bookModel');


const router = new  express.Router();

//register 
router.post('/register',userController.registerController)
//login
router.post('/login',userController.loginController)
//google -login
router.post('/google-login',userController.googleloginController)
//get-home-books
router.get('/home-books',bookController.getHomeBooksController)




// authorized users
//edit-user
router.put('/edit/:id',authMiddleware,multerMiddleware.single('profilePic'),userController.editUserController)
//add-books
router.post('/books', authMiddleware, (req, res, next) => {
  multerMiddleware.array('uploadImages', 3)(req, res, (err) => {
    if (err) {
      return res.status(400).json(err.message)
    }
    next()
  })
}, bookController.addBookController)


//books-page
router.get('/all-books',authMiddleware,bookController.getHomeBooksController)

//user-books
router.get('/user-books',authMiddleware,bookController.userUploadController)

//purchased -books
router.get('/bought-books',authMiddleware,bookController.userBoughtController)

//remove-books
router.delete('/books/:id',authMiddleware,bookController.removeBookController)

//view Book
router.get('/view-books/:id', authMiddleware,bookController.viewBookController)

//buy-book
router.put('/books/:id/buy',authMiddleware,bookController.bookPaymentController)

//book-ai
router.post('/books-ai',authMiddleware,bookController.generateBookAIController)

// authorized users

//update admin
router.put('/profile/:id', adminMiddleware, multerMiddleware.single('profilePic'), userController.editUserController)

//all-books
router.get('/books-list',adminMiddleware,bookController.getAllBookController)

//all-books
router.get('/users-list',adminMiddleware,userController.getAllUsersController)

//update-status
router.put('/status/:id',adminMiddleware,bookController.updateBookStatusController)




module.exports = router;