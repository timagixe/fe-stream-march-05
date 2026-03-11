Improvements in React 19
ref as a prop
Starting in React 19, you can now access ref as a prop for function components:

function MyInput({placeholder, ref}) {
return <input placeholder={placeholder} ref={ref} />
}

//...
<MyInput ref={ref} />
New function components will no longer need forwardRef, and we will be publishing a codemod to automatically update your components to use the new ref prop. In future versions we will deprecate and remove forwardRef.

Note
refs passed to classes are not passed as props since they reference the component instance.
