const multer = require('multer');

/*

// [GenAI Use] Prompt:

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5mb max
});

How do I make it so that only certain filetypes can be uploaded

it doesn't need to be really complicated, just check if the filetype is a jpeg or png and if so, allow it to be uploaded

// [GenAI Use] LLM Response Start

You can add a `fileFilter` function directly to your `multer` configuration to check the file's MIME type:

```javascript
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5mb max
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
      cb(null, true); // Accept file
    } else {
      cb(new Error('Only JPEG and PNG files are allowed.'), false); // Reject file
    }
  },
});

```

### How it works:

* **`file.mimetype`**: Multer checks the incoming file's MIME type. Both `.jpg` and `.jpeg` files use `image/jpeg`.
* **`cb(null, true)`**: Tells Multer to accept the file and proceed.
* **`cb(new Error(...), false)`**: Rejects the file and passes the error to your Express error-handling middleware (or triggers an error in the route callback if you handle errors manually).

// [GenAI Use] LLM Response END

// [GenAI Use] Reflection:ok so I can make use of file.mimetype comparisons with image/jpeg or png.
    I can make use of an array to search and make sure it has the correct filetype

*/

const allowedImageTypes = ['image/jpeg', 'image/png'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5mb max
  fileFilter: (req, file, cb) => {
    if (!allowedImageTypes.includes(file.mimetype)) {
      return cb(new Error('Only JPEG and PNG files are allowed.'));
    }
    cb(null, true);
  },
});


const uploadImage = (fieldName) => (req, res, next) => {
  upload.single(fieldName)(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    next();
  });
};

module.exports = uploadImage;
