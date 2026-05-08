import type {  MenuItem } from "../types";

type MenuItemProps = {
  item: MenuItem,
  addItem: (item: MenuItem) => void
}

export default function MenuItem({item, addItem} : MenuItemProps) {
  return (
      <button 
        className='border border-slate-700 hover:border-orange-400 hover:bg-orange-500/10 p-3 text-lg rounded-lg flex justify-between w-full transition'
        onClick={() => addItem(item)}
      > 
          <p>{item.name}</p> 
          <p className='font-black text-orange-300'>${item.price}</p>
      </button>
  )
}
