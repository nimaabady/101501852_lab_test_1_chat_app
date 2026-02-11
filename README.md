This is a messaging app that uses sockets to send messages between two registered users in a DM, or multiple in a group

This is the login page, the login page uses post to send user information to the mongoose backend and 
returns a 200 if the user is allowed in. This also sets the local storage token so the user can come back without having to re-enter their credentials.


<img width="622" height="539" alt="Screenshot 2026-02-11 at 5 50 51 PM" src="https://github.com/user-attachments/assets/1dcd5816-9083-4920-9e8b-95a18dac247a" />

The signup page also uses a seperate post request to send user information to the mongoose. If the username is valid and all other values are valid, the user will be
put into the database and the local storage token will be set.

<img width="620" height="662" alt="Screenshot 2026-02-11 at 5 55 21 PM" src="https://github.com/user-attachments/assets/308071e5-cb7f-417c-8f98-ea77cea1ce04" />

The homepage allows the user to logout, which removes the token and redirects them to the login screen. The user may also chat with a single person or a room.
This depends on which button is pressed after the form is filled.
<img width="622" height="253" alt="Screenshot 2026-02-11 at 5 56 58 PM" src="https://github.com/user-attachments/assets/107c2c9c-3147-49af-8ae3-430340c22125" />


this is the private chat, it will be opened using a room named after the two users names concattenated and in alphabetical order. This ensures that the room stays the same order and
Avoids the scenerio of "userA_userB" -> "userB_userA" being held under different ids. this opens a socket between the two users and allows either to recieve or send a message. 
the messages are all stored in mongo.


<img width="645" height="363" alt="Screenshot 2026-02-11 at 6 00 56 PM" src="https://github.com/user-attachments/assets/d1c80621-af86-47ee-9e6f-5d188e9a804a" />

This is the group chat and its run almost identically to the private chat. The difference is this page has its own roomId stored in the database under "room" and will
not be created custom for each indvidual user which joins. Other users will have their usernames next to the messages when sent inorder to identify them and all messages sent
by the user will be on the right side.


<img width="644" height="349" alt="Screenshot 2026-02-11 at 6 03 06 PM" src="https://github.com/user-attachments/assets/ede2c178-75c0-4115-8ebf-3b4c4bd80665" />
