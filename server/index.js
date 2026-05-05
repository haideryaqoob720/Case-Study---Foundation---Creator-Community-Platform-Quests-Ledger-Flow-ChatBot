const express = require("express");
const sessionExpress = require("express-session");
const cookieParser = require("cookie-parser");
const app = express();
const colors = require("colors");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";
const rpID = process.env.WEBAUTHN_RP_ID || "localhost";
const passport = require("passport");
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("../swagger");
const cronIntialize = require("../service/cron");
const { generateRegistrationOptions, verifyRegistrationResponse } = require("@simplewebauthn/server");

cronIntialize();

app.use(
  cors({
    origin: FRONTEND_URL.split(","),
    credentials: true
  })
);

app.use(
  sessionExpress({
    secret: "somethingsecretgoeshere",
    resave: false,
    saveUninitialized: true
  })
);

app.use(cookieParser());

// passport
app.use(passport.initialize());

app.use(express.json());
app.use(helmet());
app.use(morgan("common"));

// // All Routes
require("../start/routes")(app);

// Serve Swagger documentation
app.use("/foundation-api-documentation-swagger", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

const origin = `https://${rpID}`;

/**
 * Registration (a.k.a. "Registration")
 */
app.get("/generate-registration-options", async (req, res) => {
  const options = await generateRegistrationOptions({
    rpName: "SimpleWebAuthn Example",
    rpID: rpID,
    userID: "userID",
    userName: "foundationUser",
    // Don't prompt users for additional information about the authenticator
    // (Recommended for smoother UX)
    attestationType: "none",
    authenticatorSelection: {
      // Defaults
      residentKey: "preferred",
      userVerification: "preferred",
      // Optional
      authenticatorAttachment: "platform"
    }
  });

  /**
   * The server needs to temporarily remember this value for verification, so don't lose it until
   * after you verify an authenticator response.
   */
  // req.session.currentChallenge = options.challenge;

  res.send(options);
});

app.post("/verify-registration", async (req, res) => {
  const body = req.body;

  // const user = inMemoryUserDeviceDB[loggedInUserId];

  const expectedChallenge = req.session.currentChallenge;

  let verification;
  try {
    const opts = {
      response: body,
      expectedChallenge: `${req.body.challenge}`,
      expectedOrigin: origin,
      expectedRPID: rpID,
      requireUserVerification: false
    };
    verification = await verifyRegistrationResponse(opts);
  } catch (error) {
    const _error = error;
    console.error(_error);
    return res.status(400).send({ error: _error.message });
  }

  const { verified, registrationInfo } = verification;

  res.send({ verified });
});

module.exports = app;
