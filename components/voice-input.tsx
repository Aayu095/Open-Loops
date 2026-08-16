"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function VoiceInput({ onTranscript, isOpen, onClose }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          let interim = '';
          let final = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptPart = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              final += transcriptPart + ' ';
            } else {
              interim += transcriptPart;
            }
          }

          setInterimTranscript(interim);
          if (final) {
            setTranscript((prev) => prev + final);
          }
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          if (isListening) {
            recognitionRef.current?.start();
          }
        };
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen && !isListening) {
      startListening();
    }
  }, [isOpen]);

  const startListening = () => {
    setTranscript("");
    setInterimTranscript("");
    setIsListening(true);
    recognitionRef.current?.start();
  };

  const stopListening = () => {
    setIsListening(false);
    recognitionRef.current?.stop();
  };

  const handleDone = () => {
    stopListening();
    if (transcript.trim()) {
      onTranscript(transcript.trim());
    }
    onClose();
  };

  const handleCancel = () => {
    stopListening();
    setTranscript("");
    setInterimTranscript("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm"
        onClick={handleCancel}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-white rounded-3xl p-8 shadow-2xl max-w-lg w-full mx-4"
        >
          <div className="text-center">
            <h3 className="text-2xl font-serif text-slate-900 mb-6">
              Speak Your Mind
            </h3>

            {/* Animated Mic Icon */}
            <div className="relative mb-8">
              {isListening && (
                <>
                  <motion.div
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-32 h-32 bg-red-500/20 rounded-full" />
                  </motion.div>
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-24 h-24 bg-red-500/30 rounded-full" />
                  </motion.div>
                </>
              )}
              <div className={`relative z-10 w-20 h-20 mx-auto rounded-full flex items-center justify-center ${
                isListening ? 'bg-red-500' : 'bg-slate-300'
              }`}>
                {isListening ? (
                  <Mic className="w-10 h-10 text-white" />
                ) : (
                  <MicOff className="w-10 h-10 text-slate-600" />
                )}
              </div>
            </div>

            {/* Transcript Display */}
            <div className="min-h-32 max-h-48 overflow-y-auto mb-6 p-4 bg-slate-50 rounded-2xl">
              {transcript || interimTranscript ? (
                <p className="text-slate-900 text-left leading-relaxed">
                  {transcript}
                  <span className="text-slate-400 italic">{interimTranscript}</span>
                </p>
              ) : (
                <p className="text-slate-400 italic">
                  {isListening ? "Listening... start speaking!" : "Click mic to start"}
                </p>
              )}
            </div>

            {/* Status */}
            <p className="text-sm text-slate-600 mb-6">
              {isListening ? (
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  Recording...
                </span>
              ) : (
                "Click mic to start recording"
              )}
            </p>

            {/* Controls */}
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleCancel}
                className="px-6 py-3 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Cancel
              </button>
              
              {isListening ? (
                <button
                  onClick={stopListening}
                  className="px-6 py-3 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors"
                >
                  Stop
                </button>
              ) : (
                <button
                  onClick={startListening}
                  className="px-6 py-3 text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-colors"
                >
                  Start Recording
                </button>
              )}
              
              {transcript && !isListening && (
                <button
                  onClick={handleDone}
                  className="px-6 py-3 text-sm font-semibold text-white bg-green-500 hover:bg-green-600 rounded-xl transition-colors"
                >
                  Done
                </button>
              )}
            </div>

            <p className="text-xs text-slate-400 mt-4">
              Tip: Speak naturally, like you're talking to a friend
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
