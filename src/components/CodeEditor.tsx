import React, { useEffect, useRef } from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { FileCode2 } from 'lucide-react';
interface CodeEditorProps {
  code: string;
  activeLine: number | null;
  onChange: (value: string | undefined) => void;
}
export function CodeEditor({ code, activeLine, onChange }: CodeEditorProps) {
  const monaco = useMonaco();
  const editorRef = useRef<any>(null);
  const decorationsRef = useRef<string[]>([]);
  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };
  useEffect(() => {
    if (monaco && editorRef.current) {
      monaco.editor.defineTheme('cineNoir', {
        base: 'vs-dark',
        inherit: true,
        rules: [
        {
          token: 'comment',
          foreground: '52525b',
          fontStyle: 'italic'
        },
        {
          token: 'keyword',
          foreground: '06b6d4'
        },
        {
          token: 'string',
          foreground: 'f59e0b'
        },
        {
          token: 'number',
          foreground: 'f4f4f5'
        }],

        colors: {
          'editor.background': '#121214',
          'editor.lineHighlightBackground': '#1e1e24',
          'editorLineNumber.foreground': '#52525b',
          'editorIndentGuide.background': '#27272a'
        }
      });
      monaco.editor.setTheme('cineNoir');
    }
  }, [monaco]);
  useEffect(() => {
    if (editorRef.current && monaco && activeLine !== null) {
      decorationsRef.current = editorRef.current.deltaDecorations(
        decorationsRef.current,
        [
        {
          range: new monaco.Range(activeLine, 1, activeLine, 1),
          options: {
            isWholeLine: true,
            className: 'active-line-highlight'
          }
        }]

      );
      // Reveal the active line
      editorRef.current.revealLineInCenterIfOutsideViewport(activeLine);
    } else if (editorRef.current && activeLine === null) {
      decorationsRef.current = editorRef.current.deltaDecorations(
        decorationsRef.current,
        []
      );
    }
  }, [activeLine, monaco]);
  return (
    <div className="flex flex-col h-full bg-matte border border-zinc-800 rounded-md overflow-hidden m-3 mt-0">
      <div className="flex items-center h-10 bg-[#0D0D0F] border-b border-zinc-800 px-2 shrink-0">
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-matte border-t border-x border-zinc-800 rounded-t-md border-t-cyber">
          <FileCode2 size={14} className="text-cyber" />
          <span className="text-xs font-mono text-zinc-100">main.py</span>
        </div>
      </div>
      <div className="flex-1 relative">
        <Editor
          height="100%"
          defaultLanguage="python"
          value={code}
          onChange={onChange}
          onMount={handleEditorDidMount}
          options={{
            minimap: {
              enabled: false
            },
            fontSize: 14,
            fontFamily: "'JetBrains Mono', monospace",
            padding: {
              top: 16
            },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: 'smooth'
          }} />
        
      </div>
    </div>);

}