const AWS = require("aws-sdk");
const PLACEHOLDER = "reference-placeholder";
const AWS_SES_REGION = process.env.AWS_SES_REGION || "us-east-1";
const AWS_ACCESS_KEY = process.env.AWS_ACCESS_KEY || PLACEHOLDER;
const AWS_SECRET_ACCESS_KEY =
  process.env.AWS_SECRET_ACCESS_KEY || PLACEHOLDER;
const AWS_SES_SENDER =
  process.env.AWS_SES_SENDER || "noreply@example.com";
const AWS_SES_ReceiverEmails =
  process.env.AWS_SES_ReceiverEmails || '["ops@example.com"]';

module.exports.sendEmailMessage = async (email, subject, message, sender) => {
  const SES_CONFIG = {
    region: AWS_SES_REGION,
    credentials: {
      accessKeyId: AWS_ACCESS_KEY,
      secretAccessKey: AWS_SECRET_ACCESS_KEY,
    },
  };

  const sesClient = new AWS.SES(SES_CONFIG);

  let receiverEmail;
  if (typeof email === String) {
    receiverEmail = [email];
  } else if (typeof email === "undefined") {
    receiverEmail = JSON.parse(AWS_SES_ReceiverEmails);
  } else {
    receiverEmail = email;
  }

  if (sender !== undefined || "") {
    message = `Sender Email: <b>${sender}</b> <br /> <br /> ${message}`;
  }

  let params = {
    Source: AWS_SES_SENDER,
    Destination: {
      ToAddresses: receiverEmail,
    },
    ReplyToAddresses: [],
    Message: {
      Body: {
        Html: {
          Charset: "UTF-8",
          Data: `${message} <br /> <br />
                This message is from on.foundation <br /> <br />`,
        },
        Text: {
          Charset: "UTF-8",
          Data: "Verify Account",
        },
      },

      Subject: {
        Charset: "UTF-8",
        Data: `${subject}`,
      },
    },
  };

  try {
    return await sesClient.sendEmail(params).promise();
  } catch (error) {
    //console.log(error);
  }
};
