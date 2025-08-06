// v0 Website Generator Plugin
// This plugin generates websites from FigJam sticky notes using the v0 Platform API

// V0 API Configuration
const V0_API_BASE_URL = 'https://api.v0.dev/v1';

// API key will be set by user input
let V0_API_KEY: string | null = null;

// Interface for v0 API responses
interface V0ChatResponse {
  id: string;
  object: string;
  shareable: boolean;
  privacy: string;
  name?: string;
  title?: string;
  createdAt: string;
  updatedAt?: string;
  favorite: boolean;
  authorId: string;
  projectId?: string;
  webUrl: string;
  apiUrl: string;
  latestVersion?: {
    id: string;
    object: string;
    status: string;
    demoUrl?: string;
    createdAt: string;
    updatedAt?: string;
  };
}

interface V0MessageResponse {
  id: string;
  content: string;
  role: string;
  type: string;
  demoUrl?: string;
}

interface V0VersionResponse {
  id: string;
  status: string;
  demoUrl?: string;
}

// Main plugin logic
figma.showUI(__html__, { width: 400, height: 500 });

// Listen for messages from the UI
figma.ui.onmessage = async (msg) => {
  if (msg.type === 'set-api-key') {
    V0_API_KEY = msg.apiKey;
    // Store API key in Figma's client storage
    await figma.clientStorage.setAsync('v0-api-key', msg.apiKey);
    console.log('API key set and stored successfully');
    figma.ui.postMessage({ type: 'api-key-saved' });
  } else if (msg.type === 'get-api-key') {
    // Retrieve API key from Figma's client storage
    const storedApiKey = await figma.clientStorage.getAsync('v0-api-key');
    if (storedApiKey) {
      V0_API_KEY = storedApiKey;
      figma.ui.postMessage({ 
        type: 'api-key-found', 
        apiKey: storedApiKey 
      });
    } else {
      figma.ui.postMessage({ type: 'no-api-key' });
    }
  } else if (msg.type === 'generate-website') {
    if (!V0_API_KEY) {
      figma.ui.postMessage({ 
        type: 'error', 
        message: 'Please enter your v0 API key first' 
      });
      return;
    }
    await generateWebsiteFromStickyNote(msg.text);
  } else if (msg.type === 'close-plugin') {
    figma.closePlugin();
  }
};

// Function to extract text from selected sticky notes
function getSelectedStickyNoteText(): string | null {
  const selection = figma.currentPage.selection;
  
  if (selection.length === 0) {
    console.log('No selection found');
    return null;
  }
  
  console.log('Selection found:', selection.length, 'items');
  
  // Look for text nodes (sticky notes in FigJam are typically text nodes)
  for (const node of selection) {
    console.log('Node type:', node.type);
    
    if (node.type === 'TEXT') {
      console.log('Found TEXT node with characters:', node.characters);
      return node.characters;
    }
    // Also check if it's a shape with text (some sticky notes might be shapes)
    if (node.type === 'SHAPE_WITH_TEXT') {
      console.log('Found SHAPE_WITH_TEXT node with characters:', node.text.characters);
      return node.text.characters;
    }
    // Check for sticky notes specifically
    if (node.type === 'STICKY') {
      console.log('Found STICKY node with text:', node.text);
      return node.text.characters;
    }
    // Check for any node with text content
    if ('characters' in node && typeof node.characters === 'string') {
      console.log('Found node with characters property:', node.characters);
      return node.characters;
    }
  }
  
  console.log('No text found in selection');
  return null;
}

// Function to create a v0 chat and generate website
async function generateWebsiteFromStickyNote(stickyNoteText: string) {
  try {
    // Send progress update to UI
    figma.ui.postMessage({ 
      type: 'progress', 
      message: 'Creating v0 chat...' 
    });

    // Create a new chat in v0
    const chatResponse = await createV0Chat(stickyNoteText);
    
    // Send success response to UI with the correct URLs
    figma.ui.postMessage({ 
      type: 'success', 
      chatUrl: chatResponse.webUrl, // webUrl - opens the v0 chat
      demoUrl: chatResponse.latestVersion?.demoUrl || chatResponse.webUrl, // demoUrl - opens the generated website
      chatId: chatResponse.id
    });

  } catch (error) {
    console.error('Error generating website:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.log('Sending error to UI:', errorMessage);
    figma.ui.postMessage({ 
      type: 'error', 
      message: errorMessage
    });
  }
}

// V0 API Functions
async function createV0Chat(initialMessage: string): Promise<V0ChatResponse> {
  try {
    console.log('Creating v0 chat with message:', initialMessage);
    
    const response = await fetch(`${V0_API_BASE_URL}/chats`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${V0_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: initialMessage,
        system: 'You are a web developer. Generate modern, responsive websites based on user requirements. Use Next.js with TypeScript and Tailwind CSS. Create beautiful, functional websites that match the user\'s vision.',
        chatPrivacy: 'public',
        modelConfiguration: {
          modelId: 'v0-1.5-md',
          imageGenerations: false,
          thinking: false
        }
      })
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('v0 API error response:', errorText);
      throw new Error(`Failed to create v0 chat: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const responseData = await response.json();
    console.log('v0 chat created successfully:', responseData);
    return responseData;
  } catch (error) {
    console.error('Error in createV0Chat:', error);
    throw error;
  }
}

async function sendV0Message(chatId: string, message: string): Promise<V0MessageResponse> {
  const response = await fetch(`${V0_API_BASE_URL}/chats/${chatId}/messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${V0_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: message,
      model: 'gpt-4'
    })
  });

  if (!response.ok) {
    throw new Error(`Failed to send message: ${response.statusText}`);
  }

  return await response.json();
}

async function getLatestV0Version(chatId: string): Promise<V0VersionResponse> {
  const response = await fetch(`${V0_API_BASE_URL}/chats/${chatId}/versions?limit=1`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${V0_API_KEY}`,
      'Content-Type': 'application/json',
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to get versions: ${response.statusText}`);
  }

  const versions = await response.json();
  return versions[0] || { id: '', status: 'unknown' };
}

// Check for selected sticky note when plugin starts
figma.on('selectionchange', () => {
  const stickyNoteText = getSelectedStickyNoteText();
  
  if (stickyNoteText) {
    figma.ui.postMessage({ 
      type: 'sticky-note-detected', 
      text: stickyNoteText 
    });
  } else {
    figma.ui.postMessage({ 
      type: 'no-sticky-note' 
    });
  }
});

// Initial check
const initialStickyNoteText = getSelectedStickyNoteText();
if (initialStickyNoteText) {
  figma.ui.postMessage({ 
    type: 'sticky-note-detected', 
    text: initialStickyNoteText 
  });
} else {
  figma.ui.postMessage({ 
    type: 'no-sticky-note' 
  });
}
