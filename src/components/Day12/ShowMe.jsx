import { useState } from "react";
import GlobalModal from "../GlobalModal";
const ShowMe = () => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button onClick={() => setVisible(true)}>打开</button>
      <GlobalModal closeOnClickModal={true} visible={visible} title="提示标题" onClose={() => setVisible(false)}>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur velit assumenda officia accusantium delectus vel in consectetur tempora. Saepe, autem itaque! Odit beatae, sed consequuntur temporibus iure facilis ratione.</p>
      </GlobalModal>
    </>
  );
}

export default ShowMe