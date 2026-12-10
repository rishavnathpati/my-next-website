'use client';

import { createContext, useContext, useCallback, useState, useEffect, ReactNode, useMemo, useRef } from 'react';
import { findCommand } from '@/lib/commands/main';
import { CommandError } from '@/lib/commands/index';
import { MAX_LOGS, MAX_COMMAND_HISTORY } from '@/lib/constants';
import { showWelcomeMessage } from '@/lib/commands/tutorial';
// Import registry to ensure all commands are registered
import '@/lib/commands/main';

// Export LogMessage type so it can be imported elsewhere
export interface LogMessage {
  type: 'info' | 'warning' | 'error' | 'success' | 'command';
  message: string;
  timestamp: string;
  id: number;
}

// Extended ConsoleContextType with command functionality
interface ConsoleContextType {
  logs: LogMessage[];
  log: (message: string) => void;
  warn: (message: string) => void;
  error: (message: string) => void;
  success: (message: string) => void;
  // New command execution methods
  executeCommand: (command: string) => void;
  clearLogs: () => void;
  // Command history navigation
  commandHistory: string[];
  getPreviousCommand: () => string | null;
  getNextCommand: () => string | null;
  // Terminal mode state
  isTerminalFullScreen: boolean;
  toggleTerminalFullScreen: (show?: boolean) => void;
}

const ConsoleContext = createContext<ConsoleContextType | null>(null);

interface ConsoleProviderProps {
  children: ReactNode;
}

export function ConsoleProvider({ children }: ConsoleProviderProps) {
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isTerminalFullScreen, setIsTerminalFullScreen] = useState(false);
  const logIdCounter = useRef(0);
  const hasShownWelcome = useRef(false);

  const addLog = useCallback((message: string, type: LogMessage['type']) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => {
      const newLog = { message, type, timestamp, id: logIdCounter.current++ };
      const updatedLogs = [...prev, newLog];
      // Limit log length
      if (updatedLogs.length > MAX_LOGS) return updatedLogs.slice(-MAX_LOGS);
      return updatedLogs;
    });
  }, []);

  const log = useCallback((message: string) => addLog(message, 'info'), [addLog]);
  const warn = useCallback((message: string) => addLog(message, 'warning'), [addLog]);
  const error = useCallback((message: string) => addLog(message, 'error'), [addLog]);
  const success = useCallback((message: string) => addLog(message, 'success'), [addLog]);
  
  // Clear logs method
  const clearLogs = useCallback(() => {
    setLogs([]);
    logIdCounter.current = 0;
  }, []);

  // Toggle terminal full-screen mode
  const toggleTerminalFullScreen = useCallback((show?: boolean) => {
    setIsTerminalFullScreen(prev => {
      const newState = show !== undefined ? show : !prev;
      return newState;
    });
  }, []);

  // Command execution
  const executeCommand = useCallback((commandStr: string) => {
    const trimmedCommand = commandStr.trim();
    if (!trimmedCommand) {
      return;
    }

    const nextHistory = [...commandHistory, trimmedCommand].slice(-MAX_COMMAND_HISTORY);

    // Add command to history
    setCommandHistory(nextHistory);
    setHistoryIndex(-1);

    // Log the command with special type
    addLog(trimmedCommand, 'command');
    
    // Parse command and arguments
    const [command, ...args] = trimmedCommand.split(/\s+/);
    
    // Find and execute command
    const cmd = findCommand(command);
    if (cmd) {
      try {
        cmd.execute(args, { 
          log, 
          warn, 
          error, 
          success, 
          clear: clearLogs,
          commandHistory: nextHistory,
          toggleTerminal: toggleTerminalFullScreen
        });
      } catch (err) {
        if (err instanceof CommandError) {
          error(`Error executing command: ${err.message}`);
        } else if (err instanceof Error) {
          error(`Error executing command: ${err.message}`);
        } else {
          error(`Error executing command: Unknown error`);
        }
      }
    } else {
      error(`Command not found: ${command}`);
    }
  }, [addLog, log, warn, error, success, clearLogs, commandHistory, toggleTerminalFullScreen]);
  
  // Command history navigation
  const getPreviousCommand = useCallback(() => {
    if (historyIndex < commandHistory.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      return commandHistory[commandHistory.length - 1 - newIndex];
    }
    return null;
  }, [commandHistory, historyIndex]);
  
  const getNextCommand = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      return commandHistory[commandHistory.length - 1 - newIndex];
    } else if (historyIndex === 0) {
      setHistoryIndex(-1);
      return '';
    }
    return null;
  }, [commandHistory, historyIndex]);


  useEffect(() => {
    if (hasShownWelcome.current) return;
    hasShownWelcome.current = true;

    const hasSeenWelcome = sessionStorage.getItem('hasSeenWelcome');

    if (!hasSeenWelcome) {
      showWelcomeMessage({ log, warn, error, success });
      sessionStorage.setItem('hasSeenWelcome', 'true');
    } else {
      log('Welcome back! Try: cat featured/START_HERE.txt | Type "help" for all commands');
    }
  }, [log, warn, error, success]);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({
    logs, 
    log, 
    warn, 
    error, 
    success, 
    executeCommand,
    clearLogs,
    commandHistory,
    getPreviousCommand,
    getNextCommand,
    isTerminalFullScreen,
    toggleTerminalFullScreen
  }), [
    logs, 
    log, 
    warn, 
    error, 
    success, 
    executeCommand,
    clearLogs,
    commandHistory,
    getPreviousCommand,
    getNextCommand,
    isTerminalFullScreen,
    toggleTerminalFullScreen
  ]);

  return (
    <ConsoleContext.Provider value={contextValue}>
      {children}
    </ConsoleContext.Provider>
  );
}

export function useConsole() {
  const context = useContext(ConsoleContext);
  if (!context) {
    throw new Error('useConsole must be used within a ConsoleProvider');
  }
  return context;
}
