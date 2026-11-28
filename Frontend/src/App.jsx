import "./App.css";
import prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-java";
import "prismjs/components/prism-python";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import Editor from "react-simple-code-editor";
const CodeEditor = Editor.default;
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { useState } from "react";
import axios from "axios";

const App = () => {
  const [code, setCode] = useState(``);
  const [language, setLanguage] = useState("javascript");

  const [review, setReview] = useState(``);

  async function reviewCode() {
    const response = await axios.post("https://ai-code-analyzer-backend-1oxx.onrender.com/ai/get-review", {
      code,
      language,
    });
    console.log(response.data);

    setReview(response.data);
  }

  function clearReview() {
    setReview("");
  }

  function clearCode() {
    setCode("");
  }
  return (
    <div className="bg-black min-h-screen flex flex-col text-white">
      <nav className="text-center font-bold  text-2xl md:text-4xl px-2 py-5">
        <h1>AI-POWERED CODE ANALYZER</h1>
      </nav>
      <main className="flex-1">
        <div className="flex flex-col md:flex-row min-h-[89vh] w-full p-4 border-3 border-red-500 rounded-xl gap-4 ">
          <div className=" code-editor left  relative min-h-75 md:min-h-125 w-full md:w-1/2 border-2 border-green-500 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between  ">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gray-800 text-white p-2 rounded-lg"
              >
                <option value="javascript">JavaScript</option>
                <option value="java">Java</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>
                <option value="c">C</option>
              </select>
              <button
                onClick={clearCode}
                className="bg-red-900 border-2 border-red-500 text-white px-5 py-2 rounded-lg  hover:bg-red-400 cursor-pointer top-4"
              >
                Clear Code
              </button>
            </div>
            <p className="text-gray-400 text-xs px-2 py-1">
              Select the programming language that matches your code.
            </p>
            <CodeEditor
              value={code}
              onValueChange={(code) => setCode(code)}
              placeholder="// Write your code here..."
              highlight={(code) =>
                prism.highlight(code, prism.languages[language], language)
              }
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "none",
                outline: "none",
                height: "100%",
                width: "100%",
              }}
            />

            <button
              onClick={reviewCode}
              className="absolute bottom-4 right-4 bg-sky-900 px-8 py-2 text-white border-2 border-sky-500 font-medium rounded-lg hover:bg-sky-400 cursor-pointer "
            >
              Review
            </button>
          </div>
          <div className="w-full md:w-1/2 border-2 border-amber-500 rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">AI Code Review</h2>

              <button
                onClick={clearReview}
                className="bg-sky-900 border-2 border-sky-500 text-white px-8 py-2 rounded-lg font-medium hover:bg-sky-400 cursor-pointer "
              >
                Clear
              </button>
            </div>

            <div className="review-content min-w-0 w-full">
              {review ? (
                <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
              ) : (
                <p className="text-gray-500 text-center mt-20">
                  Your AI code review will appear here.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
