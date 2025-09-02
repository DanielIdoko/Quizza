import { AiFillTrophy } from 'react-icons/ai'
import { BiPencil } from 'react-icons/bi'
import { FiHome } from 'react-icons/fi'

export const navs = [
  {
    id: "01",
    title: "Home",
    icon: <FiHome />,
    path: "/"
  },
  {
    id: "02",
    title: "Notes",
    icon: <BiPencil />,
    path: "/notes"
  },
  {
    id: "03",
    title: "Scores",
    icon: <AiFillTrophy />,
    path: "/scores"
  },
]
