
// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// }  from"@google/generative-ai";

// const Model_name = "gemini-1.0-pro";
// const Api_key = "AIzaSyDlJd210eMIJzjKEix83blAv27q3rkEM54";

// async function runChat(prompt) {
//         const genAI = new GoogleGenerativeAI(Api_key);
//         const model = genAI.getGenerativeModel({ model: Model_name });

//         const generationconfig = {
//           temperature: 0.9,
//           topK:1,
//           topP:1,
//           maxOutputTokens:2048,
//         };

//         const safetySettings = [
//           {
//             category : HarmCategory.HARASSMENT,
//             threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE
//           },
//           {
//             category : HarmCategory.HATE_SPEECH,
//             threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE
//           },
//            {
//             category : HarmCategory.SEXUALLY_EXPLICIT,
//             threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE
//           },
//            {
//             category : HarmCategory.DANGEROUS_CONTENT,
//             threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE
//           },
//         ];
        
//         const chat = model.startChat({
//           generationconfig,
//           safetySettings,
//           history:[],

//         });

//         const result = await chat.sendMessage(prompt);
//         const response = result.response;
//         console;console.log((response.text()));
// }
//  export default runChat;


// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } from "@google/generative-ai";

// const Model_name = "gemini-pro"; // Corrected model ID
// const Api_key = "AIzaSyCkqcPJ9EgAgoLmpbzVVMsvaZ3yQjMuvEc"; // Replace with your actual API key

// async function runChat(prompt) {
//   const genAI = new GoogleGenerativeAI(Api_key);
//   const model = genAI.getGenerativeModel({ model: Model_name });

//   const generationConfig = {
//     temperature: 0.9,
//     topK: 1,
//     topP: 1,
//     maxOutputTokens: 2048,
//   };

//   const safetySettings = [
//     {
//       category: HarmCategory.HARM_CATEGORY_HARASSMENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//   ];

//   const chat = model.startChat({
//     generationConfig,
//     safetySettings,
//     history: [],
//   });

//   try {
//     const result = await chat.sendMessage(prompt);
//     const response = result.response;
//     console.log(response.text());
//   } catch (error) {
//     console.error("Error sending message:", error);
//   }
// }

// export default runChat;


import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const MODEL_NAME = "gemini-2.5-pro";

// It is highly recommended to use environment variables for your API key.
// Do not hardcode it in your application.
const API_KEY = "AIzaSyDlJd210eMIJzjKEix83blAv27q3rkEM54";

/**
 * Runs a chat session with the Gemini model.
 * @param {string} prompt The user's prompt to send to the chat.
 * @returns {Promise<void>}
 */
async function runChat(prompt) {
  // Ensure the API key is available
  if (!API_KEY) {
    console.error("Error: GEMINI_API_KEY environment variable not set.");
    return;
  }

  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const generationConfig = {
    temperature: 0.9,
    topK: 1,
    topP: 1,
    maxOutputTokens: 2048,
  };

  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  const chat = model.startChat({
    generationConfig,
    safetySettings,
    // 'history' can be used to provide conversation context.
    // For a single-turn conversation as shown, an empty history is fine.
    history: [],
  });

  try {
    const result = await chat.sendMessage(prompt);
    const response = result.response;
    console.log(response.text());
    return response.text();
  } catch (error) {
    console.error("Error sending message:", error);
  }
}

export default runChat;