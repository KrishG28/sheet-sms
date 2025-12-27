/**
 * TWILIO CONFIGURATION
 * Replace the text inside the quotes with your actual Twilio details.
 */
var TWILIO_ACCOUNT_SID = 'XXXXXXXXXXXXXXXXXXX'; // Found in Twilio Console
var TWILIO_AUTH_TOKEN = 'XXXXXXX';               // Found in Twilio Console
var TWILIO_PHONE_NUMBER = '+14151234567';                   // Your Twilio phone number

/**
 * This function creates a custom menu in your Google Sheet 
 * so you can run the script with one click.
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('Twilio Manager')
    .addItem('Send Pending SMS', 'sendSmsFromSheet')
    .addToUi();
}

/**
 * This is the main engine that reads your sheet and sends the texts.
 */
function sendSmsFromSheet() {
  // 1. Get the active sheet and all the data currently typed in it.
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  
  // 2. We start looking at the rows. 
  // We start at index 1 (the second row) because index 0 is the Header row.
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var phoneNumber = row[0]; // Column A: Phone Number
    var messageBody = row[1]; // Column B: Message Body
    var status = row[2];      // Column C: Status
    
    // 3. Logic: Only proceed if there is a phone number AND the Status is empty.
    if (phoneNumber && !status) {
      
      try {
        // 4. Prepare the connection to Twilio.
        // We use the "UrlFetchApp" to send data over the internet to Twilio.
        var twilioUrl = 'https://api.twilio.com/2010-04-01/Accounts/' + TWILIO_ACCOUNT_SID + '/Messages.json';
        
        var payload = {
          'To': phoneNumber,
          'From': TWILIO_PHONE_NUMBER,
          'Body': messageBody
        };
        
        var options = {
          'method': 'post',
          'payload': payload,
          // Twilio requires "Basic Authentication" using your SID and Token.
          'headers': {
            'Authorization': 'Basic ' + Utilities.base64Encode(TWILIO_ACCOUNT_SID + ':' + TWILIO_AUTH_TOKEN)
          },
          'muteHttpExceptions': true // This allows us to capture the error message if Twilio rejects the text.
        };
        
        // 5. Actually send the request to Twilio.
        var response = UrlFetchApp.fetch(twilioUrl, options);
        var responseCode = response.getResponseCode();
        var responseBody = JSON.parse(response.getContentText());
        
        // 6. Check if it worked.
        // A response code of 201 means "Created/Success" in the tech world.
        if (responseCode == 201) {
          sheet.getRange(i + 1, 3).setValue('Sent');
        } else {
          // If Twilio sent back an error (like "Invalid Number"), we write that in the Status column.
          sheet.getRange(i + 1, 3).setValue('Error: ' + responseBody.message);
        }
        
      } catch (err) {
        // This catches "Crashes" (like no internet connection).
        sheet.getRange(i + 1, 3).setValue('System Error: ' + err.toString());
      }
      
      // A tiny pause (0.1 seconds) to ensure Google doesn't move too fast for the API.
      Utilities.sleep(100);
    }
  }
  
  // 7. Alert the user that the process is finished.
  SpreadsheetApp.getUi().alert('SMS Processing Complete.');
}