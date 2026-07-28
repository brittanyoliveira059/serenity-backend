======================================
  SERENITY WELLNESS — BACKEND SETUP
======================================

STEP 1 — Edit the .env file
------------------------------
Open the .env file inside this folder.
Find this line:

  MONGO_URI=mongodb+srv://YOUR_USERNAME:M5tsws7gFSkxBV8a@...

Replace YOUR_USERNAME with your Atlas username (found under Database Access in Atlas).
Save the file.


STEP 2 — Open terminal in this folder
---------------------------------------
Click the address bar at the top of this folder.
Type:  cmd
Press Enter.


STEP 3 — Install and run
--------------------------
Type these one at a time and press Enter after each:

  npm install

  npm run dev


STEP 4 — You should see:
--------------------------
  Connected to MongoDB
  Server running on http://localhost:5000


STEP 5 — Test it works
------------------------
Open your browser and go to:
  http://localhost:5000/api/health

You should see:  { "status": "ok", "message": "Serenity API is running" }

======================================
  ADMIN CODE = SERENITY2024
  Use this when registering as owner
======================================
