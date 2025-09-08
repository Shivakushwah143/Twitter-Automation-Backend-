// import express from "express";
// import axios from "axios";

// const app = express();
// const PORT = 3000;

// // Your LinkedIn App credentials - MAKE SURE THESE ARE CORRECT
// const CLIENT_ID = "78chg4a52mlyno";
// const CLIENT_SECRET = "WPL_AP1.53VYrXTNi7DvEoSZ.Zm8pMQ=="; // Replace with your actual secret
// const REDIRECT_URI = "http://localhost:3000/callback";

// app.get("/login", (req, res) => {
//   const authURL = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(
//     REDIRECT_URI
//   )}&scope=w_member_social`; // ✅ only request approved scope
  
//   res.redirect(authURL);
// });



// // Step 2: Handle LinkedIn callback → get Access Token
// app.get("/callback", async (req, res) => {
//   // Handle OAuth errors from LinkedIn
//   if (req.query.error) {
//     console.error("LinkedIn OAuth error:", req.query.error_description);
//     return res.status(400).send(`OAuth Error: ${req.query.error_description}`);
//   }
  
//   // Check for authorization code
//   if (!req.query.code) {
//     console.error("Authorization code is missing");
//     return res.status(400).send("Authorization failed: No code received from LinkedIn");
//   }

//   const code = req.query.code;

//   try {
//     // Exchange authorization code for access token
//     const tokenRes = await axios.post(
//       "https://www.linkedin.com/oauth/v2/accessToken",
//       new URLSearchParams({
//         grant_type: "authorization_code",
//         code: code,
//         redirect_uri: REDIRECT_URI,
//         client_id: CLIENT_ID,
//         client_secret: CLIENT_SECRET,
//       }),
//       {
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//       }
//     );

//     const accessToken = tokenRes.data.access_token;
    
//     // Fetch user profile information
//     try {
//       const profileRes = await axios.get("https://api.linkedin.com/v2/userinfo", {
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//         },
//       });
      
//       res.send(`
//         <h2>✅ Successfully authenticated with LinkedIn</h2>
//         <p><strong>Access Token:</strong> ${accessToken}</p>
//         <p><strong>User Profile:</strong></p>
//         <pre>${JSON.stringify(profileRes.data, null, 2)}</pre>
//       `);
//     } catch (profileError) {
//       // If we can't get profile, still show the access token
//       res.send(`
//         <h2>✅ Successfully authenticated with LinkedIn</h2>
//         <p><strong>Access Token:</strong> ${accessToken}</p>
//         <p>Note: Could not fetch profile information</p>
//       `);
//     }
    
//   } catch (err) {
//     console.error("Error getting access token:", err.response?.data || err.message);
//     res.status(500).send(`
//       <h2>❌ Error getting access token</h2>
//       <p>${err.response?.data?.error_description || err.message}</p>
//     `);
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running → http://localhost:${PORT}`);
//   console.log(`Start auth → http://localhost:${PORT}/login`);
// });

const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Your LinkedIn access token from environment variables
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

// Helper function to make LinkedIn API requests
const makeLinkedInRequest = async (url, data) => {
  try {
    const response = await axios.post(url, data, {
      headers: {
        'Authorization': `Bearer ${ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
        'X-Restli-Protocol-Version': '2.0.0'
      }
    });
    return response.data;
  } catch (error) {
    console.error('LinkedIn API Error:', error.response?.data || error.message);
    throw error;
  }
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'LinkedIn Poster API is running',
    timestamp: new Date().toISOString()
  });
});

// Endpoint to post content to LinkedIn with multiple URN format attempts
app.post('/api/post-to-linkedin', async (req, res) => {
  try {
    const { content, visibility = 'PUBLIC' } = req.body;

    // Validate input
    if (!content) {
      return res.status(400).json({
        success: false,
        message: 'Missing required field: content is required'
      });
    }

    // Validate visibility option
    const validVisibilities = ['PUBLIC', 'CONNECTIONS', 'PRIVATE'];
    if (!validVisibilities.includes(visibility)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid visibility value. Must be one of: PUBLIC, CONNECTIONS, PRIVATE'
      });
    }

    // Try different URN formats
    const urnFormats = [
      'urn:li:person:53a095297',  // Original format
      'urn:li:user:53a095297',    // Alternative format
      '53a095297',                // Just the ID (some APIs accept this)
    ];

    let lastError = null;
    
    // Try each URN format until one works
    for (const userUrn of urnFormats) {
      try {
        console.log(`Trying URN format: ${userUrn}`);
        
        // Prepare the post data for LinkedIn API
        const postData = {
          author: userUrn,
          lifecycleState: 'PUBLISHED',
          specificContent: {
            'com.linkedin.ugc.ShareContent': {
              shareCommentary: {
                text: content
              },
              shareMediaCategory: 'NONE'
            }
          },
          visibility: {
            'com.linkedin.ugc.MemberNetworkVisibility': visibility
          }
        };

        // Make the request to LinkedIn API
        const result = await makeLinkedInRequest('https://api.linkedin.com/v2/ugcPosts', postData);

        return res.json({
          success: true,
          message: 'Content successfully posted to LinkedIn',
          data: result,
          urnUsed: userUrn
        });
      } catch (error) {
        lastError = error;
        console.log(`Failed with URN format: ${userUrn}`);
        continue; // Try next format
      }
    }

    // If all formats failed
    throw lastError;

  } catch (error) {
    console.error('Posting error:', error);
    
    let statusCode = 500;
    let errorMessage = 'Failed to post content to LinkedIn';
    
    if (error.response) {
      statusCode = error.response.status;
      errorMessage = error.response.data.message || JSON.stringify(error.response.data);
    }
    
    res.status(statusCode).json({
      success: false,
      message: errorMessage,
      suggestion: 'All URN formats failed. The issue might be with the token permissions or the URN format.'
    });
  }
});

// Alternative approach: Try the newer LinkedIn API endpoint
app.post('/api/post-simple', async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: 'Content is required'
      });
    }

    // Try the simpler API endpoint that might not require URN
    const response = await axios.post('https://api.linkedin.com/v2/shares', {
      content: {
        contentEntities: [
          {
            entityLocation: "https://www.linkedin.com/company/linkedin/",
            thumbnails: []
          }
        ],
        title: "Test Share"
      },
      owner: "urn:li:person:53a095297",
      subject: "Test Share Content",
      text: {
        text: content
      }
    }, {
      headers: {
        'Authorization': `Bearer ${ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
        'X-Restli-Protocol-Version': '2.0.0'
      }
    });

    res.json({
      success: true,
      message: 'Content posted successfully',
      data: response.data
    });
  } catch (error) {
    console.error('Simple post error:', error.response?.data || error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to post content',
      error: error.response?.data || error.message
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Post endpoint: POST http://localhost:3000/api/post-to-linkedin`);
  console.log(`Alternative endpoint: POST http://localhost:3000/api/post-simple`);
});