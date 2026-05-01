# 🚀 Quick Start Guide

## Step 1: Get Your API Keys

### MongoDB Atlas (Database)
1. Go to https://cloud.mongodb.com/
2. Sign up for a free account
3. Create a new cluster (select FREE tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Paste into `backend/.env` as `MONGO_URI`

### Razorpay (Payment Gateway)
1. Go to https://dashboard.razorpay.com/
2. Sign up for an account
3. Go to Settings → API Keys
4. Click "Generate Test Keys" (for development)
5. Copy both:
   - **Key ID** (starts with `rzp_test_`)
   - **Key Secret**
6. Add to both `.env` files:
   - Backend: Both Key ID and Secret
   - Frontend: Only Key ID

### JWT Secret (Authentication)
Generate a random secret key:
```bash
# Run this in terminal:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copy the output and paste into `backend/.env` as `JWT_SECRET`

---

## Step 2: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in a new terminal)
cd frontend
npm install
```

---

## Step 3: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend will run on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend will run on http://localhost:5173

---

## Step 4: Create Admin User

1. Open http://localhost:5173
2. Click "Sign Up" and create an account
3. Go to MongoDB Atlas → Browse Collections
4. Find your user in the `users` collection
5. Edit the document and change `role` from `"user"` to `"admin"`
6. Save the changes
7. Log out and log back in

---

## Step 5: Add Sample Products

1. Log in as admin
2. You'll need to add products manually through the API or create a seed script
3. For now, you can use Postman or Thunder Client to POST to:
   ```
   POST http://localhost:5000/api/products
   Headers: Authorization: Bearer <your_jwt_token>
   Body: {
     "title": "Sample Product",
     "description": "This is a sample product",
     "price": 999,
     "category": "Electronics",
     "stock": 10,
     "image": "https://via.placeholder.com/300"
   }
   ```

---

## 🎯 Test the User Flow

1. **Browse Products** → Go to Products page
2. **Add to Cart** → Click "Add to Cart" on any product
3. **View Cart** → Click cart icon in navbar
4. **Checkout** → Click "Proceed to Checkout"
5. **Fill Shipping** → Enter shipping address
6. **Payment** → Click "Proceed to Payment"
   - Razorpay test mode will open
   - Use test card: 4111 1111 1111 1111
   - Any future expiry date
   - Any CVV
7. **View Orders** → Check your order history

---

## 📝 Environment Files Created

✅ `backend/.env` - Backend configuration
✅ `frontend/.env` - Frontend configuration

**IMPORTANT:** Never commit these files to Git! They're already in `.gitignore`.

---

## 🐛 Troubleshooting

**Backend won't start:**
- Check if MongoDB connection string is correct
- Make sure all environment variables are set
- Check if port 5000 is available

**Frontend can't connect to backend:**
- Make sure backend is running on port 5000
- Check `VITE_API_URL` in frontend/.env
- Check browser console for CORS errors

**Payment not working:**
- Verify Razorpay keys are correct
- Make sure you're using TEST keys for development
- Check browser console for errors

---

## 🚀 Next Steps

1. ✅ Set up API keys (follow Step 1 above)
2. ✅ Run the application locally
3. ✅ Test all features
4. 📦 Deploy to production (see README.md)
5. 🎨 Customize the design
6. 📊 Add admin dashboard (optional)

---

**Need Help?** Check the [README.md](file:///d:/E-Commerce%20project/README.md) for detailed documentation.
