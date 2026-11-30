const TabContent = (props) => {
  return (
    <div className="tab-cantent">
      <h4>{props.title}</h4>
      <button onClick={props.onAdd}>点击+1</button>
      <button onClick={() => props.onAdd()}>点击+1</button>
    </div>
  )
}

export default TabContent