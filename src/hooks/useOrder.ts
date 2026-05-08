import { useEffect, useState } from "react"
import type { MenuItem, OrderItem } from "../types"

const STORAGE_KEY = "tip-calculator-order"

type StoredOrder = {
    order: OrderItem[]
    tip: number
    people: number
}

export default function useOrder() {
    const [order, setOrder] = useState<OrderItem[]>([])
    const [tip, setTip] = useState(0)
    const [people, setPeople] = useState(1)
    const [isHydrated, setIsHydrated] = useState(false)

    useEffect(() => {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return
        try {
            const stored = JSON.parse(raw) as StoredOrder
            if (stored?.order) setOrder(stored.order)
            if (typeof stored?.tip === "number") setTip(stored.tip)
            if (typeof stored?.people === "number") setPeople(stored.people)
        } catch {
            localStorage.removeItem(STORAGE_KEY)
        }
        setIsHydrated(true)
    }, [])

    useEffect(() => {
        if (!isHydrated) return
        const payload: StoredOrder = { order, tip, people }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    }, [order, tip, people, isHydrated])

    const addItem = (item : MenuItem) => {
        const itemExist = order.find(orderItem => orderItem.id === item.id)
        if(itemExist) {
            const updatedOrder = order.map( orderItem => orderItem.id === item.id ? 
                {...orderItem, quantity: orderItem.quantity + 1 } : 
                orderItem
            )
            setOrder(updatedOrder)
        } else {
            const newItem  = {...item, quantity: 1}
            setOrder([...order, newItem])
        }
    }

    const removeItem = (id: MenuItem['id']) => {
        setOrder(order.filter( item => item.id !== id ))
    }

    const placeOrder = () => {
        setOrder([])
        setTip(0)
        setPeople(1)
    }

    return {
        order,
        tip,
        setTip,
        people,
        setPeople,
        addItem,
        removeItem,
        placeOrder
    }
}