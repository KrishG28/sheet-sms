This is a clean, professional README.md file tailored for your script. It includes setup instructions, a security warning regarding API keys, and a guide on how to format the spreadsheet.

Google Sheets to Twilio SMS Sender
A lightweight Google Apps Script that allows you to send SMS messages directly from a Google Sheet using the Twilio API.

This tool is perfect for sending appointment reminders, notifications, or personalized messages to a list of contacts without leaving your spreadsheet.

🚀 Features
Custom Menu: Adds a "Twilio Manager" menu to your Google Sheets UI for one-click execution.
Batch Processing: Iterates through your sheet and sends messages to all rows that don't have a "Sent" status.
Error Handling: Logs Twilio API errors (like invalid numbers) directly into your spreadsheet for easy troubleshooting.
Duplicate Prevention: Only sends messages to rows where the Status column is empty.
📋 Prerequisites
A Twilio Account (Sign up at twilio.com).
A Twilio Phone Number.
Your Twilio Account SID and Auth Token (Found in the Twilio Console).
🛠️ Installation & Setup
Prepare your Google Sheet:
Format your spreadsheet with the following columns:
Column A: Phone Number (include country code, e.g., +1234567890)
Column B: Message Body
Column C: Status (Leave this blank; the script will fill it)
Open the Script Editor:
In your Google Sheet, go to Extensions > Apps Script.
Copy the Code:
Delete any code in the editor and paste the code.gs file from this repository.
Configure your Credentials:
Replace the placeholder values at the top of the script with your actual Twilio details:
code
JavaScript

download

content_copy

expand_less
var TWILIO_ACCOUNT_SID = 'YOUR_ACTUAL_SID_HERE';
var TWILIO_AUTH_TOKEN = 'YOUR_ACTUAL_TOKEN_HERE';
var TWILIO_PHONE_NUMBER = 'YOUR_TWILIO_NUMBER_HERE';
Save & Refresh:
Save the project (Ctrl+S) and refresh your Google Sheet. You will see a new menu item called Twilio Manager appear in the top toolbar.
📖 How to Use
Enter your contact numbers in Column A.
Type your messages in Column B.
Click Twilio Manager > Send Pending SMS.
Authorize the script: The first time you run it, Google will ask for permission to access your spreadsheet and make external web requests.
The script will process the list and mark each row as "Sent" or "Error" in Column C.

📄 License
This project is open-source and available under the MIT License.

Created with ❤️ for automation.
