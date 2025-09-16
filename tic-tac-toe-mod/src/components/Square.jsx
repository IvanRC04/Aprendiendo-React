export const Square = ({ children, isSelected, updateBoard, index, floating }) => {
  const className = `square${isSelected ? ' is-selected' : ''}${floating ? ' floating' : ''}`

  const handleClick = () => {
    updateBoard(index)
  }

  return (
    <div onClick={handleClick} className={className}>
      {children}
    </div>
  )
}
