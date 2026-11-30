import clsx from "clsx"
import useOpen from "./useOpen"
const VariableHight = () => {
  const openUse = useOpen()
  const multiEllipsis = openUse.open ? '' : 'ellipsis-multi'
  return (
    <div className="tag-style border-radius">
      <h3>Lorem</h3>
      <p className={clsx(multiEllipsis,'article')}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sed suscipit vitae deserunt consequatur atque animi vel accusantium expedita nisi non sequi commodi impedit, reprehenderit quia fugiat maxime unde iusto.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi numquam quos, neque necessitatibus natus vitae soluta facere impedit in illum distinctio fuga alias quia minus, est nobis perferendis rem voluptates?
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem labore assumenda blanditiis laborum eum. Quaerat earum vel blanditiis dolorum, sint natus cum sit facilis aliquam, explicabo delectus voluptatum autem quidem.
      </p>
      <span className="btn-primary" onClick={openUse.toggle}>{openUse.open ? '收起' : '展开'}</span>
    </div>
  )
}

export default VariableHight