interface IActionButton{
    label: string
}

const ActionButton = ({label}: IActionButton) => {
  return (
    <button>
        {label}
    </button>
  )
}

export default ActionButton
