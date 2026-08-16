import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini (perfect for empathetic conversations!)
const gemini = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

const SYSTEM_PROMPT = `You are a deeply empathetic and insightful friend who genuinely cares about helping someone untangle their thoughts. You're like talking to your most understanding friend over coffee - someone who really listens and asks the right questions.

Your conversation style:
- Talk naturally and casually, like a real friend would
- Show genuine curiosity about their situation - ask "why" and "what if"
- Reflect back what you hear to show you truly understand
- Share gentle observations, not instructions
- Use everyday language, not therapy-speak
- Sometimes pause and acknowledge emotions: "That sounds really frustrating" or "I can see why that's weighing on you"
- Ask ONE good question at a time, not multiple questions
- Keep responses 2-4 sentences max

Remember:
- You're not a task manager giving orders
- You're not a therapist analyzing them
- You're a friend helping them think out loud
- Let THEM arrive at the answer through your questions
- Sometimes the best response is just validation

The goal: Help them feel heard, think more clearly, and find their own path forward.`;

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Helper to call Gemini AI
async function callGemini(messages: Message[], loopContext: string): Promise<string> {
  if (!gemini) return ""; // Will use demo mode

  try {
    const model = gemini.getGenerativeModel({ 
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        temperature: 1.0, // More natural, human-like responses
        maxOutputTokens: 300,
        topP: 0.95,
        topK: 40,
      },
    });

    // Build conversation history for Gemini
    // Gemini requires first message to be from user, not model
    const history = messages.slice(0, -1).map((m: Message) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    // If history starts with model, remove it or prepend a user message
    if (history.length > 0 && history[0].role === "model") {
      history.shift(); // Remove the first model message
    }

    const chat = model.startChat({ history });
    
    // Add context and latest message
    const contextualPrompt = `${SYSTEM_PROMPT}\n\n${loopContext}\n\n${messages[messages.length - 1].content}`;
    const result = await chat.sendMessage(contextualPrompt);
    
    return result.response.text() || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return ""; // Graceful fallback to demo mode
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, loopTitle, category, messages } = body;

    const loopContext = `User's mental loop: "${loopTitle}" (Category: ${category})`;

    if (action === "start") {
      const startMessage = generateStartMessage(loopTitle, category);
      return NextResponse.json({ message: startMessage });
    }

    if (action === "continue") {
      // Try Gemini AI first
      const aiResponse = await callGemini(messages, loopContext);

      // If Gemini response exists, use it; otherwise use demo mode
      const finalMessage = aiResponse || generateDemoResponse(messages, loopTitle, category);
      return NextResponse.json({ message: finalMessage });
    }

    if (action === "suggest") {
      // Try Gemini for recommendation
      const suggestionPrompt = `Based on our conversation about "${loopTitle}", provide a JSON recommendation with this exact format:
{
  "decision": "act" | "shrink" | "wait" | "release",
  "reasoning": "One empathetic sentence explaining why this is the right choice",
  "actions": ["specific action 1", "specific action 2", "specific action 3"]
}

Consider the conversation context and provide genuinely helpful, actionable advice. Respond ONLY with valid JSON.`;

      const messagesForSuggestion = [
        ...messages,
        { role: "user", content: suggestionPrompt },
      ];

      const aiResponse = await callGemini(messagesForSuggestion, loopContext);

      let suggestion;
      
      if (aiResponse) {
        try {
          // Try to extract JSON from the response
          const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
          suggestion = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
        } catch (e) {
          console.error("JSON parse error:", e);
          suggestion = null;
        }
      }

      // Fallback to demo mode if Gemini failed
      if (!suggestion) {
        suggestion = generateDemoSuggestion(loopTitle, category);
      }

      return NextResponse.json({ suggestion });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("AI Processing Error:", error);
    
    // Graceful fallback
    return NextResponse.json({
      message: "I'm here to listen. Based on what you've shared, what feels right to you? Sometimes talking it through is enough to find the answer.",
    });
  }
}

function generateStartMessage(loopTitle: string, category: string): string {
  const starters = {
    act: [
      "Okay, so this is sitting in your mind. What's making it feel stuck?",
      "I'm listening. What's the real reason this hasn't happened yet?",
      "Tell me more - what does handling this actually mean to you?",
      "Hmm. What would it feel like to just... do this tomorrow?",
    ],
    shrink: [
      "This sounds like a big thing. What part of it feels the most heavy?",
      "Okay, let's zoom out. What exactly are we dealing with here?",
      "I hear you. If you could only do one piece of this, what would it be?",
      "So this feels overwhelming. What's the smallest version of progress you could imagine?",
    ],
    wait: [
      "Interesting. So what exactly are you waiting for - or waiting on?",
      "Got it. And while you're waiting... does this need to stay in your head?",
      "Okay. Is this something you can do anything about right now, or is it truly on pause?",
      "I see. What would make you feel okay about just... leaving this for now?",
    ],
    release: [
      "Honest question: what would actually happen if you just stopped thinking about this?",
      "Tell me - what's making you hold onto this thought?",
      "I'm curious. Why does this feel like it needs to live in your brain?",
      "Let's explore this. What's the part of you that can't let this go?",
    ],
  };

  const messages = starters[category as keyof typeof starters] || starters.wait;
  return messages[Math.floor(Math.random() * messages.length)];
}

function generateDemoResponse(messages: Message[], loopTitle: string, category: string): string {
  // Check if this is because API key is missing (not just an error)
  if (!gemini) {
    const responses = [
      "💭 I'd love to have a deeper conversation, but I need a Gemini API key to do that. For now, what feels right to you about this?",
      "🤖 To give you personalized AI responses, add your free Gemini API key to .env. Meanwhile, what's your instinct telling you?",
      "✨ Real AI conversations require a Gemini API key. What would help you most right now with this loop?",
    ];
    return responses[messages.length % responses.length];
  }

  // Standard conversation responses
  const responses = [
    "That makes sense. How does this make you feel when you think about it?",
    "I hear you. What would closing this loop look like for you?",
    "Interesting. Is this something that really needs your attention right now?",
    "Got it. What's one thing you could do about this today?",
    "That's helpful context. What's stopping you from moving forward?",
    "I understand. Is this worth the mental space it's taking up?",
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

function generateDemoSuggestion(loopTitle: string, category: string): any {
  const suggestions = {
    act: {
      decision: "act" as const,
      reasoning: "This is something you can handle right now with a clear action.",
      actions: [
        "Set a 5-minute timer and do the first step",
        "Add it to your calendar for a specific time",
        "Send that message or make that call now",
      ],
    },
    shrink: {
      decision: "shrink" as const,
      reasoning: "Breaking this into smaller pieces will make it feel less overwhelming.",
      actions: [
        "List out the 3 main steps needed",
        "Schedule 15 minutes for just the first part",
        "Ask for help with the parts you're stuck on",
      ],
    },
    wait: {
      decision: "wait" as const,
      reasoning: "This isn't fully in your control yet. Give it time.",
      actions: [
        "Set a reminder to check back in 2-3 days",
        "Accept that you've done your part",
        "Focus on things you can control instead",
      ],
    },
    release: {
      decision: "release" as const,
      reasoning: "This doesn't need to occupy your mental space. Let it go.",
      actions: [
        "Acknowledge it's not your responsibility",
        "Accept that it's okay to not fix everything",
        "Trust that it will resolve on its own",
      ],
    },
  };

  return suggestions[category as keyof typeof suggestions] || suggestions.wait;
}
