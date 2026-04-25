#                            URL Shortener

A simple project that converts long URLs into short, easy-to-share links.

---

##  What this project does

* You enter a long URL
* It generates a short URL
* When someone opens the short URL → it redirects to the original link

---

##  Tech Used

* Backend: NestJS
* Database: PostgreSQL (Docker)
* ORM: Prisma
* Frontend: Simple HTML

---

##  How to run this project locally

### 1. Start Docker (Database)

Make sure Docker Desktop is running.

Then run:

```bash
docker start postgres-db
```

---

### 2. Run Backend

Go to the backend folder:

```bash
cd api
npm install
npm run start:dev
```

You should see:

```
Nest application successfully started
```

---

### 3. Open Frontend

Just open:

```
index.html
```

in your browser.

---

##  View Stored URLs

To see saved URLs in the database:

```bash
npx prisma studio
```

This will open a UI where you can see all stored links.

---

##  Example

Input:

```
https://google.com
```

Output:

```
http://localhost:3000/abc123
```

Opening the short URL will redirect to Google.

---

##  Making it Live (Deployment)

### Backend (Render)

1. Go to https://render.com

2. Create a new **Web Service**

3. Connect your GitHub repo

4. Add:

   * Build Command:

     ```
     npm install && npm run build
     ```
   * Start Command:

     ```
     node dist/main.js
     ```

5. Add environment variable:

```
DATABASE_URL=your_postgres_url
```

---

### Database

* Create a PostgreSQL database on Render
* Copy the `DATABASE_URL` and paste it into backend settings

---

### Frontend

* You can deploy `index.html` on:

  * Netlify
  * GitHub Pages

Update API URL in your HTML to your deployed backend URL.

---

##  Notes

* Docker must be running locally
* Backend must be running before using frontend
* This project focuses mainly on backend logic

---

##  Summary

This project shows how:

* URLs are stored
* Short codes are generated
* Redirection works

---
