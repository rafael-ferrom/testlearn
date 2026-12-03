
interface IButtonProps {
    disabled: boolean
}

const Button = ({disabled}: IButtonProps) => {
  return (
    <button disabled={disabled}>Click me</button>
  )
}

export default Button
