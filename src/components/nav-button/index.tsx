import { Link } from "react-router-dom"
import { Button } from "../button"
import React, { JSX } from "react"

type Props = {
  children: React.ReactNode
  icon: JSX.Element
  href: string
}
export const NavButton = ({ children, icon, href }: Props) => {
  return (
    <Button className="flex justify-start text-xl" icon={icon}>
      <Link to={href}> {children}</Link>
    </Button>
  )
}
