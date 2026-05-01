const Button = ({text, style}) => {
  return (
    <button type='button' className={`font-bold cursor-pointer bg-blue400 py-2 px-5 rounded-full ${style} hover:opacity-70 transition-opacity ease-in-out duration-500`}>
        {text}
    </button>
  )
}

export default Button