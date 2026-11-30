import { useState } from "react";

export default function useOpen (isOpen = false) {
  const [open, setOpen] = useState(isOpen)
  const toggle = () => {
    setOpen(!open)
  }
  return {
    open, toggle
  }
}