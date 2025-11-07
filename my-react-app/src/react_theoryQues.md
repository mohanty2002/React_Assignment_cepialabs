Multiple Choice (MCQ):

1.React is primarily used for:
ANS=>  Building user interfaces 

2.JSX allows you to:
ANS=> Write HTML-like code inside JavaScript

3.Which of the following is true about props?
ANS=> Props are immutable and flow parent → child 

4.In React, event handlers are written in:
ANS=>camelCase

5.What does React use for efficient DOM updates?
ANS=> Virtual DOM 

6. Write a simple React functional component called
HelloWorld that displays “Hello, React!”
ANS=>

import React from "react";

const App = () => {
  return <h1>Hello, React!</h1>;
};

export default App;


7. What is the difference between a functional
component and a class component?

ANS=>

Functional Component => A plain JavaScript function that returns JSX.
Class Component	 => A class that extends React.Component and uses a render() method to return

8. Why should React component names start with a
capital letter?

ANS=>
React uses capital letters to know it’s your own component, not an HTML tag.

9. Explain the difference between JSX and plain
JavaScript in React.

ANS=>
JSX	=>Meaning	JSX stands for JavaScript XML.  you write HTML-like code inside JavaScript.	
Plain JavaScript=>Plain JavaScript uses regular JS syntax (no HTML-like tags).

10. Create a button in React that, when clicked, logs
"Button clicked!" to the console.

ANS=>

import React from "react";

const ButtonClick = () => {
  const handleClick = () => {
    console.log("Button clicked!");
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
};

export default ButtonClick;

1.why we use React?
ANS=>
We use React because it makes building fast, interactive, and reusable user interfaces easy.
* we can break UI into components.
* React updates only the parts of the page that change .
* It makes code clean, reusable, and easy to maintain.

2.what is vite? why vite is better than create-react-app
ANS=>
It helps you develop apps faster by serving your code with instant updates during development and building optimized production code.

Vite is faster, simpler, and more modern than Create React App.
You get instant updates while coding and quick builds for production
