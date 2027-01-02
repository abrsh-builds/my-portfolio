## Run locally with XAMPP

1. Extract the project into `C:\xampp\htdocs\portfolio`. Keep `index.html`, `process_message.php`, `conn.php`, and the `assets` folder together.
2. Start **Apache** and **MySQL** in the XAMPP Control Panel.
3. Open [phpMyAdmin](http://localhost/phpmyadmin). From the home page, select **Import**, choose `database/schema.sql`, and run the import.
4. Open [the portfolio](http://localhost/portfolio/index.html) and submit the contact form.
5. In phpMyAdmin, open **portfolio → messages → Browse** to see the saved message.

`conn.php` uses the local XAMPP defaults for MySQL: host `localhost`, user `root`, and an empty password. If your local MySQL account uses a different username or password, update those values in your local `conn.php`.

The form saves messages to MySQL.
