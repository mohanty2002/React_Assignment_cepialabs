import React from "react";
function Btn_component() {
const handleClick = () => {
alert('Button was clicked!');
};
return (
    <div>
<button onClick={handleClick}
className="bg-blue-500 text-white px-4 py-2 rounded">Click Me
</button>
</div>
);
}
export default Btn_component