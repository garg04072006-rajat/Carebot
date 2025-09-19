import { useState, useCallback } from 'react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: string;
}

interface Remedy {
  title: string;
  description: string;
  steps: string[];
  prevention?: string[];
}

const mockRemedies: Record<string, Remedy> = {
  cold: {
    title: "Common Cold Relief",
    description: "Natural remedies to ease cold symptoms",
    steps: [
      "Drink warm water with honey and lemon",
      "Gargle with salt water (1 tsp salt in warm water)",
      "Steam inhalation with eucalyptus oil",
      "Rest and stay hydrated",
      "Consume ginger tea"
    ],
    prevention: [
      "Wash hands frequently",
      "Avoid touching face",
      "Get adequate sleep",
      "Eat vitamin C rich foods"
    ]
  },
  fever: {
    title: "Fever Management",
    description: "Ways to reduce fever naturally",
    steps: [
      "Stay hydrated with plenty of fluids",
      "Take cool sponge baths",
      "Wear light clothing",
      "Rest in a cool room",
      "Apply cool compress to forehead"
    ],
    prevention: [
      "Maintain good hygiene",
      "Avoid crowded places when sick",
      "Boost immunity with proper nutrition"
    ]
  },
  headache: {
    title: "Headache Relief",
    description: "Natural ways to relieve headache pain",
    steps: [
      "Apply cold or hot compress",
      "Massage temples gently",
      "Stay hydrated",
      "Practice deep breathing",
      "Rest in a dark, quiet room"
    ],
    prevention: [
      "Maintain regular sleep schedule",
      "Manage stress levels",
      "Stay hydrated",
      "Limit screen time"
    ]
  }
};

export function useChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m CareBot, your health assistant. I can help you with home remedies, health tips, and wellness guidance. How can I assist you today?',
      isBot: true,
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const detectHealthIssue = (text: string): string | null => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('cold') || lowerText.includes('सर्दी') || lowerText.includes('ठंड')) {
      return 'cold';
    }
    if (lowerText.includes('fever') || lowerText.includes('बुखार') || lowerText.includes('तेज़ बुखार')) {
      return 'fever';
    }
    if (lowerText.includes('headache') || lowerText.includes('सिरदर्द') || lowerText.includes('सिर में दर्द')) {
      return 'headache';
    }
    
    return null;
  };

  const formatRemedyResponse = (remedy: Remedy): string => {
    let response = `## ${remedy.title}\n\n${remedy.description}\n\n**Steps to follow:**\n`;
    
    remedy.steps.forEach((step, index) => {
      response += `${index + 1}. ${step}\n`;
    });
    
    if (remedy.prevention) {
      response += `\n**Prevention tips:**\n`;
      remedy.prevention.forEach((tip, index) => {
        response += `• ${tip}\n`;
      });
    }
    
    response += `\n*Please consult a doctor if symptoms persist or worsen.*`;
    
    return response;
  };

  const sendMessage = useCallback(async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const healthIssue = detectHealthIssue(text);
    let botResponse: string;

    if (healthIssue && mockRemedies[healthIssue]) {
      botResponse = formatRemedyResponse(mockRemedies[healthIssue]);
    } else {
      botResponse = "I understand you're looking for health guidance. While I can help with common ailments like colds, fever, and headaches, I'd recommend consulting a healthcare professional for specific medical advice. Is there a particular symptom you'd like to know about?";
    }

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: botResponse,
      isBot: true,
      timestamp: new Date().toLocaleTimeString()
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMessage]);
  }, []);

  return {
    messages,
    isTyping,
    sendMessage
  };
}